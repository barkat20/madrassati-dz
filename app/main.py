import io
import os
from datetime import date, datetime
from typing import List, Optional

import qrcode
from fastapi import Depends, FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy import func
from sqlalchemy.orm import Session

from .database import Base, SessionLocal, engine, get_db
from .models import (
    Attendance,
    ClassSession,
    Enrollment,
    Expense,
    Group,
    Lead,
    Payment,
    Program,
    Room,
    SchoolSettings,
    Student,
    Teacher,
    TeacherPayout,
)
from .schemas import (
    AttendanceMarkRequest,
    CheckInRequest,
    EnrollmentCreate,
    ExpenseCreate,
    GroupCreate,
    LeadCreate,
    LeadUpdate,
    PaymentCreate,
    ProgramCreate,
    RoomCreate,
    SchoolSettingsUpdate,
    StudentCreate,
    TeacherCreate,
    TeacherPayoutCreate,
)
from .seed import seed_database

ALGERIA_WILAYAS = [
    "01 - Adrar", "02 - Chlef", "03 - Laghouat", "04 - Oum El Bouaghi", "05 - Batna",
    "06 - Béjaïa", "07 - Biskra", "08 - Béchar", "09 - Blida", "10 - Bouira",
    "11 - Tamanrasset", "12 - Tébessa", "13 - Tlemcen", "14 - Tiaret", "15 - Tizi Ouzou",
    "16 - Alger", "17 - Djelfa", "18 - Jijel", "19 - Sétif", "20 - Saïda",
    "21 - Skikda", "22 - Sidi Bel Abbès", "23 - Annaba", "24 - Guelma", "25 - Constantine",
    "26 - Médéa", "27 - Mostaganem", "28 - M'Sila", "29 - Mascara", "30 - Ouargla",
    "31 - Oran", "32 - El Bayadh", "33 - Illizi", "34 - Bordj Bou Arréridj", "35 - Boumerdès",
    "36 - El Tarf", "37 - Tindouf", "38 - Tissemsilt", "39 - El Oued", "40 - Khenchela",
    "41 - Souk Ahras", "42 - Tipaza", "43 - Mila", "44 - Aïn Defla", "45 - Naâma",
    "46 - Aïn Témouchent", "47 - Ghardaïa", "48 - Relizane", "49 - Timimoun", "50 - Bordj Badji Mokhtar",
    "51 - Ouled Djellal", "52 - Béni Abbès", "53 - In Salah", "54 - In Guezzam", "55 - Touggourt",
    "56 - Djanet", "57 - El M'Ghair", "58 - El Meniaa",
]

from contextlib import asynccontextmanager

Base.metadata.create_all(bind=engine)


@asynccontextmanager
async def lifespan(app: FastAPI):
    db = SessionLocal()
    try:
        seed_database(db)
    finally:
        db.close()
    yield


app = FastAPI(
    title="Madrassati DZ — Gestion Écoles de Langues & Soutien Scolaire",
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def format_dz_whatsapp(phone: str) -> str:
    digits = "".join(ch for ch in (phone or "") if ch.isdigit())
    if digits.startswith("0") and len(digits) == 10:
        return "213" + digits[1:]
    if digits.startswith("213"):
        return digits
    return digits


def _time_overlaps(start1: str, end1: str, start2: str, end2: str) -> bool:
    return start1 < end2 and start2 < end1


def _days_overlap(days1: str, days2: str) -> bool:
    set1 = {d.strip().lower() for d in days1.replace("-", "/").replace(",", "/").split("/") if d.strip()}
    set2 = {d.strip().lower() for d in days2.replace("-", "/").replace(",", "/").split("/") if d.strip()}
    return bool(set1.intersection(set2))


def compute_enrollment_balance(db: Session, enrollment: Enrollment) -> dict:
    paid = (
        db.query(func.coalesce(func.sum(Payment.amount_dzd), 0))
        .filter(Payment.enrollment_id == enrollment.id)
        .scalar()
        or 0
    )
    remaining = max(0, enrollment.total_agreed_dzd - paid)
    return {
        "paid_dzd": int(paid),
        "remaining_dzd": int(remaining),
        "is_fully_paid": remaining == 0,
    }


def compute_teacher_summary(db: Session, teacher: Teacher) -> dict:
    group_ids = [g.id for g in teacher.groups]
    collected_dzd = 0
    if group_ids:
        collected_dzd = (
            db.query(func.coalesce(func.sum(Payment.amount_dzd), 0))
            .join(Enrollment, Payment.enrollment_id == Enrollment.id)
            .filter(Enrollment.group_id.in_(group_ids))
            .scalar()
            or 0
        )
    sessions = (
        db.query(ClassSession)
        .filter(ClassSession.teacher_id == teacher.id, ClassSession.teacher_present.is_(True))
        .all()
    )
    sessions_count = len(sessions)
    total_hours = sum(s.duration_hours for s in sessions)

    if teacher.payout_model == "percentage":
        earned_dzd = round(collected_dzd * (teacher.payout_rate / 100.0))
    elif teacher.payout_model == "per_session":
        earned_dzd = round(sessions_count * teacher.payout_rate)
    elif teacher.payout_model == "hourly":
        earned_dzd = round(total_hours * teacher.payout_rate)
    else:
        earned_dzd = round(teacher.payout_rate)

    already_paid_dzd = (
        db.query(func.coalesce(func.sum(TeacherPayout.paid_amount_dzd), 0))
        .filter(TeacherPayout.teacher_id == teacher.id)
        .scalar()
        or 0
    )
    balance_due_dzd = max(0, int(earned_dzd) - int(already_paid_dzd))
    return {
        "id": teacher.id,
        "full_name": teacher.full_name,
        "full_name_ar": teacher.full_name_ar,
        "phone": teacher.phone,
        "specialty": teacher.specialty,
        "payout_model": teacher.payout_model,
        "payout_rate": teacher.payout_rate,
        "active": teacher.active,
        "groups_count": len(group_ids),
        "collected_dzd": int(collected_dzd),
        "sessions_count": sessions_count,
        "total_hours": round(total_hours, 1),
        "earned_dzd": int(earned_dzd),
        "already_paid_dzd": int(already_paid_dzd),
        "balance_due_dzd": balance_due_dzd,
    }


@app.get("/api/health")
def health_check():
    return {"status": "ok", "app": "Madrassati DZ"}


@app.get("/api/wilayas")
def get_wilayas():
    return ALGERIA_WILAYAS


@app.get("/api/settings")
def get_settings(db: Session = Depends(get_db)):
    s = db.query(SchoolSettings).first()
    if not s:
        raise HTTPException(status_code=404, detail="Paramètres introuvables")
    return s


@app.put("/api/settings")
def update_settings(payload: SchoolSettingsUpdate, db: Session = Depends(get_db)):
    s = db.query(SchoolSettings).first()
    if not s:
        s = SchoolSettings()
        db.add(s)
    for k, v in payload.model_dump().items():
        setattr(s, k, v)
    db.commit()
    db.refresh(s)
    return s


@app.get("/api/dashboard")
def get_dashboard(db: Session = Depends(get_db)):
    from datetime import timedelta

    today = date.today()
    month_start = today.replace(day=1)
    total_students = db.query(func.count(Student.id)).scalar() or 0
    active_students = (
        db.query(func.count(func.distinct(Enrollment.student_id)))
        .filter(Enrollment.status == "active")
        .scalar()
        or 0
    )
    active_groups = db.query(func.count(Group.id)).filter(Group.status == "open").scalar() or 0
    total_teachers = db.query(func.count(Teacher.id)).filter(Teacher.active.is_(True)).scalar() or 0

    all_payments = db.query(Payment).all()
    total_revenue_dzd = sum(p.amount_dzd for p in all_payments)
    today_revenue_dzd = sum(p.amount_dzd for p in all_payments if p.paid_at and p.paid_at.date() == today)
    monthly_revenue_dzd = sum(
        p.amount_dzd for p in all_payments if p.paid_at and p.paid_at.date() >= month_start
    )
    by_method = {"cash": 0, "baridimob": 0, "cib": 0, "ccp": 0}
    for p in all_payments:
        by_method[p.method] = by_method.get(p.method, 0) + p.amount_dzd

    all_expenses = db.query(Expense).all()
    total_expenses_dzd = sum(e.amount_dzd for e in all_expenses)
    monthly_expenses_dzd = sum(
        e.amount_dzd for e in all_expenses if e.expense_date and e.expense_date >= month_start
    )
    total_teacher_paid_dzd = db.query(func.coalesce(func.sum(TeacherPayout.paid_amount_dzd), 0)).scalar() or 0

    # Last 7 days revenue vs expenses series from real records
    revenue_series = []
    for offset in range(6, -1, -1):
        d = today - timedelta(days=offset)
        day_rev = sum(p.amount_dzd for p in all_payments if p.paid_at and p.paid_at.date() == d)
        day_exp = sum(e.amount_dzd for e in all_expenses if e.expense_date == d)
        revenue_series.append({
            "date": d.isoformat(),
            "label": d.strftime("%d/%m"),
            "revenue_dzd": int(day_rev),
            "expenses_dzd": int(day_exp),
        })

    # Real attendance stats
    all_attendances = db.query(Attendance).all()
    att_counts = {"present": 0, "absent": 0, "late": 0, "excused": 0}
    for a in all_attendances:
        att_counts[a.status] = att_counts.get(a.status, 0) + 1
    att_total = len(all_attendances)
    att_rate = round(((att_counts["present"] + att_counts["late"]) / att_total) * 100) if att_total else 100

    enrollments = db.query(Enrollment).filter(Enrollment.status == "active").all()
    unpaid_items = []
    total_unpaid_dzd = 0
    for enr in enrollments:
        bal = compute_enrollment_balance(db, enr)
        if bal["remaining_dzd"] > 0:
            total_unpaid_dzd += bal["remaining_dzd"]
            unpaid_items.append({
                "enrollment_id": enr.id,
                "student_id": enr.student_id,
                "matricule": enr.student.matricule,
                "student_name": enr.student.full_name,
                "parent_phone": enr.student.parent_phone or enr.student.phone,
                "whatsapp_number": format_dz_whatsapp(enr.student.parent_phone or enr.student.phone),
                "group_code": enr.group.code,
                "group_name": enr.group.name,
                "total_agreed_dzd": enr.total_agreed_dzd,
                "paid_dzd": bal["paid_dzd"],
                "remaining_dzd": bal["remaining_dzd"],
                "next_due_date": str(enr.next_due_date) if enr.next_due_date else None,
            })

    teachers = db.query(Teacher).all()
    teacher_summaries = [compute_teacher_summary(db, t) for t in teachers]
    total_teacher_due_dzd = sum(t["balance_due_dzd"] for t in teacher_summaries)
    total_teacher_earned_dzd = sum(t["earned_dzd"] for t in teacher_summaries)

    recent_payments = (
        db.query(Payment)
        .order_by(Payment.paid_at.desc())
        .limit(8)
        .all()
    )
    recent_payments_data = [
        {
            "id": p.id,
            "receipt_number": p.receipt_number,
            "student_id": p.student_id,
            "student_name": p.student.full_name,
            "matricule": p.student.matricule,
            "amount_dzd": p.amount_dzd,
            "method": p.method,
            "period_label": p.period_label,
            "paid_at": p.paid_at.isoformat() if p.paid_at else None,
        }
        for p in recent_payments
    ]

    # Unified recent financial transactions ledger (Payments + Teacher Payouts + Expenses)
    unified_tx = []
    for p in all_payments:
        unified_tx.append({
            "tx_id": p.receipt_number,
            "party_name": p.student.full_name,
            "party_name_ar": p.student.full_name_ar,
            "party_sub": p.student.matricule,
            "party_type": "student",
            "party_id": p.student_id,
            "tx_type": p.payment_type,
            "direction": "in",
            "method": p.method,
            "amount_dzd": int(p.amount_dzd),
            "date": p.paid_at.isoformat() if p.paid_at else "",
            "status": "completed",
            "label": p.period_label,
            "receipt_payload": {
                "receipt_number": p.receipt_number,
                "student_name": p.student.full_name,
                "matricule": p.student.matricule,
                "group_code": p.enrollment.group.code if p.enrollment else "Frais divers",
                "amount_dzd": p.amount_dzd,
                "method": p.method,
                "reference": p.reference,
                "period_label": p.period_label,
                "paid_at": p.paid_at.isoformat() if p.paid_at else "",
            },
        })
    for tp in db.query(TeacherPayout).all():
        unified_tx.append({
            "tx_id": f"PAIE-T-{tp.id:04d}",
            "party_name": tp.teacher.full_name,
            "party_name_ar": tp.teacher.full_name_ar,
            "party_sub": tp.period_label,
            "party_type": "teacher",
            "party_id": tp.teacher_id,
            "tx_type": "teacher_payout",
            "direction": "out",
            "method": tp.method,
            "amount_dzd": int(tp.paid_amount_dzd),
            "date": tp.paid_at.isoformat() if tp.paid_at else "",
            "status": "completed",
            "label": tp.period_label,
            "receipt_payload": None,
        })
    for ex in all_expenses:
        unified_tx.append({
            "tx_id": f"DEP-{ex.id:04d}",
            "party_name": ex.title,
            "party_name_ar": ex.title,
            "party_sub": ex.category,
            "party_type": "expense",
            "party_id": ex.id,
            "tx_type": "expense",
            "direction": "out",
            "method": "cash",
            "amount_dzd": int(ex.amount_dzd),
            "date": f"{ex.expense_date}T12:00:00" if ex.expense_date else "",
            "status": "completed",
            "label": ex.notes or ex.category,
            "receipt_payload": None,
        })
    unified_tx.sort(key=lambda x: x["date"], reverse=True)

    groups_data = []
    for g in db.query(Group).all():
        groups_data.append({
            "id": g.id,
            "code": g.code,
            "name": g.name,
            "category": g.program.category,
            "teacher_name": g.teacher.full_name,
            "room_name": g.room.name,
            "schedule_days": g.schedule_days,
            "start_time": g.start_time,
            "end_time": g.end_time,
            "enrolled_count": len([e for e in g.enrollments if e.status == "active"]),
            "max_students": g.max_students,
        })

    return {
        "kpis": {
            "total_students": total_students,
            "active_students": active_students,
            "total_enrollments": len(enrollments),
            "active_groups": active_groups,
            "total_teachers": total_teachers,
            "today_revenue_dzd": int(today_revenue_dzd),
            "monthly_revenue_dzd": int(monthly_revenue_dzd),
            "total_revenue_dzd": int(total_revenue_dzd),
            "monthly_expenses_dzd": int(monthly_expenses_dzd),
            "total_expenses_dzd": int(total_expenses_dzd),
            "total_teacher_paid_dzd": int(total_teacher_paid_dzd),
            "total_teacher_earned_dzd": int(total_teacher_earned_dzd),
            "net_cashbox_dzd": int(total_revenue_dzd - total_expenses_dzd - total_teacher_paid_dzd),
            "total_unpaid_dzd": int(total_unpaid_dzd),
            "unpaid_count": len(unpaid_items),
            "total_teacher_due_dzd": int(total_teacher_due_dzd),
            "leads_open": db.query(func.count(Lead.id)).filter(Lead.status.notin_(["converted", "lost"])).scalar() or 0,
            "attendance_rate_pct": att_rate,
            "attendance_total": att_total,
        },
        "attendance_stats": {**att_counts, "total": att_total, "rate_pct": att_rate},
        "revenue_series": revenue_series,
        "revenue_by_method": by_method,
        "unpaid_items": unpaid_items,
        "recent_payments": recent_payments_data,
        "recent_transactions": unified_tx[:12],
        "groups": groups_data,
    }


# ---------- Rooms & Programs ----------

@app.get("/api/rooms")
def list_rooms(db: Session = Depends(get_db)):
    return db.query(Room).order_by(Room.name).all()


@app.post("/api/rooms")
def create_room(payload: RoomCreate, db: Session = Depends(get_db)):
    if db.query(Room).filter(Room.name == payload.name).first():
        raise HTTPException(status_code=400, detail="Cette salle existe déjà")
    room = Room(**payload.model_dump())
    db.add(room)
    db.commit()
    db.refresh(room)
    return room


@app.get("/api/programs")
def list_programs(db: Session = Depends(get_db)):
    return db.query(Program).order_by(Program.category, Program.name_fr).all()


@app.post("/api/programs")
def create_program(payload: ProgramCreate, db: Session = Depends(get_db)):
    prog = Program(**payload.model_dump())
    db.add(prog)
    db.commit()
    db.refresh(prog)
    return prog


# ---------- Teachers & Payouts ----------

@app.get("/api/teachers")
def list_teachers(db: Session = Depends(get_db)):
    teachers = db.query(Teacher).order_by(Teacher.full_name).all()
    return [compute_teacher_summary(db, t) for t in teachers]


@app.post("/api/teachers")
def create_teacher(payload: TeacherCreate, db: Session = Depends(get_db)):
    t = Teacher(**payload.model_dump())
    db.add(t)
    db.commit()
    db.refresh(t)
    return compute_teacher_summary(db, t)


@app.get("/api/teachers/{teacher_id}")
def get_teacher_detail(teacher_id: int, db: Session = Depends(get_db)):
    teacher = db.query(Teacher).filter(Teacher.id == teacher_id).first()
    if not teacher:
        raise HTTPException(status_code=404, detail="Enseignant introuvable")
    summary = compute_teacher_summary(db, teacher)
    groups = [
        {
            "id": g.id,
            "code": g.code,
            "name": g.name,
            "category": g.program.category,
            "program_name": g.program.name_fr,
            "room_name": g.room.name,
            "schedule_days": g.schedule_days,
            "start_time": g.start_time,
            "end_time": g.end_time,
            "enrolled_count": len([e for e in g.enrollments if e.status == "active"]),
            "max_students": g.max_students,
        }
        for g in teacher.groups
    ]
    payouts = [
        {
            "id": p.id,
            "period_label": p.period_label,
            "gross_collected_dzd": p.gross_collected_dzd,
            "sessions_count": p.sessions_count,
            "calculated_amount_dzd": p.calculated_amount_dzd,
            "paid_amount_dzd": p.paid_amount_dzd,
            "method": p.method,
            "notes": p.notes,
            "paid_at": p.paid_at.isoformat() if p.paid_at else None,
        }
        for p in sorted(teacher.payouts, key=lambda x: x.paid_at or datetime.min, reverse=True)
    ]
    sessions = (
        db.query(ClassSession)
        .filter(ClassSession.teacher_id == teacher.id)
        .order_by(ClassSession.session_date.desc())
        .limit(15)
        .all()
    )
    sessions_data = [
        {
            "id": s.id,
            "group_code": s.group.code,
            "session_date": str(s.session_date),
            "duration_hours": s.duration_hours,
            "topic": s.topic,
            "present_count": len([a for a in s.attendances if a.status == "present"]),
            "teacher_present": s.teacher_present,
        }
        for s in sessions
    ]
    return {**summary, "groups": groups, "payouts": payouts, "sessions": sessions_data}


@app.get("/api/teacher-payouts")
def list_teacher_payouts(db: Session = Depends(get_db)):
    payouts = db.query(TeacherPayout).order_by(TeacherPayout.paid_at.desc()).all()
    return [
        {
            "id": p.id,
            "teacher_id": p.teacher_id,
            "teacher_name": p.teacher.full_name,
            "period_label": p.period_label,
            "gross_collected_dzd": p.gross_collected_dzd,
            "sessions_count": p.sessions_count,
            "calculated_amount_dzd": p.calculated_amount_dzd,
            "paid_amount_dzd": p.paid_amount_dzd,
            "method": p.method,
            "notes": p.notes,
            "paid_at": p.paid_at.isoformat() if p.paid_at else None,
        }
        for p in payouts
    ]


@app.post("/api/teacher-payouts")
def create_teacher_payout(payload: TeacherPayoutCreate, db: Session = Depends(get_db)):
    teacher = db.query(Teacher).filter(Teacher.id == payload.teacher_id).first()
    if not teacher:
        raise HTTPException(status_code=404, detail="Enseignant introuvable")
    summary = compute_teacher_summary(db, teacher)
    payout = TeacherPayout(
        teacher_id=teacher.id,
        period_label=payload.period_label,
        gross_collected_dzd=summary["collected_dzd"],
        sessions_count=summary["sessions_count"],
        calculated_amount_dzd=summary["earned_dzd"],
        paid_amount_dzd=payload.paid_amount_dzd,
        method=payload.method,
        notes=payload.notes,
    )
    db.add(payout)
    db.commit()
    db.refresh(payout)
    return {"payout_id": payout.id, "teacher": compute_teacher_summary(db, teacher)}


# ---------- Groups (with Room & Teacher conflict detection) ----------

@app.get("/api/groups")
def list_groups(db: Session = Depends(get_db)):
    groups = db.query(Group).order_by(Group.code).all()
    res = []
    for g in groups:
        price = g.price_override_dzd if g.price_override_dzd is not None else g.program.default_price_dzd
        active_enr = [e for e in g.enrollments if e.status == "active"]
        res.append({
            "id": g.id,
            "code": g.code,
            "name": g.name,
            "program_id": g.program_id,
            "program_name": g.program.name_fr,
            "program_name_ar": g.program.name_ar,
            "category": g.program.category,
            "level_label": g.program.level_label,
            "billing_mode": g.program.billing_mode,
            "sessions_per_cycle": g.program.sessions_per_cycle,
            "price_dzd": price,
            "teacher_id": g.teacher_id,
            "teacher_name": g.teacher.full_name,
            "room_id": g.room_id,
            "room_name": g.room.name,
            "schedule_days": g.schedule_days,
            "start_time": g.start_time,
            "end_time": g.end_time,
            "max_students": g.max_students,
            "enrolled_count": len(active_enr),
            "status": g.status,
        })
    return res


@app.post("/api/groups")
def create_group(payload: GroupCreate, db: Session = Depends(get_db)):
    if db.query(Group).filter(Group.code == payload.code).first():
        raise HTTPException(status_code=400, detail="Ce code de groupe existe déjà")
    if payload.start_time >= payload.end_time:
        raise HTTPException(status_code=400, detail="L'heure de fin doit être après l'heure de début")

    # Conflict check: Room or Teacher double-booked on same day & overlapping time
    existing_groups = db.query(Group).filter(Group.status != "completed").all()
    for g in existing_groups:
        if _days_overlap(g.schedule_days, payload.schedule_days) and _time_overlaps(
            g.start_time, g.end_time, payload.start_time, payload.end_time
        ):
            if g.room_id == payload.room_id:
                raise HTTPException(
                    status_code=409,
                    detail=f"Conflit de salle : {g.room.name} déjà occupée par {g.code} ({g.schedule_days} {g.start_time}-{g.end_time})",
                )
            if g.teacher_id == payload.teacher_id:
                raise HTTPException(
                    status_code=409,
                    detail=f"Conflit enseignant : {g.teacher.full_name} déjà affecté à {g.code} ({g.schedule_days} {g.start_time}-{g.end_time})",
                )

    group = Group(**payload.model_dump())
    db.add(group)
    db.commit()
    db.refresh(group)
    return {"id": group.id, "code": group.code, "name": group.name}


# ---------- Students & QR Badges ----------

def _serialize_student(db: Session, s: Student) -> dict:
    enr_list = []
    total_remaining = 0
    for e in s.enrollments:
        bal = compute_enrollment_balance(db, e)
        if e.status == "active":
            total_remaining += bal["remaining_dzd"]
        enr_list.append({
            "id": e.id,
            "group_id": e.group_id,
            "group_code": e.group.code,
            "group_name": e.group.name,
            "category": e.group.program.category,
            "program_name": e.group.program.name_fr,
            "level_label": e.group.program.level_label,
            "teacher_name": e.group.teacher.full_name,
            "total_agreed_dzd": e.total_agreed_dzd,
            "discount_dzd": e.discount_dzd,
            "paid_dzd": bal["paid_dzd"],
            "remaining_dzd": bal["remaining_dzd"],
            "sessions_remaining": e.sessions_remaining,
            "status": e.status,
            "next_due_date": str(e.next_due_date) if e.next_due_date else None,
        })
    total_paid = sum(p.amount_dzd for p in s.payments)
    return {
        "id": s.id,
        "matricule": s.matricule,
        "full_name": s.full_name,
        "full_name_ar": s.full_name_ar,
        "gender": s.gender,
        "birth_date": str(s.birth_date) if s.birth_date else None,
        "phone": s.phone,
        "parent_name": s.parent_name,
        "parent_phone": s.parent_phone,
        "whatsapp_number": format_dz_whatsapp(s.parent_phone or s.phone),
        "wilaya": s.wilaya,
        "commune": s.commune,
        "school_track": s.school_track,
        "academic_level": s.academic_level,
        "placement_level": s.placement_level,
        "registration_fee_paid": s.registration_fee_paid,
        "notes": s.notes,
        "total_paid_dzd": int(total_paid),
        "total_remaining_dzd": int(total_remaining),
        "enrollments": enr_list,
    }


@app.get("/api/students")
def list_students(q: Optional[str] = Query(default=None), db: Session = Depends(get_db)):
    query = db.query(Student)
    if q:
        like = f"%{q.strip()}%"
        query = query.filter(
            (Student.full_name.ilike(like))
            | (Student.full_name_ar.ilike(like))
            | (Student.matricule.ilike(like))
            | (Student.phone.ilike(like))
            | (Student.parent_phone.ilike(like))
        )
    students = query.order_by(Student.id.desc()).all()
    return [_serialize_student(db, s) for s in students]


@app.post("/api/students")
def create_student(payload: StudentCreate, db: Session = Depends(get_db)):
    last_id = db.query(func.max(Student.id)).scalar() or 0
    matricule = f"DZ-2026-{last_id + 1:04d}"
    student = Student(matricule=matricule, **payload.model_dump())
    db.add(student)
    db.commit()
    db.refresh(student)
    return _serialize_student(db, student)


@app.get("/api/students/{student_id}")
def get_student_profile(student_id: int, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Élève introuvable")
    base = _serialize_student(db, student)
    payments = [
        {
            "id": p.id,
            "receipt_number": p.receipt_number,
            "student_name": student.full_name,
            "matricule": student.matricule,
            "group_code": p.enrollment.group.code if p.enrollment else "Frais divers",
            "payment_type": p.payment_type,
            "amount_dzd": p.amount_dzd,
            "method": p.method,
            "reference": p.reference,
            "period_label": p.period_label,
            "received_by": p.received_by,
            "paid_at": p.paid_at.isoformat() if p.paid_at else None,
        }
        for p in sorted(student.payments, key=lambda x: x.paid_at or datetime.min, reverse=True)
    ]
    attendances = [
        {
            "id": a.id,
            "group_code": a.session.group.code,
            "group_name": a.session.group.name,
            "session_date": str(a.session.session_date),
            "topic": a.session.topic,
            "status": a.status,
            "checked_in_via": a.checked_in_via,
            "checked_at": a.checked_at.isoformat() if a.checked_at else None,
        }
        for a in sorted(student.attendances, key=lambda x: x.checked_at or datetime.min, reverse=True)
    ]
    att_stats = {
        "present": sum(1 for a in attendances if a["status"] == "present"),
        "absent": sum(1 for a in attendances if a["status"] == "absent"),
        "late": sum(1 for a in attendances if a["status"] == "late"),
        "excused": sum(1 for a in attendances if a["status"] == "excused"),
        "total": len(attendances),
    }
    return {**base, "payments": payments, "attendances": attendances, "attendance_stats": att_stats}


@app.get("/api/groups/{group_id}/students")
def get_group_students(group_id: int, db: Session = Depends(get_db)):
    group = db.query(Group).filter(Group.id == group_id).first()
    if not group:
        raise HTTPException(status_code=404, detail="Groupe introuvable")
    rows = []
    for e in group.enrollments:
        if e.status != "active":
            continue
        bal = compute_enrollment_balance(db, e)
        rows.append({
            "student_id": e.student_id,
            "enrollment_id": e.id,
            "matricule": e.student.matricule,
            "full_name": e.student.full_name,
            "full_name_ar": e.student.full_name_ar,
            "sessions_remaining": e.sessions_remaining,
            "remaining_dzd": bal["remaining_dzd"],
        })
    return rows


@app.get("/api/students/{student_id}/qr")
def get_student_qr(student_id: int, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Élève introuvable")
    qr = qrcode.QRCode(box_size=8, border=2)
    qr.add_data(student.matricule)
    qr.make(fit=True)
    img = qr.make_image(fill_color="#0f766e", back_color="white")
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    buf.seek(0)
    return StreamingResponse(buf, media_type="image/png")


# ---------- Enrollments & Payments (Tranches + Receipts) ----------

@app.post("/api/enrollments")
def create_enrollment(payload: EnrollmentCreate, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.id == payload.student_id).first()
    group = db.query(Group).filter(Group.id == payload.group_id).first()
    if not student or not group:
        raise HTTPException(status_code=404, detail="Élève ou groupe introuvable")

    dup = (
        db.query(Enrollment)
        .filter(
            Enrollment.student_id == student.id,
            Enrollment.group_id == group.id,
            Enrollment.status == "active",
        )
        .first()
    )
    if dup:
        raise HTTPException(status_code=400, detail="Élève déjà inscrit dans ce groupe")

    base_price = group.price_override_dzd if group.price_override_dzd is not None else group.program.default_price_dzd
    agreed = max(0, base_price - payload.discount_dzd)
    sessions_rem = (
        payload.sessions_remaining
        if payload.sessions_remaining is not None
        else group.program.sessions_per_cycle
    )

    enr = Enrollment(
        student_id=student.id,
        group_id=group.id,
        total_agreed_dzd=agreed,
        discount_dzd=payload.discount_dzd,
        discount_reason=payload.discount_reason,
        sessions_remaining=sessions_rem,
        next_due_date=payload.next_due_date or date.today(),
    )
    db.add(enr)
    db.commit()
    db.refresh(enr)
    return _serialize_student(db, student)


@app.get("/api/payments")
def list_payments(db: Session = Depends(get_db)):
    payments = db.query(Payment).order_by(Payment.paid_at.desc()).all()
    return [
        {
            "id": p.id,
            "receipt_number": p.receipt_number,
            "student_id": p.student_id,
            "student_name": p.student.full_name,
            "matricule": p.student.matricule,
            "enrollment_id": p.enrollment_id,
            "group_code": p.enrollment.group.code if p.enrollment else "Frais divers",
            "payment_type": p.payment_type,
            "amount_dzd": p.amount_dzd,
            "method": p.method,
            "reference": p.reference,
            "period_label": p.period_label,
            "received_by": p.received_by,
            "paid_at": p.paid_at.isoformat() if p.paid_at else None,
        }
        for p in payments
    ]


@app.post("/api/payments")
def create_payment(payload: PaymentCreate, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.id == payload.student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Élève introuvable")

    if payload.enrollment_id:
        enr = db.query(Enrollment).filter(Enrollment.id == payload.enrollment_id).first()
        if not enr:
            raise HTTPException(status_code=404, detail="Inscription introuvable")

    last_id = db.query(func.max(Payment.id)).scalar() or 0
    receipt_number = f"REC-2026-{last_id + 1:05d}"

    payment = Payment(
        receipt_number=receipt_number,
        student_id=payload.student_id,
        enrollment_id=payload.enrollment_id,
        payment_type=payload.payment_type,
        amount_dzd=payload.amount_dzd,
        method=payload.method,
        reference=payload.reference,
        period_label=payload.period_label,
        received_by=payload.received_by,
    )
    if payload.payment_type == "registration":
        student.registration_fee_paid = True

    db.add(payment)
    db.commit()
    db.refresh(payment)

    remaining_dzd = 0
    group_name = "Frais d'inscription / Divers"
    if payment.enrollment:
        bal = compute_enrollment_balance(db, payment.enrollment)
        remaining_dzd = bal["remaining_dzd"]
        group_name = f"{payment.enrollment.group.code} — {payment.enrollment.group.name}"

    return {
        "id": payment.id,
        "receipt_number": payment.receipt_number,
        "student_name": student.full_name,
        "student_name_ar": student.full_name_ar,
        "matricule": student.matricule,
        "group_name": group_name,
        "payment_type": payment.payment_type,
        "amount_dzd": payment.amount_dzd,
        "remaining_dzd": remaining_dzd,
        "method": payment.method,
        "reference": payment.reference,
        "period_label": payment.period_label,
        "received_by": payment.received_by,
        "paid_at": payment.paid_at.isoformat() if payment.paid_at else None,
    }


# ---------- QR Reception Check-in & Attendance ----------

@app.post("/api/checkin")
def qr_checkin(payload: CheckInRequest, db: Session = Depends(get_db)):
    q = payload.matricule_or_query.strip()
    student = (
        db.query(Student)
        .filter(
            (Student.matricule.ilike(q))
            | (Student.full_name.ilike(f"%{q}%"))
            | (Student.phone.ilike(f"%{q}%"))
        )
        .first()
    )
    if not student:
        raise HTTPException(status_code=404, detail=f"Aucun élève trouvé pour '{q}'")

    active_enrollments = [e for e in student.enrollments if e.status == "active"]
    if not active_enrollments:
        raise HTTPException(status_code=400, detail="Cet élève n'a aucune inscription active")

    target_enr = None
    if payload.group_id:
        target_enr = next((e for e in active_enrollments if e.group_id == payload.group_id), None)
    if not target_enr:
        target_enr = active_enrollments[0]

    today = date.today()
    session = (
        db.query(ClassSession)
        .filter(ClassSession.group_id == target_enr.group_id, ClassSession.session_date == today)
        .first()
    )
    if not session:
        session = ClassSession(
            group_id=target_enr.group_id,
            teacher_id=target_enr.group.teacher_id,
            session_date=today,
            duration_hours=2.0,
            topic=payload.session_topic or f"Séance du {today.strftime('%d/%m/%Y')}",
            teacher_present=True,
        )
        db.add(session)
        db.flush()

    existing_att = (
        db.query(Attendance)
        .filter(Attendance.session_id == session.id, Attendance.student_id == student.id)
        .first()
    )
    already_checked = existing_att is not None
    if not existing_att:
        att = Attendance(
            session_id=session.id,
            student_id=student.id,
            status="present",
            checked_in_via=payload.checked_in_via,
        )
        db.add(att)
        if target_enr.sessions_remaining > 0:
            target_enr.sessions_remaining -= 1
        db.commit()

    bal = compute_enrollment_balance(db, target_enr)
    alert_level = "ok"
    alert_message = "Accès autorisé — Situation régulière"
    if bal["remaining_dzd"] > 0:
        alert_level = "warning"
        alert_message = f"Reste à payer : {bal['remaining_dzd']:,} DA".replace(",", " ")
    if target_enr.sessions_remaining == 0 and bal["remaining_dzd"] > 0:
        alert_level = "danger"
        alert_message = f"Séances épuisées & impayé ({bal['remaining_dzd']:,} DA)".replace(",", " ")

    return {
        "already_checked_in": already_checked,
        "alert_level": alert_level,
        "alert_message": alert_message,
        "student": {
            "id": student.id,
            "matricule": student.matricule,
            "full_name": student.full_name,
            "full_name_ar": student.full_name_ar,
            "parent_phone": student.parent_phone or student.phone,
            "whatsapp_number": format_dz_whatsapp(student.parent_phone or student.phone),
        },
        "enrollment": {
            "id": target_enr.id,
            "group_code": target_enr.group.code,
            "group_name": target_enr.group.name,
            "room_name": target_enr.group.room.name,
            "teacher_name": target_enr.group.teacher.full_name,
            "sessions_remaining": target_enr.sessions_remaining,
            "paid_dzd": bal["paid_dzd"],
            "remaining_dzd": bal["remaining_dzd"],
        },
    }


@app.get("/api/attendance/recent")
def recent_attendance(db: Session = Depends(get_db)):
    rows = (
        db.query(Attendance)
        .order_by(Attendance.checked_at.desc())
        .limit(15)
        .all()
    )
    return [
        {
            "id": a.id,
            "student_id": a.student_id,
            "student_name": a.student.full_name,
            "matricule": a.student.matricule,
            "group_id": a.session.group_id,
            "group_code": a.session.group.code,
            "status": a.status,
            "checked_in_via": a.checked_in_via,
            "checked_at": a.checked_at.isoformat() if a.checked_at else None,
        }
        for a in rows
    ]


@app.get("/api/attendance")
def list_attendance(
    group_id: Optional[int] = Query(default=None),
    status: Optional[str] = Query(default=None),
    db: Session = Depends(get_db),
):
    rows = db.query(Attendance).order_by(Attendance.checked_at.desc()).all()
    filtered = []
    counts = {"present": 0, "absent": 0, "late": 0, "excused": 0}
    for a in rows:
        counts[a.status] = counts.get(a.status, 0) + 1
        if group_id and a.session.group_id != group_id:
            continue
        if status and a.status != status:
            continue
        filtered.append({
            "id": a.id,
            "student_id": a.student_id,
            "student_name": a.student.full_name,
            "matricule": a.student.matricule,
            "group_id": a.session.group_id,
            "group_code": a.session.group.code,
            "group_name": a.session.group.name,
            "session_date": str(a.session.session_date),
            "topic": a.session.topic,
            "status": a.status,
            "checked_in_via": a.checked_in_via,
            "checked_at": a.checked_at.isoformat() if a.checked_at else None,
        })
    total = len(rows)
    rate_pct = round(((counts["present"] + counts["late"]) / total) * 100) if total else 100
    return {
        "stats": {**counts, "total": total, "rate_pct": rate_pct},
        "records": filtered,
    }


@app.post("/api/attendance/mark")
def mark_attendance(payload: AttendanceMarkRequest, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.id == payload.student_id).first()
    group = db.query(Group).filter(Group.id == payload.group_id).first()
    if not student or not group:
        raise HTTPException(status_code=404, detail="Élève ou groupe introuvable")
    target_date = payload.session_date or date.today()
    session = (
        db.query(ClassSession)
        .filter(ClassSession.group_id == group.id, ClassSession.session_date == target_date)
        .first()
    )
    if not session:
        session = ClassSession(
            group_id=group.id,
            teacher_id=group.teacher_id,
            session_date=target_date,
            duration_hours=2.0,
            topic=payload.session_topic or f"Séance du {target_date.strftime('%d/%m/%Y')}",
            teacher_present=True,
        )
        db.add(session)
        db.flush()

    existing = (
        db.query(Attendance)
        .filter(Attendance.session_id == session.id, Attendance.student_id == student.id)
        .first()
    )
    if existing:
        existing.status = payload.status
        existing.checked_in_via = "manual"
    else:
        db.add(
            Attendance(
                session_id=session.id,
                student_id=student.id,
                status=payload.status,
                checked_in_via="manual",
            )
        )
        if payload.status in ("present", "late"):
            enr = (
                db.query(Enrollment)
                .filter(
                    Enrollment.student_id == student.id,
                    Enrollment.group_id == group.id,
                    Enrollment.status == "active",
                )
                .first()
            )
            if enr and enr.sessions_remaining > 0:
                enr.sessions_remaining -= 1
    db.commit()
    return {"ok": True, "student_id": student.id, "group_id": group.id, "status": payload.status}


# ---------- Leads (CRM + Placement Tests) & Expenses ----------

@app.get("/api/leads")
def list_leads(db: Session = Depends(get_db)):
    return db.query(Lead).order_by(Lead.created_at.desc()).all()


@app.post("/api/leads")
def create_lead(payload: LeadCreate, db: Session = Depends(get_db)):
    lead = Lead(**payload.model_dump())
    db.add(lead)
    db.commit()
    db.refresh(lead)
    return lead


@app.patch("/api/leads/{lead_id}")
def update_lead(lead_id: int, payload: LeadUpdate, db: Session = Depends(get_db)):
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Prospect introuvable")
    for k, v in payload.model_dump().items():
        setattr(lead, k, v)
    db.commit()
    db.refresh(lead)
    return lead


@app.post("/api/leads/{lead_id}/convert")
def convert_lead_to_student(lead_id: int, db: Session = Depends(get_db)):
    lead = db.query(Lead).filter(Lead.id == lead_id).first()
    if not lead:
        raise HTTPException(status_code=404, detail="Prospect introuvable")
    last_id = db.query(func.max(Student.id)).scalar() or 0
    matricule = f"DZ-2026-{last_id + 1:04d}"
    student = Student(
        matricule=matricule,
        full_name=lead.full_name,
        phone=lead.phone,
        parent_phone=lead.phone,
        school_track=lead.category if lead.category in ("langues", "soutien") else "langues",
        placement_level=lead.recommended_level or "A évaluer",
        notes=f"Converti depuis prospect ({lead.source}) — {lead.interested_in}. {lead.notes}",
    )
    lead.status = "converted"
    db.add(student)
    db.commit()
    db.refresh(student)
    return _serialize_student(db, student)


@app.get("/api/expenses")
def list_expenses(db: Session = Depends(get_db)):
    return db.query(Expense).order_by(Expense.expense_date.desc(), Expense.id.desc()).all()


@app.post("/api/expenses")
def create_expense(payload: ExpenseCreate, db: Session = Depends(get_db)):
    data = payload.model_dump()
    if not data.get("expense_date"):
        data["expense_date"] = date.today()
    exp = Expense(**data)
    db.add(exp)
    db.commit()
    db.refresh(exp)
    return exp


# ---------- Static Frontend ----------

STATIC_DIR = os.path.join(os.path.dirname(__file__), "static")
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.get("/")
def serve_index():
    return FileResponse(os.path.join(STATIC_DIR, "index.html"))
