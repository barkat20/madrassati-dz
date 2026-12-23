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
