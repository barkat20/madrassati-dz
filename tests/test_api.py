import os
from fastapi.testclient import TestClient

os.environ["DATABASE_URL"] = "sqlite:///./test_madrassati_dz.db"

from app.main import app  # noqa: E402
from app.database import Base, engine, SessionLocal  # noqa: E402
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



