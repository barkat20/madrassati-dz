import os
import shutil
from fastapi.testclient import TestClient

os.environ["DATABASE_URL"] = "sqlite:///./test_madrassati_dz.db"

from app.main import app, UPLOAD_DIR, format_dz_whatsapp  # noqa: E402
from app.database import Base, engine, SessionLocal, ensure_sqlite_columns  # noqa: E402
from app.seed import seed_database  # noqa: E402


def setup_module():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()


def teardown_module():
    if os.path.exists("./test_madrassati_dz.db"):
        os.remove("./test_madrassati_dz.db")
    uploads_root = os.path.dirname(UPLOAD_DIR)
    if os.path.exists(uploads_root):
        shutil.rmtree(uploads_root, ignore_errors=True)


client = TestClient(app)


def test_dashboard_and_wilayas():
    r = client.get("/api/dashboard")
    assert r.status_code == 200
    data = r.json()
    assert data["kpis"]["total_students"] >= 5
    assert data["kpis"]["total_unpaid_dzd"] > 0

    w = client.get("/api/wilayas")
    assert w.status_code == 200
    assert len(w.json()) == 58


def test_student_creation_qr_and_tranche_payment():
    r = client.post(
        "/api/students",
        json={
            "full_name": "Sofiane Khelifa",
            "full_name_ar": "سفيان خليفة",
            "phone": "0553 10 20 30",
            "parent_phone": "0550 99 88 77",
            "wilaya": "31 - Oran",
            "school_track": "langues",
            "academic_level": "Universitaire",
            "placement_level": "A2",
        },
    )
    assert r.status_code == 200
    student = r.json()
    assert student["matricule"].startswith("DZ-2026-")

    qr = client.get(f"/api/students/{student['id']}/qr")
    assert qr.status_code == 200
    assert qr.headers["content-type"] == "image/png"
    assert len(qr.content) > 100

    groups = client.get("/api/groups").json()
    ang_group = next(g for g in groups if g["code"] == "ANG-B1-G01")

    enr = client.post(
        "/api/enrollments",
        json={
            "student_id": student["id"],
            "group_id": ang_group["id"],
            "discount_dzd": 1000,
            "discount_reason": "Tarif fratrie",
        },
    )
    assert enr.status_code == 200
    enrollment = enr.json()["enrollments"][0]
    assert enrollment["total_agreed_dzd"] == ang_group["price_dzd"] - 1000

    pay = client.post(
        "/api/payments",
        json={
            "student_id": student["id"],
            "enrollment_id": enrollment["id"],
            "payment_type": "tuition",
            "amount_dzd": 4000,
            "method": "baridimob",
            "reference": "BM-12345",
            "period_label": "Tranche 1/2",
        },
    )
    assert pay.status_code == 200
    pay_data = pay.json()
    assert pay_data["remaining_dzd"] == enrollment["total_agreed_dzd"] - 4000

    checkin = client.post(
        "/api/checkin",
        json={"matricule_or_query": student["matricule"], "checked_in_via": "qr"},
    )
    assert checkin.status_code == 200
    c_data = checkin.json()
    assert c_data["alert_level"] == "warning"
    assert c_data["enrollment"]["sessions_remaining"] == enrollment["sessions_remaining"] - 1


def test_group_conflict_detection():
    groups = client.get("/api/groups").json()
    existing = groups[0]  # ANG-B1-G01: Sam / Mar 17:30-19:30
    conflict = client.post(
        "/api/groups",
        json={
            "code": "TEST-CONFLICT",
            "name": "Test Conflit",
            "program_id": existing["program_id"],
            "teacher_id": existing["teacher_id"],
            "room_id": existing["room_id"],
            "schedule_days": "Sam",
            "start_time": "18:00",
            "end_time": "19:00",
            "max_students": 15,
        },
    )
    assert conflict.status_code == 409


def test_lead_conversion_and_teacher_payout():
    lead = client.post(
        "/api/leads",
        json={
            "full_name": "Nassim Guerfi",
            "phone": "0660 11 22 33",
            "source": "Instagram",
            "interested_in": "Anglais B1",
            "category": "langues",
        },
    )
    assert lead.status_code == 200
    lead_id = lead.json()["id"]

    conv = client.post(f"/api/leads/{lead_id}/convert")
    assert conv.status_code == 200
    assert conv.json()["full_name"] == "Nassim Guerfi"

    teachers = client.get("/api/teachers").json()
    assert any(t["earned_dzd"] > 0 for t in teachers)


def test_profiles_and_attendance_endpoints():
    dash = client.get("/api/dashboard").json()
    assert "monthly_revenue_dzd" in dash["kpis"]
    assert "total_enrollments" in dash["kpis"]
    assert "attendance_rate_pct" in dash["kpis"]
    assert len(dash["revenue_series"]) == 7
    assert len(dash["recent_transactions"]) >= 3

    students = client.get("/api/students").json()
    s1 = students[0]
    prof = client.get(f"/api/students/{s1['id']}")
    assert prof.status_code == 200
    assert "payments" in prof.json()
    assert "attendances" in prof.json()

    teachers = client.get("/api/teachers").json()
    tprof = client.get(f"/api/teachers/{teachers[0]['id']}")
    assert tprof.status_code == 200
    assert "groups" in tprof.json()
    assert "payouts" in tprof.json()

    groups = client.get("/api/groups").json()
    roster = client.get(f"/api/groups/{groups[0]['id']}/students")
    assert roster.status_code == 200
    if roster.json():
        target = roster.json()[0]
        mark = client.post(
            "/api/attendance/mark",
            json={"student_id": target["student_id"], "group_id": groups[0]["id"], "status": "late"},
        )
        assert mark.status_code == 200

    att = client.get("/api/attendance")
    assert att.status_code == 200
    assert "stats" in att.json()
    assert "records" in att.json()


def test_teacher_portal_documents_minors_and_outcomes():
    # 1. Minor under 18 without parent phone must be rejected (422)
    bad_minor = client.post(
        "/api/students",
        json={
            "full_name": "Test Minor",
            "birth_date": "2014-01-15",
            "school_track": "soutien",
        },
    )
    assert bad_minor.status_code == 422

    # 2. Minor with parent name & phone succeeds
    good_minor = client.post(
        "/api/students",
        json={
            "full_name": "Sami Minor",
            "birth_date": "2013-06-10",
            "parent_name": "M. Omar",
            "parent_phone": "0551 22 33 44",
            "parent_relation": "Père",
            "school_track": "soutien",
        },
    )
    assert good_minor.status_code == 200
    s_data = good_minor.json()
    assert s_data["is_minor"] is True
    assert s_data["parent_relation"] == "Père"

    # 3. Upload dynamic student document (CNI / ID paper)
    up = client.post(
        f"/api/students/{s_data['id']}/documents",
        data={"doc_type": "Carte d'identité", "title": "CNI Parent"},
        files={"file": ("cni.png", b"\x89PNG\r\n\x1a\nfakeimgdata", "image/png")},
    )
    assert up.status_code == 200
    doc_id = up.json()["id"]
    dl = client.get(f"/api/students/{s_data['id']}/documents/{doc_id}/file")
    assert dl.status_code == 200
    dele = client.delete(f"/api/students/{s_data['id']}/documents/{doc_id}")
    assert dele.status_code == 200

    # 4. Group creation with duration_type="months"
    progs = client.get("/api/programs").json()
    teachers = client.get("/api/teachers").json()
    rooms = client.get("/api/rooms").json()
    grp = client.post(
        "/api/groups",
        json={
            "code": "TRIAL-M3",
            "name": "Cycle 3 Mois",
            "program_id": progs[0]["id"],
            "teacher_id": teachers[0]["id"],
            "room_id": rooms[0]["id"],
            "schedule_days": "Jeudi",
            "start_time": "14:00",
            "end_time": "16:00",
            "duration_type": "months",
            "cycle_count": 3,
        },
    )
    assert grp.status_code == 200
    assert grp.json()["sessions_per_cycle"] == 12

    # 5. Enroll student and mark graduated / failed
    enr = client.post(
        "/api/enrollments",
        json={"student_id": s_data["id"], "group_id": grp.json()["id"]},
    )
    assert enr.status_code == 200
    enr_id = enr.json()["enrollments"][0]["id"]
    out = client.patch(
        f"/api/enrollments/{enr_id}/outcome",
        json={"academic_result": "graduated", "final_score": "17/20", "evaluation_notes": "Excellent niveau"},
    )
    assert out.status_code == 200
    assert out.json()["academic_result"] == "graduated"

    # 6. Teacher login + Teacher portal workspace + Submit class report to Admin
    login_res = client.post("/api/auth/login", json={"username": "yacine", "password": "prof123"})
    assert login_res.status_code == 200
    token = login_res.json()["token"]
    assert login_res.json()["user"]["role"] == "teacher"

    ws = client.get("/api/teacher-portal/workspace", headers={"Authorization": f"Bearer {token}"})
    assert ws.status_code == 200
    t_groups = ws.json()["groups"]
    assert len(t_groups) >= 1

    rep = client.post(
        "/api/teacher-portal/reports",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "group_id": t_groups[0]["id"],
            "topic": "Révision Bac Sujet 2026",
            "homework": "Exercices 1-4",
            "observations": "Très bonne séance",
        },
    )
    assert rep.status_code == 200
    assert rep.json()["status"] == "submitted"

    all_reps = client.get("/api/reports")
    assert all_reps.status_code == 200
    assert len(all_reps.json()) >= 2


def test_institute_logo_studio_and_presets():
    # 1. Select built-in preset SVG
    res = client.post("/api/settings/logo", data={"preset_url": "/static/logo-crest.svg"})
    assert res.status_code == 200
    assert res.json()["logo_data"] == "/static/logo-crest.svg"

    # 2. Normal settings update preserves existing logo_data
    cur = client.get("/api/settings").json()
    upd = client.put(
        "/api/settings",
        json={
            "name_fr": cur["name_fr"],
            "name_ar": cur["name_ar"],
            "wilaya": cur["wilaya"],
            "commune": cur["commune"],
            "address": cur["address"],
            "phone": cur["phone"],
            "email": cur["email"],
            "rc_number": cur["rc_number"],
            "nif_number": cur["nif_number"],
            "agrement_number": cur["agrement_number"],
            "default_registration_fee_dzd": cur["default_registration_fee_dzd"],
        },
    )
    assert upd.status_code == 200
    assert upd.json()["logo_data"] == "/static/logo-crest.svg"

    # 3. Upload custom PNG logo file
    up = client.post(
        "/api/settings/logo",
        files={"file": ("brand.png", b"\x89PNG\r\n\x1a\ncustomlogo", "image/png")},
    )
    assert up.status_code == 200
    assert up.json()["logo_data"].startswith("data:image/png;base64,")

    # 4. Reset to default logo
    reset = client.delete("/api/settings/logo")
    assert reset.status_code == 200
    assert reset.json()["logo_data"] == ""


def test_teacher_auto_account_contract_salary_and_strict_scoping():
    # 1. Create teacher WITHOUT username/password -> auto-generated credentials returned
    tr_res = client.post(
        "/api/teachers",
        json={
            "full_name": "Pr. Amine Zeroual",
            "phone": "0554 11 22 33",
            "specialty": "Espagnol A1/A2",
            "compensation_type": "salary",
            "contract_type": "CDI / Salarié",
            "payout_model": "fixed_monthly",
            "payout_rate": 52000,
        },
    )
    assert tr_res.status_code == 200
    tr_data = tr_res.json()
    assert tr_data["compensation_type"] == "salary"
    assert tr_data["payout_model"] == "fixed_monthly"
    assert tr_data["contract_ref"].startswith("SAL-")
    creds = tr_data["created_account"]
    assert creds["username"] == "amine.zeroual"
    assert len(creds["password"]) >= 6

    # 2. Log in with auto-generated credentials and change username + password
    login1 = client.post("/api/auth/login", json=creds)
    assert login1.status_code == 200
    token1 = login1.json()["token"]

    ch = client.post(
        "/api/auth/change-credentials",
        headers={"Authorization": f"Bearer {token1}"},
        json={
            "current_password": creds["password"],
            "new_username": "prof.zeroual",
            "new_password": "newpass2026",
        },
    )
    assert ch.status_code == 200
    assert ch.json()["user"]["username"] == "prof.zeroual"

    login2 = client.post("/api/auth/login", json={"username": "prof.zeroual", "password": "newpass2026"})
    assert login2.status_code == 200
    t_token = login2.json()["token"]
    t_headers = {"Authorization": f"Bearer {t_token}"}

    # 3. Switch contract/salary mode via PATCH /api/teachers/{id}/contract & record salary payout
    upd_c = client.patch(
        f"/api/teachers/{tr_data['id']}/contract",
        json={
            "compensation_type": "contract",
            "contract_type": "Partage %",
            "payout_model": "percentage",
            "payout_rate": 60,
            "contract_terms": "60% des encaissements du groupe Espagnol",
        },
    )
    assert upd_c.status_code == 200
    assert upd_c.json()["compensation_type"] == "contract"
    assert upd_c.json()["payout_model"] == "percentage"

    pay_res = client.post(
        "/api/teacher-payouts",
        json={
            "teacher_id": tr_data["id"],
            "period_label": "Décembre 2026",
            "paid_amount_dzd": 15000,
            "payout_category": "contract",
            "method": "baridimob",
        },
    )
    assert pay_res.status_code == 200
    voucher = pay_res.json()["payout"]
    assert voucher["receipt_number"].startswith("DECH-")
    assert voucher["paid_amount_dzd"] == 15000
    assert voucher["teacher_name"] == "Pr. Amine Zeroual"

    # 4. Assign a class & 1 member to the new teacher, verify strict scoping vs other teachers' groups
    progs = client.get("/api/programs").json()
    rooms = client.get("/api/rooms").json()
    new_grp = client.post(
        "/api/groups",
        json={
            "code": "ESP-A1-Z01",
            "name": "Espagnol A1 Zeroual",
            "program_id": progs[0]["id"],
            "teacher_id": tr_data["id"],
            "room_id": rooms[-1]["id"],
            "schedule_days": "Ven",
            "start_time": "10:00",
            "end_time": "12:00",
            "duration_type": "sessions",
            "cycle_count": 8,
        },
    )
    assert new_grp.status_code == 200
    grp_id = new_grp.json()["id"]

    stu = client.post(
        "/api/students",
        json={"full_name": "Meriem Hadj", "phone": "0661 88 77 66", "school_track": "langues"},
    ).json()
    client.post("/api/enrollments", json={"student_id": stu["id"], "group_id": grp_id})

    # Teacher sees ONLY his group and his class member
    scoped_groups = client.get("/api/groups", headers=t_headers).json()
    assert [g["code"] for g in scoped_groups] == ["ESP-A1-Z01"]

    scoped_students = client.get("/api/students", headers=t_headers).json()
    assert [s["id"] for s in scoped_students] == [stu["id"]]

    # Teacher blocked (403) from other teachers' groups & students
    all_groups = client.get("/api/groups").json()
    other_grp = next(g for g in all_groups if g["id"] != grp_id)
    assert client.get(f"/api/groups/{other_grp['id']}/students", headers=t_headers).status_code == 403
    assert client.post(
        "/api/attendance/mark",
        headers=t_headers,
        json={"student_id": stu["id"], "group_id": other_grp["id"], "status": "present"},
    ).status_code == 403

    # 5. Teacher submits batch attendance + class report directly to Administration
    sub = client.post(
        "/api/teacher-portal/submit-session",
        headers=t_headers,
        json={
            "group_id": grp_id,
            "topic": "Alphabet & Présentations Espagnol",
            "homework": "Dialogue page 4",
            "observations": "Classe motivée",
            "entries": [{"student_id": stu["id"], "status": "present"}],
        },
    )
    assert sub.status_code == 200
    assert sub.json()["present_count"] == 1
    assert sub.json()["status"] == "submitted"


def test_whatsapp_modes_and_parent_notifications():
    # 1. Switch WhatsApp payment & absence modes between auto and manual in SchoolSettings
    cur = client.get("/api/settings").json()
    upd = client.put(
        "/api/settings",
        json={
            "name_fr": cur["name_fr"],
            "name_ar": cur["name_ar"],
            "wilaya": cur["wilaya"],
            "commune": cur["commune"],
            "address": cur["address"],
            "phone": cur["phone"],
            "email": cur["email"],
            "rc_number": cur["rc_number"],
            "nif_number": cur["nif_number"],
            "agrement_number": cur["agrement_number"],
            "default_registration_fee_dzd": cur["default_registration_fee_dzd"],
            "whatsapp_payment_mode": "auto",
            "whatsapp_absence_mode": "auto",
        },
    )
    assert upd.status_code == 200
    assert upd.json()["whatsapp_payment_mode"] == "auto"
    assert upd.json()["whatsapp_absence_mode"] == "auto"

    # 2. Student payment returns parent WhatsApp number (213...)
    students = client.get("/api/students").json()
    s = next(x for x in students if x["parent_phone"])
    pay = client.post(
        "/api/payments",
        json={
            "student_id": s["id"],
            "payment_type": "tuition",
            "amount_dzd": 3500,
            "method": "cash",
            "period_label": "Mensualité Test WA",
        },
    )
    assert pay.status_code == 200
    assert pay.json()["whatsapp_number"].startswith("213")

    # 3. Marking student absent returns parent WhatsApp contact & populates report absent_students
    groups = client.get("/api/groups").json()
    g_id = s["enrollments"][0]["group_id"] if s["enrollments"] else groups[0]["id"]
    mark = client.post(
        "/api/attendance/mark",
        json={"student_id": s["id"], "group_id": g_id, "status": "absent"},
    )
    assert mark.status_code == 200
    assert mark.json()["status"] == "absent"
    assert mark.json()["whatsapp_number"].startswith("213")
    assert mark.json()["parent_name"]

    # Submit report for that group today -> GET /api/reports exposes absent_students with WhatsApp info
    rep = client.post(
        "/api/teacher-portal/reports",
        json={"group_id": g_id, "topic": "Test Absence WA"},
    )
    assert rep.status_code == 200
    reports = client.get("/api/reports").json()
    latest = next(r for r in reports if r["id"] == rep.json()["id"])
    assert any(st["student_id"] == s["id"] and st["whatsapp_number"].startswith("213") for st in latest["absent_students"])

    # Restore manual defaults cleanly
    client.put(
        "/api/settings",
        json={
            "name_fr": cur["name_fr"],
            "name_ar": cur["name_ar"],
            "wilaya": cur["wilaya"],
            "commune": cur["commune"],
            "address": cur["address"],
            "phone": cur["phone"],
            "email": cur["email"],
            "rc_number": cur["rc_number"],
            "nif_number": cur["nif_number"],
            "agrement_number": cur["agrement_number"],
            "default_registration_fee_dzd": cur["default_registration_fee_dzd"],
            "whatsapp_payment_mode": "manual",
            "whatsapp_absence_mode": "manual",
        },
    )


def test_dashboard_expenses_and_whatsapp_phone_formatting():
    # WhatsApp DZ normalization edge cases
    assert format_dz_whatsapp("0550 12 34 56") == "213550123456"
    assert format_dz_whatsapp("+213 550 12 34 56") == "213550123456"
    assert format_dz_whatsapp("00213 550 12 34 56") == "213550123456"
    assert format_dz_whatsapp("+213 0550 12 34 56") == "213550123456"
    assert format_dz_whatsapp("550 12 34 56") == "213550123456"
    assert format_dz_whatsapp("") == ""

    before = client.get("/api/dashboard").json()["kpis"]
    exp = client.post(
        "/api/expenses",
        json={"title": "Achat Marqueurs", "category": "fournitures", "amount_dzd": 1200, "notes": "Test"},
    )
    assert exp.status_code == 200
    after = client.get("/api/dashboard").json()["kpis"]
    assert after["total_expenses_dzd"] == before["total_expenses_dzd"] + 1200
    assert after["net_cashbox_dzd"] == before["net_cashbox_dzd"] - 1200


def test_students_patch_minor_documents_and_outcome_edge_cases():
    # Empty birth_date string should be accepted as None on POST
    s_res = client.post(
        "/api/students",
        json={
            "full_name": "Nabil Kaci",
            "birth_date": "",
            "phone": "0550 44 55 66",
            "school_track": "langues",
        },
    )
    assert s_res.status_code == 200
    sid = s_res.json()["id"]
    assert s_res.json()["birth_date"] is None

    # PATCH with null non-nullable string fields must NOT 500
    ok_null = client.patch(f"/api/students/{sid}", json={"notes": None, "birth_date": ""})
    assert ok_null.status_code == 200

    # PATCH setting minor birth_date without parent_name/phone must fail with 422
    bad_patch = client.patch(f"/api/students/{sid}", json={"birth_date": "2014-05-01"})
    assert bad_patch.status_code == 422

    # PATCH setting minor birth_date WITH parent info succeeds
    good_patch = client.patch(
        f"/api/students/{sid}",
        json={"birth_date": "2014-05-01", "parent_name": "M. Kaci", "parent_phone": "0550 44 55 66"},
    )
    assert good_patch.status_code == 200
    assert good_patch.json()["is_minor"] is True

    # Document edge cases: empty file -> 400, bad extension -> 400
    empty_doc = client.post(
        f"/api/students/{sid}/documents",
        data={"doc_type": "cni", "title": "Vide"},
        files={"file": ("empty.png", b"", "image/png")},
    )
    assert empty_doc.status_code == 400

    bad_ext = client.post(
        f"/api/students/{sid}/documents",
        data={"doc_type": "other", "title": "Script"},
        files={"file": ("bad.exe", b"MZ1234", "application/octet-stream")},
    )
    assert bad_ext.status_code == 400

    # Missing student 404
    assert client.get("/api/students/999999").status_code == 404
    assert client.get("/api/students/999999/qr").status_code == 404


def test_groups_payments_and_checkin_edge_cases():
    progs = client.get("/api/programs").json()
    teachers = client.get("/api/teachers").json()
    rooms = client.get("/api/rooms").json()

    # Invalid time range -> 400
    bad_time = client.post(
        "/api/groups",
        json={
            "code": "BAD-TIME-01",
            "name": "Bad Time",
            "program_id": progs[0]["id"],
            "teacher_id": teachers[0]["id"],
            "room_id": rooms[0]["id"],
            "schedule_days": "Lun",
            "start_time": "18:00",
            "end_time": "17:00",
        },
    )
    assert bad_time.status_code == 400

    # Non-existent teacher or room -> 404 (not 500)
    bad_fk = client.post(
        "/api/groups",
        json={
            "code": "BAD-FK-01",
            "name": "Bad FK",
            "program_id": progs[0]["id"],
            "teacher_id": 999999,
            "room_id": rooms[0]["id"],
            "schedule_days": "Lun",
            "start_time": "10:00",
            "end_time": "12:00",
        },
    )
    assert bad_fk.status_code == 404

    # Duration type = level inherits program.sessions_per_cycle
    lvl_grp = client.post(
        "/api/groups",
        json={
            "code": "LVL-EDGE-01",
            "name": "Level Duration",
            "program_id": progs[0]["id"],
            "teacher_id": teachers[0]["id"],
            "room_id": rooms[0]["id"],
            "schedule_days": "Mer",
            "start_time": "18:00",
            "end_time": "20:00",
            "duration_type": "level",
            "cycle_count": 1,
        },
    )
    assert lvl_grp.status_code == 200
    assert lvl_grp.json()["sessions_per_cycle"] == progs[0]["sessions_per_cycle"]

    # Create two students, enroll one, try paying with mismatched enrollment_id -> 400
    s1 = client.post(
        "/api/students",
        json={"full_name": "Student One", "phone": "0550 11 11 11", "parent_phone": "0550 22 22 22"},
    ).json()
    s2 = client.post(
        "/api/students",
        json={"full_name": "Student Two", "phone": "0550 33 33 33"},
    ).json()
    enr1 = client.post(
        "/api/enrollments",
        json={"student_id": s1["id"], "group_id": lvl_grp.json()["id"]},
    ).json()["enrollments"][0]

    mismatch_pay = client.post(
        "/api/payments",
        json={
            "student_id": s2["id"],
            "enrollment_id": enr1["id"],
            "payment_type": "tuition",
            "amount_dzd": 1000,
        },
    )
    assert mismatch_pay.status_code == 400

    # Registration payment flips registration_fee_paid
    reg_pay = client.post(
        "/api/payments",
        json={
            "student_id": s1["id"],
            "payment_type": "registration",
            "amount_dzd": 1500,
            "method": "ccp",
            "period_label": "Frais d'inscription",
        },
    )
    assert reg_pay.status_code == 200
    assert reg_pay.json()["whatsapp_number"] == "213550222222"
    assert client.get(f"/api/students/{s1['id']}").json()["registration_fee_paid"] is True

    # Check-in whitespace -> 422; wrong group_id -> 400
    assert client.post("/api/checkin", json={"matricule_or_query": "   "}).status_code == 422
    other_grp = next(g for g in client.get("/api/groups").json() if g["id"] != lvl_grp.json()["id"])
    assert client.post(
        "/api/checkin",
        json={"matricule_or_query": s1["matricule"], "group_id": other_grp["id"]},
    ).status_code == 400

    # Valid check-in + duplicate check-in does NOT double decrement sessions_remaining
    c1 = client.post("/api/checkin", json={"matricule_or_query": s1["matricule"]})
    assert c1.status_code == 200
    assert c1.json()["already_checked_in"] is False
    rem_after_c1 = c1.json()["enrollment"]["sessions_remaining"]

    c2 = client.post("/api/checkin", json={"matricule_or_query": s1["matricule"]})
    assert c2.status_code == 200
    assert c2.json()["already_checked_in"] is True
    assert c2.json()["enrollment"]["sessions_remaining"] == rem_after_c1


def test_teacher_scoping_reports_credentials_and_leads_edge_cases():
    # Percentage > 100 and contract_end < contract_start -> 422
    assert client.post(
        "/api/teachers",
        json={
            "full_name": "Pr. Bad Pct",
            "phone": "0550 77 88 99",
            "specialty": "Physique",
            "payout_model": "percentage",
            "payout_rate": 150,
        },
    ).status_code == 422

    assert client.post(
        "/api/teachers",
        json={
            "full_name": "Pr. Bad Dates",
            "phone": "0550 77 88 99",
            "specialty": "Physique",
            "payout_model": "hourly",
            "payout_rate": 2000,
            "contract_start": "2026-12-01",
            "contract_end": "2026-01-01",
        },
    ).status_code == 422

    # Admin reset-credentials on existing teacher works & logs in
    t_list = client.get("/api/teachers").json()
    sarah = next(t for t in t_list if "Sarah" in t["full_name"])
    reset = client.post(f"/api/teachers/{sarah['id']}/reset-credentials")
    assert reset.status_code == 200
    r_creds = reset.json()
    login_s = client.post("/api/auth/login", json=r_creds)
    assert login_s.status_code == 200
    s_headers = {"Authorization": f"Bearer {login_s.json()['token']}"}

    # Wrong current_password on change-credentials -> 400
    bad_ch = client.post(
        "/api/auth/change-credentials",
        headers=s_headers,
        json={"current_password": "wrongpass", "new_password": "newpass99"},
    )
    assert bad_ch.status_code == 400

    # Strict teacher scoping on /api/reports & /api/reports/{id}/review
    sarah_reports = client.get("/api/reports", headers=s_headers).json()
    assert all(r["teacher_id"] == sarah["id"] for r in sarah_reports)

    all_reports = client.get("/api/reports").json()
    other_rep = next((r for r in all_reports if r["teacher_id"] != sarah["id"]), None)
    if other_rep:
        assert client.patch(
            f"/api/reports/{other_rep['id']}/review",
            headers=s_headers,
            json={"status": "reviewed", "admin_note": "Self hack"},
        ).status_code == 403
        admin_rev = client.patch(
            f"/api/reports/{other_rep['id']}/review",
            json={"status": "reviewed", "admin_note": "Validé"},
        )
        assert admin_rev.status_code == 200
        assert admin_rev.json()["status"] == "reviewed"

    # Strict teacher scoping on other teacher's student profile, QR, document & enrollment outcome
    all_groups = client.get("/api/groups").json()
    other_grp = next(g for g in all_groups if g["teacher_id"] != sarah["id"])
    roster = client.get(f"/api/groups/{other_grp['id']}/students").json()
    if roster:
        other_stu_id = roster[0]["student_id"]
        other_enr_id = roster[0]["enrollment_id"]
        # Ensure this student isn't also in Sarah's group
        sarah_stu_ids = {s["id"] for s in client.get("/api/students", headers=s_headers).json()}
        if other_stu_id not in sarah_stu_ids:
            assert client.get(f"/api/students/{other_stu_id}", headers=s_headers).status_code == 403
            assert client.get(f"/api/students/{other_stu_id}/qr", headers=s_headers).status_code == 403
            assert client.patch(
                f"/api/enrollments/{other_enr_id}/outcome",
                headers=s_headers,
                json={"academic_result": "failed", "final_score": "08/20"},
            ).status_code == 403

    # Leads CRM: score, convert, duplicate conversion -> 400, 404
    assert client.patch("/api/leads/999999", json={"status": "lost"}).status_code == 404
    assert client.post("/api/leads/999999/convert").status_code == 404
    ld = client.post(
        "/api/leads",
        json={"full_name": "Karima Slimani", "phone": "0556 78 90 12", "interested_in": "Allemand A1"},
    ).json()
    upd_ld = client.patch(
        f"/api/leads/{ld['id']}",
        json={"status": "trial_done", "test_score": "16/20", "recommended_level": "B1", "notes": "Bon niveau"},
    )
    assert upd_ld.status_code == 200
    assert upd_ld.json()["recommended_level"] == "B1"

    conv1 = client.post(f"/api/leads/{ld['id']}/convert")
    assert conv1.status_code == 200
    assert conv1.json()["placement_level"] == "B1"
    conv2 = client.post(f"/api/leads/{ld['id']}/convert")
    assert conv2.status_code == 400

    # Logo upload security & validation edge cases
    assert client.post("/api/settings/logo", data={"preset_url": "/etc/passwd"}).status_code == 400
    assert client.post("/api/settings/logo").status_code == 400
    assert client.post(
        "/api/settings/logo",
        files={"file": ("evil.exe", b"MZ123", "image/png")},
    ).status_code == 400

    # SQLite migration helper is idempotent
    ensure_sqlite_columns()


def test_group_sessions_per_week():
    progs = client.get("/api/programs").json()
    teachers = client.get("/api/teachers").json()
    rooms = client.get("/api/rooms").json()

    # Invalid sessions_per_week (< 1) -> 422
    bad_spw = client.post(
        "/api/groups",
        json={
            "code": "SPW-BAD-01",
            "name": "Invalid SPW",
            "program_id": progs[0]["id"],
            "teacher_id": teachers[0]["id"],
            "room_id": rooms[0]["id"],
            "schedule_days": "Lun / Mer",
            "start_time": "14:00",
            "end_time": "15:30",
            "sessions_per_week": 0,
        },
    )
    assert bad_spw.status_code == 422

    # 3 sessions/week for 2 months -> 2 * 4 * 3 = 24 sessions
    grp = client.post(
        "/api/groups",
        json={
            "code": "SPW-3W-M2",
            "name": "Intensif 3x/sem",
            "program_id": progs[0]["id"],
            "teacher_id": teachers[0]["id"],
            "room_id": rooms[0]["id"],
            "schedule_days": "Dim / Mar / Jeu",
            "start_time": "14:00",
            "end_time": "15:30",
            "duration_type": "months",
            "cycle_count": 2,
            "sessions_per_week": 3,
        },
    )
    assert grp.status_code == 200
    assert grp.json()["sessions_per_week"] == 3
    assert grp.json()["sessions_per_cycle"] == 24

    all_groups = client.get("/api/groups").json()
    created = next(g for g in all_groups if g["code"] == "SPW-3W-M2")
    assert created["sessions_per_week"] == 3

    dash_groups = client.get("/api/dashboard").json()["groups"]
    assert any(g["code"] == "SPW-3W-M2" and g["sessions_per_week"] == 3 for g in dash_groups)


def test_algerian_payroll_and_hybrid_bonuses():
    # 1. Exact Algerian 50,000 DA base salary check: CNAS 9% = 4,500, RNI = 45,500, IRG = 4,585, Net = 40,915
    tr1 = client.post(
        "/api/teachers",
        json={
            "full_name": "Pr. Khaled Meziane",
            "phone": "0559 88 77 66",
            "specialty": "Anglais C1",
            "compensation_type": "salary",
            "contract_type": "CDI / Salarié",
            "payout_model": "fixed_monthly",
            "payout_rate": 50000,
            "base_salary_dzd": 50000,
            "cnas_enabled": True,
            "cnas_number": "16 1111 2222 33",
            "family_situation": "Marié(e)",
        },
    )
    assert tr1.status_code == 200
    p1 = tr1.json()["payroll"]
    assert p1["base_salary_dzd"] == 50000
    assert p1["cnas_employee_dzd"] == 4500
    assert p1["taxable_income_dzd"] == 45500
    assert p1["irg_dzd"] == 4585
    assert p1["net_salary_dzd"] == 40915
    assert p1["cnas_employer_dzd"] == 13000
    assert tr1.json()["earned_dzd"] == 40915

    # 2. 38,000 base + 1,800 panier + 1,200 transport (non-cotisable, imposable) + hybrid fixed 2,000 & 10% commission
    tr2 = client.patch(
        f"/api/teachers/{tr1.json()['id']}/contract",
        json={
            "compensation_type": "salary",
            "contract_type": "CDI / Salarié",
            "payout_model": "fixed_monthly",
            "payout_rate": 38000,
            "base_salary_dzd": 38000,
            "panier_dzd": 1800,
            "transport_dzd": 1200,
            "extra_fixed_dzd": 2000,
            "extra_percentage_rate": 10.0,
            "cnas_enabled": True,
            "cnas_number": "16 1111 2222 33",
            "family_situation": "Marié(e)",
        },
    )
    assert tr2.status_code == 200
    p2 = tr2.json()["payroll"]
    # Cotisable = 38000 + 2000 = 40000 -> CNAS 9% = 3600; Brut = 43000; RNI = 40000 - 3600 + 3000 = 39400
    assert p2["salaire_poste_dzd"] == 40000
    assert p2["salaire_brut_dzd"] == 43000
    assert p2["cnas_employee_dzd"] == 3600
    assert p2["taxable_income_dzd"] == 39400
    assert p2["extra_percentage_rate"] == 10.0

    # 3. Assign a group & collect 10,000 DA -> extra 10% adds 1,000 DA to salaire_poste
    progs = client.get("/api/programs").json()
    rooms = client.get("/api/rooms").json()
    g = client.post(
        "/api/groups",
        json={
            "code": "DZ-PAY-01",
            "name": "Test Paie DZ",
            "program_id": progs[0]["id"],
            "teacher_id": tr1.json()["id"],
            "room_id": rooms[0]["id"],
            "schedule_days": "Lun",
            "start_time": "08:00",
            "end_time": "10:00",
        },
    ).json()
    st = client.post(
        "/api/students",
        json={"full_name": "Test Student DZ", "phone": "0550 99 88 77"},
    ).json()
    enr = client.post("/api/enrollments", json={"student_id": st["id"], "group_id": g["id"]}).json()["enrollments"][0]
    client.post(
        "/api/payments",
        json={"student_id": st["id"], "enrollment_id": enr["id"], "payment_type": "tuition", "amount_dzd": 10000},
    )
    refreshed = client.get(f"/api/teachers/{tr1.json()['id']}").json()
    assert refreshed["payroll"]["pct_bonus_dzd"] == 1000
    assert refreshed["payroll"]["salaire_poste_dzd"] == 41000


def test_active_school_demo_counts():
    teachers = client.get("/api/teachers").json()
    by_model = {}
    for tr in teachers:
        by_model[tr["payout_model"]] = by_model.get(tr["payout_model"], 0) + 1
    for model in ("percentage", "per_session", "hourly", "fixed_monthly"):
        assert by_model.get(model, 0) >= 2, f"Expected >=2 teachers for {model}, got {by_model}"

    groups = client.get("/api/groups").json()
    assert len(groups) >= 8
    students = client.get("/api/students").json()
    assert len(students) >= 12

    # All 8 demo teacher accounts can authenticate with prof123
    for uname in ("yacine", "karim", "sofiane", "amel", "mehdi", "nadia", "walid"):
        res = client.post("/api/auth/login", json={"username": uname, "password": "prof123"})
        assert res.status_code == 200, f"Login failed for {uname}"







