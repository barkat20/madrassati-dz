import base64
import io
import os
import re
import secrets
import unicodedata
import uuid
from contextlib import asynccontextmanager
from datetime import date, datetime
from typing import List, Optional

import qrcode
from fastapi import Depends, FastAPI, File, Form, HTTPException, Query, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse, StreamingResponse
from fastapi.staticfiles import StaticFiles
from sqlalchemy import func
from sqlalchemy.orm import Session

from .auth import (
    create_access_token,
    get_optional_user,
    hash_password,
    require_user,
    verify_password,
)
from .database import Base, SessionLocal, engine, ensure_sqlite_columns, get_db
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
    SessionReport,
    Student,
    StudentDocument,
    Teacher,
    TeacherPayout,
    UserAccount,
)
from .schemas import (
    AttendanceMarkRequest,
    ChangeCredentialsRequest,
    CheckInRequest,
    EnrollmentCreate,
    EnrollmentOutcomeUpdate,
    ExpenseCreate,
    GroupCreate,
    LeadCreate,
    LeadUpdate,
    LoginRequest,
    PaymentCreate,
    ProgramCreate,
    RoomCreate,
    SchoolSettingsUpdate,
    SessionReportCreate,
    SessionReportReview,
    StudentCreate,
    StudentUpdate,
    TeacherBatchAttendanceSubmit,
    TeacherContractUpdate,
    TeacherCreate,
    TeacherPayoutCreate,
    UserAccountCreate,
)
from .seed import seed_database, seed_default_accounts

UPLOAD_DIR = os.path.join(os.path.dirname(os.path.dirname(__file__)), "uploads", "students")
os.makedirs(UPLOAD_DIR, exist_ok=True)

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

Base.metadata.create_all(bind=engine)
ensure_sqlite_columns()


@asynccontextmanager
async def lifespan(app: FastAPI):
    ensure_sqlite_columns()
    db = SessionLocal()
    try:
        seed_database(db)
        seed_default_accounts(db)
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
    if not digits:
        return ""
    if digits.startswith("00213"):
        digits = digits[2:]
    if digits.startswith("2130") and len(digits) >= 13:
        digits = "213" + digits[4:]
    elif digits.startswith("0") and len(digits) in (9, 10):
        digits = "213" + digits[1:]
    elif len(digits) == 9 and digits[0] in "567":
        digits = "213" + digits
    return digits


def _time_overlaps(start1: str, end1: str, start2: str, end2: str) -> bool:
    return start1 < end2 and start2 < end1


def _days_overlap(days1: str, days2: str) -> bool:
    set1 = {d.strip().lower() for d in days1.replace("-", "/").replace(",", "/").split("/") if d.strip()}
    set2 = {d.strip().lower() for d in days2.replace("-", "/").replace(",", "/").split("/") if d.strip()}
    return bool(set1.intersection(set2))


def _infer_sessions_per_week(schedule_days: str) -> int:
    parts = [d.strip() for d in str(schedule_days or "").replace("-", "/").replace(",", "/").split("/") if d.strip()]
    return max(1, min(7, len(parts)))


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


def _calc_algerian_irg(taxable_income: float) -> int:
    """Barème mensuel IRG Salaires (Article 104 CIDTA — Algérie 2022–2026)."""
    rni = float(taxable_income or 0)
    if rni <= 30000:
        return 0
    # Tranches progressives mensuelles
    brut_irg = 0.0
    if rni > 20000:
        brut_irg += min(rni - 20000, 20000) * 0.23
    if rni > 40000:
        brut_irg += min(rni - 40000, 40000) * 0.27
    if rni > 80000:
        brut_irg += min(rni - 80000, 80000) * 0.30
    if rni > 160000:
        brut_irg += min(rni - 160000, 160000) * 0.33
    if rni > 320000:
        brut_irg += (rni - 320000) * 0.35
    # Abattement général de 40% (min 1 000 DA, max 1 500 DA / mois)
    abattement = min(1500.0, max(1000.0, brut_irg * 0.40))
    irg = max(0.0, brut_irg - abattement)
    # Lissage dégressif pour RNI entre 30 000 DA et 35 000 DA
    if rni < 35000:
        irg = max(0.0, irg * (137.0 / 51.0) - (27925.0 / 8.0))
    return int(round(irg))


def _compute_algerian_payroll(teacher: Teacher, pct_bonus_dzd: int = 0) -> dict:
    base = int(teacher.base_salary_dzd or 0)
    if base == 0 and (teacher.compensation_type == "salary" or teacher.payout_model == "fixed_monthly"):
        base = int(round(teacher.payout_rate or 0))
    iep = int(teacher.iep_dzd or 0)
    perf = int(teacher.performance_bonus_dzd or 0)
    extra_fixed = int(teacher.extra_fixed_dzd or 0)
    panier = int(teacher.panier_dzd or 0)
    transport = int(teacher.transport_dzd or 0)

    salaire_poste = base + iep + perf + extra_fixed + int(pct_bonus_dzd)
    salaire_brut = salaire_poste + panier + transport
    cnas_enabled = bool(getattr(teacher, "cnas_enabled", True))
    if cnas_enabled and salaire_poste > 0:
        cnas_emp = int(round(salaire_poste * 0.09))
        cnas_employer = int(round(salaire_poste * 0.26))
        taxable_income = max(0, salaire_poste - cnas_emp + panier + transport)
        irg = _calc_algerian_irg(taxable_income)
    else:
        cnas_emp = 0
        cnas_employer = 0
        taxable_income = salaire_brut
        irg = 0
    net_salary = max(0, salaire_brut - cnas_emp - irg)
    return {
        "base_salary_dzd": base,
        "iep_dzd": iep,
        "performance_bonus_dzd": perf,
        "panier_dzd": panier,
        "transport_dzd": transport,
        "extra_fixed_dzd": extra_fixed,
        "extra_percentage_rate": float(teacher.extra_percentage_rate or 0.0),
        "pct_bonus_dzd": int(pct_bonus_dzd),
        "salaire_poste_dzd": salaire_poste,
        "salaire_brut_dzd": salaire_brut,
        "cnas_enabled": cnas_enabled,
        "cnas_employee_dzd": cnas_emp,
        "cnas_employer_dzd": cnas_employer,
        "taxable_income_dzd": taxable_income,
        "irg_dzd": irg,
        "net_salary_dzd": net_salary,
        "employer_total_cost_dzd": salaire_brut + cnas_employer,
        "snmg_2026_dzd": 24000,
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

    comp_type = teacher.compensation_type or ("salary" if teacher.payout_model == "fixed_monthly" else "contract")
    extra_pct_rate = float(getattr(teacher, "extra_percentage_rate", 0.0) or 0.0)
    extra_fixed = int(getattr(teacher, "extra_fixed_dzd", 0) or 0)
    pct_bonus_dzd = round(collected_dzd * (extra_pct_rate / 100.0)) if extra_pct_rate > 0 else 0

    payroll = _compute_algerian_payroll(teacher, pct_bonus_dzd=pct_bonus_dzd)
    if comp_type == "salary" or teacher.payout_model == "fixed_monthly":
        earned_dzd = payroll["net_salary_dzd"]
    elif teacher.payout_model == "percentage":
        earned_dzd = round(collected_dzd * (teacher.payout_rate / 100.0)) + extra_fixed + pct_bonus_dzd
    elif teacher.payout_model == "per_session":
        earned_dzd = round(sessions_count * teacher.payout_rate) + extra_fixed + pct_bonus_dzd
    elif teacher.payout_model == "hourly":
        earned_dzd = round(total_hours * teacher.payout_rate) + extra_fixed + pct_bonus_dzd
    else:
        earned_dzd = round(teacher.payout_rate) + extra_fixed + pct_bonus_dzd

    already_paid_dzd = (
        db.query(func.coalesce(func.sum(TeacherPayout.paid_amount_dzd), 0))
        .filter(TeacherPayout.teacher_id == teacher.id)
        .scalar()
        or 0
    )
    balance_due_dzd = max(0, int(earned_dzd) - int(already_paid_dzd))
    account = db.query(UserAccount).filter(UserAccount.teacher_id == teacher.id).first()
    return {
        "id": teacher.id,
        "full_name": teacher.full_name,
        "full_name_ar": teacher.full_name_ar,
        "phone": teacher.phone,
        "specialty": teacher.specialty,
        "compensation_type": comp_type,
        "contract_type": teacher.contract_type or ("CDI / Salarié" if comp_type == "salary" else "Vacataire / Contrat"),
        "contract_ref": teacher.contract_ref or "",
        "contract_start": str(teacher.contract_start) if teacher.contract_start else "",
        "contract_end": str(teacher.contract_end) if teacher.contract_end else "",
        "contract_terms": teacher.contract_terms or "",
        "username": account.username if account else None,
        "payout_model": teacher.payout_model,
        "payout_rate": teacher.payout_rate,
        "base_salary_dzd": payroll["base_salary_dzd"],
        "iep_dzd": payroll["iep_dzd"],
        "performance_bonus_dzd": payroll["performance_bonus_dzd"],
        "panier_dzd": payroll["panier_dzd"],
        "transport_dzd": payroll["transport_dzd"],
        "extra_fixed_dzd": payroll["extra_fixed_dzd"],
        "extra_percentage_rate": extra_pct_rate,
        "cnas_enabled": payroll["cnas_enabled"],
        "cnas_number": getattr(teacher, "cnas_number", "") or "",
        "family_situation": getattr(teacher, "family_situation", "Célibataire") or "Célibataire",
        "payroll": payroll,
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
    for k, v in payload.model_dump(exclude_none=True).items():
        setattr(s, k, v)
    db.commit()
    db.refresh(s)
    return s


@app.post("/api/settings/logo")
async def upload_school_logo(
    file: Optional[UploadFile] = File(None),
    preset_url: Optional[str] = Form(None),
    db: Session = Depends(get_db),
):
    s = db.query(SchoolSettings).first()
    if not s:
        s = SchoolSettings()
        db.add(s)

    if preset_url:
        allowed_presets = {"/static/logo.svg", "/static/logo-crest.svg", "/static/logo-quill.svg"}
        if preset_url not in allowed_presets:
            raise HTTPException(status_code=400, detail="Modèle de logo invalide")
        s.logo_data = "" if preset_url == "/static/logo.svg" else preset_url
        db.commit()
        db.refresh(s)
        return s

    if not file:
        raise HTTPException(status_code=400, detail="Aucun fichier fourni")

    raw = await file.read()
    if len(raw) == 0 or len(raw) > 2 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Fichier logo invalide (max 2 Mo)")

    ext = os.path.splitext(file.filename or "")[1].lower()
    mime_map = {
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".jpeg": "image/jpeg",
        ".webp": "image/webp",
        ".svg": "image/svg+xml",
    }
    if ext:
        mime = mime_map.get(ext)
    else:
        mime = file.content_type if file.content_type in mime_map.values() else None
    if not mime:
        raise HTTPException(status_code=400, detail="Format accepté : PNG, JPG, WEBP ou SVG")

    b64 = base64.b64encode(raw).decode("ascii")
    s.logo_data = f"data:{mime};base64,{b64}"
    db.commit()
    db.refresh(s)
    return s


@app.delete("/api/settings/logo")
def reset_school_logo(db: Session = Depends(get_db)):
    s = db.query(SchoolSettings).first()
    if not s:
        raise HTTPException(status_code=404, detail="Paramètres introuvables")
    s.logo_data = ""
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
                "student_name_ar": p.student.full_name_ar,
                "matricule": p.student.matricule,
                "parent_name": p.student.parent_name or p.student.full_name,
                "parent_phone": p.student.parent_phone or p.student.phone,
                "whatsapp_number": format_dz_whatsapp(p.student.parent_phone or p.student.phone),
                "group_code": p.enrollment.group.code if p.enrollment else "Frais divers",
                "payment_type": p.payment_type,
                "amount_dzd": p.amount_dzd,
                "remaining_dzd": compute_enrollment_balance(db, p.enrollment)["remaining_dzd"] if p.enrollment else 0,
                "method": p.method,
                "reference": p.reference,
                "period_label": p.period_label,
                "received_by": p.received_by,
                "paid_at": p.paid_at.isoformat() if p.paid_at else "",
            },
        })
    for tp in db.query(TeacherPayout).all():
        unified_tx.append({
            "tx_id": f"DECH-{tp.paid_at.year if tp.paid_at else 2026}-{tp.id:05d}",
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
            "teacher_payout_payload": _serialize_teacher_payout(db, tp, tp.teacher),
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
            "sessions_per_week": g.sessions_per_week or _infer_sessions_per_week(g.schedule_days),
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

def _generate_unique_teacher_username(db: Session, full_name: str) -> str:
    cleaned = unicodedata.normalize("NFKD", full_name or "").encode("ascii", "ignore").decode("ascii").lower()
    cleaned = re.sub(r"[^a-z0-9\s]+", " ", cleaned)
    stop = {"pr", "dr", "m", "mr", "mme", "mlle", "prof", "ms", "mrs", "ustadh"}
    tokens = [tok for tok in cleaned.split() if tok and tok not in stop]
    base = ".".join(tokens[:2]) if tokens else "prof"
    if len(base) < 3:
        base = f"prof.{base}" if base else "prof"
    base = base[:40]
    candidate = base
    suffix = 2
    while db.query(UserAccount).filter(UserAccount.username == candidate).first():
        candidate = f"{base}{suffix}"
        suffix += 1
    return candidate


def _generate_temp_password() -> str:
    alphabet = "23456789abcdefghjkmnpqrstuvwxyz"
    return "Dz" + "".join(secrets.choice(alphabet) for _ in range(6))


@app.get("/api/teachers")
def list_teachers(db: Session = Depends(get_db)):
    teachers = db.query(Teacher).order_by(Teacher.full_name).all()
    return [compute_teacher_summary(db, t) for t in teachers]


@app.post("/api/teachers")
def create_teacher(payload: TeacherCreate, db: Session = Depends(get_db)):
    data = payload.model_dump(exclude={"username", "password"})
    if data.get("compensation_type") == "salary" or data.get("payout_model") == "fixed_monthly":
        data["compensation_type"] = "salary"
        data["payout_model"] = "fixed_monthly"
        if not data.get("contract_type"):
            data["contract_type"] = "CDI / Salarié"
        if data.get("base_salary_dzd", 0) > 0 and data.get("payout_rate", 0) == 0:
            data["payout_rate"] = float(data["base_salary_dzd"])
        elif data.get("base_salary_dzd", 0) == 0 and data.get("payout_rate", 0) > 0:
            data["base_salary_dzd"] = int(round(data["payout_rate"]))
    if data.get("payout_model") == "percentage" and data.get("payout_rate", 0) > 100:
        raise HTTPException(status_code=422, detail="Le pourcentage ne peut pas dépasser 100%")
    if data.get("contract_start") and data.get("contract_end") and data["contract_end"] < data["contract_start"]:
        raise HTTPException(status_code=422, detail="La date de fin de contrat doit être postérieure à la date de début")
    t = Teacher(**data)
    db.add(t)
    db.flush()

    if not (t.contract_ref or "").strip():
        prefix = "SAL" if t.compensation_type == "salary" else "CTR"
        t.contract_ref = f"{prefix}-{date.today().year}-{t.id:03d}"

    raw_username = (payload.username or "").strip().lower()
    if raw_username:
        if len(raw_username) < 3:
            raise HTTPException(status_code=422, detail="Le nom d'utilisateur doit contenir au moins 3 caractères")
        if db.query(UserAccount).filter(UserAccount.username == raw_username).first():
            raise HTTPException(status_code=400, detail="Ce nom d'utilisateur existe déjà")
        final_username = raw_username
    else:
        final_username = _generate_unique_teacher_username(db, t.full_name)

    raw_password = (payload.password or "").strip()
    if raw_password:
        if len(raw_password) < 4:
            raise HTTPException(status_code=422, detail="Le mot de passe doit contenir au moins 4 caractères")
        final_password = raw_password
    else:
        final_password = _generate_temp_password()

    db.add(
        UserAccount(
            username=final_username,
            password_hash=hash_password(final_password),
            role="teacher",
            display_name=t.full_name,
            teacher_id=t.id,
        )
    )
    db.commit()
    db.refresh(t)
    summary = compute_teacher_summary(db, t)
    summary["created_account"] = {
        "username": final_username,
        "password": final_password,
    }
    return summary


@app.patch("/api/teachers/{teacher_id}/contract")
def update_teacher_contract(
    teacher_id: int,
    payload: TeacherContractUpdate,
    db: Session = Depends(get_db),
):
    teacher = db.query(Teacher).filter(Teacher.id == teacher_id).first()
    if not teacher:
        raise HTTPException(status_code=404, detail="Enseignant introuvable")
    if payload.contract_start and payload.contract_end and payload.contract_end < payload.contract_start:
        raise HTTPException(status_code=422, detail="La date de fin de contrat doit être postérieure à la date de début")
    teacher.compensation_type = payload.compensation_type
    if payload.compensation_type == "salary":
        teacher.payout_model = "fixed_monthly"
        teacher.contract_type = payload.contract_type.strip() or "CDI / Salarié"
        eff_base = payload.base_salary_dzd if payload.base_salary_dzd > 0 else int(round(payload.payout_rate or 0))
        teacher.base_salary_dzd = eff_base
        teacher.payout_rate = float(payload.payout_rate or eff_base)
    else:
        next_model = payload.payout_model or (
            teacher.payout_model if teacher.payout_model != "fixed_monthly" else "percentage"
        )
        if next_model == "percentage" and payload.payout_rate > 100:
            raise HTTPException(status_code=422, detail="Le pourcentage ne peut pas dépasser 100%")
        teacher.payout_model = next_model
        teacher.contract_type = payload.contract_type.strip() or "Vacataire / Contrat"
        teacher.payout_rate = payload.payout_rate
        teacher.base_salary_dzd = payload.base_salary_dzd
    teacher.iep_dzd = payload.iep_dzd
    teacher.performance_bonus_dzd = payload.performance_bonus_dzd
    teacher.panier_dzd = payload.panier_dzd
    teacher.transport_dzd = payload.transport_dzd
    teacher.extra_fixed_dzd = payload.extra_fixed_dzd
    teacher.extra_percentage_rate = payload.extra_percentage_rate
    teacher.cnas_enabled = payload.cnas_enabled
    teacher.cnas_number = payload.cnas_number.strip()
    teacher.family_situation = payload.family_situation.strip() or "Célibataire"
    if payload.contract_ref.strip():
        teacher.contract_ref = payload.contract_ref.strip()
    elif not (teacher.contract_ref or "").strip():
        prefix = "SAL" if teacher.compensation_type == "salary" else "CTR"
        teacher.contract_ref = f"{prefix}-{date.today().year}-{teacher.id:03d}"
    teacher.contract_start = payload.contract_start
    teacher.contract_end = payload.contract_end
    teacher.contract_terms = payload.contract_terms.strip()
    db.commit()
    db.refresh(teacher)
    return compute_teacher_summary(db, teacher)


@app.post("/api/teachers/{teacher_id}/reset-credentials")
def reset_teacher_credentials(teacher_id: int, db: Session = Depends(get_db)):
    teacher = db.query(Teacher).filter(Teacher.id == teacher_id).first()
    if not teacher:
        raise HTTPException(status_code=404, detail="Enseignant introuvable")
    acc = db.query(UserAccount).filter(UserAccount.teacher_id == teacher.id).first()
    new_password = _generate_temp_password()
    if not acc:
        uname = _generate_unique_teacher_username(db, teacher.full_name)
        acc = UserAccount(
            username=uname,
            password_hash=hash_password(new_password),
            role="teacher",
            display_name=teacher.full_name,
            teacher_id=teacher.id,
        )
        db.add(acc)
    else:
        acc.password_hash = hash_password(new_password)
        acc.active = True
    db.commit()
    return {"username": acc.username, "password": new_password}


def _serialize_teacher_payout(db: Session, p: TeacherPayout, teacher: Teacher, summary: Optional[dict] = None) -> dict:
    s = summary or compute_teacher_summary(db, teacher)
    yr = p.paid_at.year if p.paid_at else date.today().year
    comp_type = teacher.compensation_type or ("salary" if teacher.payout_model == "fixed_monthly" else "contract")
    return {
        "id": p.id,
        "receipt_number": f"DECH-{yr}-{p.id:05d}",
        "teacher_id": p.teacher_id,
        "teacher_name": teacher.full_name,
        "teacher_name_ar": teacher.full_name_ar or "",
        "teacher_phone": teacher.phone or "",
        "teacher_specialty": teacher.specialty or "",
        "compensation_type": comp_type,
        "contract_type": teacher.contract_type or ("CDI / Salarié" if comp_type == "salary" else "Vacataire / Contrat"),
        "contract_ref": teacher.contract_ref or "",
        "period_label": p.period_label,
        "gross_collected_dzd": p.gross_collected_dzd,
        "sessions_count": p.sessions_count,
        "calculated_amount_dzd": p.calculated_amount_dzd,
        "paid_amount_dzd": p.paid_amount_dzd,
        "already_paid_dzd": s["already_paid_dzd"],
        "balance_due_dzd": s["balance_due_dzd"],
        "payout_category": p.payout_category or ("salary" if comp_type == "salary" else "contract"),
        "method": p.method,
        "notes": p.notes or "",
        "paid_at": p.paid_at.isoformat() if p.paid_at else None,
    }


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
            "sessions_per_week": g.sessions_per_week or _infer_sessions_per_week(g.schedule_days),
            "enrolled_count": len([e for e in g.enrollments if e.status == "active"]),
            "max_students": g.max_students,
        }
        for g in teacher.groups
    ]
    payouts = [
        _serialize_teacher_payout(db, p, teacher, summary)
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
    return {
        **summary,
        "groups": groups,
        "payouts": payouts,
        "sessions": sessions_data,
    }


@app.get("/api/teacher-payouts")
def list_teacher_payouts(db: Session = Depends(get_db)):
    payouts = db.query(TeacherPayout).order_by(TeacherPayout.paid_at.desc()).all()
    return [_serialize_teacher_payout(db, p, p.teacher) for p in payouts]


@app.post("/api/teacher-payouts")
def create_teacher_payout(payload: TeacherPayoutCreate, db: Session = Depends(get_db)):
    teacher = db.query(Teacher).filter(Teacher.id == payload.teacher_id).first()
    if not teacher:
        raise HTTPException(status_code=404, detail="Enseignant introuvable")
    summary = compute_teacher_summary(db, teacher)
    category = payload.payout_category or summary["compensation_type"]
    payout = TeacherPayout(
        teacher_id=teacher.id,
        period_label=payload.period_label,
        gross_collected_dzd=summary["collected_dzd"],
        sessions_count=summary["sessions_count"],
        calculated_amount_dzd=summary["earned_dzd"],
        paid_amount_dzd=payload.paid_amount_dzd,
        payout_category=category,
        method=payload.method,
        notes=payload.notes,
    )
    db.add(payout)
    db.commit()
    db.refresh(payout)
    updated_summary = compute_teacher_summary(db, teacher)
    return {
        "payout_id": payout.id,
        "payout": _serialize_teacher_payout(db, payout, teacher, updated_summary),
        "teacher": updated_summary,
    }


# ---------- Groups (with Room & Teacher conflict detection + Cycle Types) ----------

@app.get("/api/groups")
def list_groups(
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    query = db.query(Group)
    if user and user.role == "teacher":
        if not user.teacher_id:
            return []
        query = query.filter(Group.teacher_id == user.teacher_id)
    groups = query.order_by(Group.code).all()
    res = []
    for g in groups:
        price = g.price_override_dzd if g.price_override_dzd is not None else g.program.default_price_dzd
        active_enr = [e for e in g.enrollments if e.status == "active"]
        eff_sessions = g.sessions_per_cycle if g.sessions_per_cycle is not None else g.program.sessions_per_cycle
        eff_spw = g.sessions_per_week or _infer_sessions_per_week(g.schedule_days)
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
            "duration_type": g.duration_type,
            "cycle_count": g.cycle_count,
            "sessions_per_week": eff_spw,
            "sessions_per_cycle": eff_sessions,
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

    program = db.query(Program).filter(Program.id == payload.program_id).first()
    if not program:
        raise HTTPException(status_code=404, detail="Programme introuvable")
    if not db.query(Teacher).filter(Teacher.id == payload.teacher_id).first():
        raise HTTPException(status_code=404, detail="Enseignant introuvable")
    if not db.query(Room).filter(Room.id == payload.room_id).first():
        raise HTTPException(status_code=404, detail="Salle introuvable")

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

    data = payload.model_dump()
    if data.get("sessions_per_week") is None:
        data["sessions_per_week"] = _infer_sessions_per_week(payload.schedule_days)
    if data.get("sessions_per_cycle") is None:
        if data["duration_type"] == "sessions":
            data["sessions_per_cycle"] = data["cycle_count"]
        elif data["duration_type"] == "months":
            data["sessions_per_cycle"] = data["cycle_count"] * 4 * data["sessions_per_week"]
        else:
            data["sessions_per_cycle"] = program.sessions_per_cycle

    group = Group(**data)
    db.add(group)
    db.commit()
    db.refresh(group)
    return {
        "id": group.id,
        "code": group.code,
        "name": group.name,
        "duration_type": group.duration_type,
        "cycle_count": group.cycle_count,
        "sessions_per_week": group.sessions_per_week,
        "sessions_per_cycle": group.sessions_per_cycle,
    }


# ---------- Students & QR Badges ----------

def _calc_age(birth: Optional[date]) -> Optional[int]:
    if not birth:
        return None
    today = date.today()
    return today.year - birth.year - ((today.month, today.day) < (birth.month, birth.day))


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
            "academic_result": e.academic_result or "in_progress",
            "final_score": e.final_score or "",
            "evaluation_notes": e.evaluation_notes or "",
            "evaluated_at": e.evaluated_at.isoformat() if e.evaluated_at else None,
            "next_due_date": str(e.next_due_date) if e.next_due_date else None,
        })
    total_paid = sum(p.amount_dzd for p in s.payments)
    age = _calc_age(s.birth_date)
    is_minor = bool(s.is_minor_declared or (age is not None and age < 18))
    docs = [
        {
            "id": d.id,
            "doc_type": d.doc_type,
            "title": d.title or d.doc_type,
            "original_filename": d.original_filename,
            "content_type": d.content_type,
            "file_size": d.file_size,
            "uploaded_at": d.uploaded_at.isoformat() if d.uploaded_at else None,
            "url": f"/api/students/{s.id}/documents/{d.id}/file",
        }
        for d in sorted(s.documents, key=lambda x: x.uploaded_at or datetime.min, reverse=True)
    ]
    return {
        "id": s.id,
        "matricule": s.matricule,
        "full_name": s.full_name,
        "full_name_ar": s.full_name_ar,
        "gender": s.gender,
        "birth_date": str(s.birth_date) if s.birth_date else None,
        "age": age,
        "is_minor": is_minor,
        "is_minor_declared": bool(s.is_minor_declared),
        "phone": s.phone,
        "parent_name": s.parent_name,
        "parent_phone": s.parent_phone,
        "parent_relation": s.parent_relation or "Tuteur",
        "parent_email": s.parent_email or "",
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
        "documents": docs,
    }


def _next_student_matricule(db: Session) -> str:
    seq = (db.query(func.max(Student.id)).scalar() or 0) + 1
    yr = date.today().year
    while db.query(Student).filter(Student.matricule == f"DZ-{yr}-{seq:04d}").first():
        seq += 1
    return f"DZ-{yr}-{seq:04d}"


def _ensure_teacher_student_access(user: Optional[UserAccount], student: Student) -> None:
    if user and user.role == "teacher":
        if not user.teacher_id:
            raise HTTPException(status_code=403, detail="Accès limité aux élèves de vos classes")
        is_member = any(
            e.group.teacher_id == user.teacher_id
            for e in student.enrollments
            if e.status in ("active", "completed")
        )
        if not is_member:
            raise HTTPException(status_code=403, detail="Accès limité aux élèves de vos classes")


@app.get("/api/students")
def list_students(
    q: Optional[str] = Query(default=None),
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    query = db.query(Student)
    if user and user.role == "teacher":
        if not user.teacher_id:
            return []
        query = (
            query.join(Enrollment, Enrollment.student_id == Student.id)
            .join(Group, Enrollment.group_id == Group.id)
            .filter(Group.teacher_id == user.teacher_id, Enrollment.status.in_(["active", "completed"]))
            .distinct()
        )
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
    matricule = _next_student_matricule(db)
    student = Student(matricule=matricule, **payload.model_dump())
    db.add(student)
    db.commit()
    db.refresh(student)
    return _serialize_student(db, student)


@app.patch("/api/students/{student_id}")
def update_student(student_id: int, payload: StudentUpdate, db: Session = Depends(get_db)):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Élève introuvable")
    updates = payload.model_dump(exclude_unset=True)
    for k, v in updates.items():
        if v is None and k != "birth_date":
            continue
        setattr(student, k, v)
    age = _calc_age(student.birth_date)
    if student.is_minor_declared or (age is not None and age < 18):
        if not (student.parent_name or "").strip() or len("".join(c for c in (student.parent_phone or "") if c.isdigit())) < 9:
            db.rollback()
            raise HTTPException(status_code=422, detail="Nom et téléphone du parent/tuteur obligatoires pour un mineur (-18 ans)")
    db.commit()
    db.refresh(student)
    return _serialize_student(db, student)


@app.post("/api/students/{student_id}/documents")
async def upload_student_document(
    student_id: int,
    doc_type: str = Form("Carte d'identité"),
    title: str = Form(""),
    file: UploadFile = File(...),
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Élève introuvable")
    _ensure_teacher_student_access(user, student)
    content = await file.read()
    if len(content) == 0:
        raise HTTPException(status_code=400, detail="Fichier vide")
    if len(content) > 10 * 1024 * 1024:
        raise HTTPException(status_code=400, detail="Fichier trop volumineux (max 10 Mo)")
    ext = os.path.splitext(file.filename or "")[1].lower()
    if ext not in {".pdf", ".jpg", ".jpeg", ".png", ".webp", ".doc", ".docx"}:
        raise HTTPException(status_code=400, detail="Format non supporté (PDF, JPG, PNG, WEBP, DOC/DOCX)")

    student_dir = os.path.join(UPLOAD_DIR, str(student_id))
    os.makedirs(student_dir, exist_ok=True)
    stored_name = f"{uuid.uuid4().hex}{ext}"
    dest_path = os.path.join(student_dir, stored_name)
    with open(dest_path, "wb") as f:
        f.write(content)

    doc = StudentDocument(
        student_id=student.id,
        doc_type=doc_type.strip() or "Document",
        title=title.strip() or doc_type.strip() or (file.filename or "Document"),
        original_filename=file.filename or f"document{ext}",
        stored_filename=stored_name,
        content_type=file.content_type or "application/octet-stream",
        file_size=len(content),
    )
    db.add(doc)
    db.commit()
    db.refresh(doc)
    return {
        "id": doc.id,
        "doc_type": doc.doc_type,
        "title": doc.title,
        "original_filename": doc.original_filename,
        "content_type": doc.content_type,
        "file_size": doc.file_size,
        "uploaded_at": doc.uploaded_at.isoformat() if doc.uploaded_at else None,
        "url": f"/api/students/{student.id}/documents/{doc.id}/file",
    }


@app.get("/api/students/{student_id}/documents/{doc_id}/file")
def download_student_document(
    student_id: int,
    doc_id: int,
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Élève introuvable")
    _ensure_teacher_student_access(user, student)
    doc = (
        db.query(StudentDocument)
        .filter(StudentDocument.id == doc_id, StudentDocument.student_id == student_id)
        .first()
    )
    if not doc:
        raise HTTPException(status_code=404, detail="Document introuvable")
    path = os.path.join(UPLOAD_DIR, str(student_id), doc.stored_filename)
    if not os.path.exists(path):
        raise HTTPException(status_code=404, detail="Fichier introuvable sur le disque")
    return FileResponse(path, media_type=doc.content_type, filename=doc.original_filename)


@app.delete("/api/students/{student_id}/documents/{doc_id}")
def delete_student_document(
    student_id: int,
    doc_id: int,
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Élève introuvable")
    _ensure_teacher_student_access(user, student)
    doc = (
        db.query(StudentDocument)
        .filter(StudentDocument.id == doc_id, StudentDocument.student_id == student_id)
        .first()
    )
    if not doc:
        raise HTTPException(status_code=404, detail="Document introuvable")
    path = os.path.join(UPLOAD_DIR, str(student_id), doc.stored_filename)
    if os.path.exists(path):
        os.remove(path)
    db.delete(doc)
    db.commit()
    return {"ok": True}


@app.get("/api/students/{student_id}")
def get_student_profile(
    student_id: int,
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Élève introuvable")
    _ensure_teacher_student_access(user, student)
    base = _serialize_student(db, student)
    wa_phone = student.parent_phone or student.phone
    wa_num = format_dz_whatsapp(wa_phone)
    payments = [
        {
            "id": p.id,
            "receipt_number": p.receipt_number,
            "student_name": student.full_name,
            "student_name_ar": student.full_name_ar,
            "matricule": student.matricule,
            "parent_name": student.parent_name or student.full_name,
            "parent_phone": wa_phone,
            "whatsapp_number": wa_num,
            "group_code": p.enrollment.group.code if p.enrollment else "Frais divers",
            "payment_type": p.payment_type,
            "amount_dzd": p.amount_dzd,
            "remaining_dzd": compute_enrollment_balance(db, p.enrollment)["remaining_dzd"] if p.enrollment else 0,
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
            "student_id": student.id,
            "student_name": student.full_name,
            "student_name_ar": student.full_name_ar,
            "parent_name": student.parent_name or student.full_name,
            "parent_phone": wa_phone,
            "whatsapp_number": wa_num,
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
def get_group_students(
    group_id: int,
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    group = db.query(Group).filter(Group.id == group_id).first()
    if not group:
        raise HTTPException(status_code=404, detail="Groupe introuvable")
    if user and user.role == "teacher" and group.teacher_id != user.teacher_id:
        raise HTTPException(status_code=403, detail="Ce groupe ne vous est pas assigné")
    rows = []
    for e in group.enrollments:
        if e.status != "active":
            continue
        bal = compute_enrollment_balance(db, e)
        wa_phone = e.student.parent_phone or e.student.phone
        rows.append({
            "student_id": e.student_id,
            "enrollment_id": e.id,
            "matricule": e.student.matricule,
            "full_name": e.student.full_name,
            "full_name_ar": e.student.full_name_ar,
            "parent_name": e.student.parent_name or e.student.full_name,
            "parent_phone": wa_phone,
            "whatsapp_number": format_dz_whatsapp(wa_phone),
            "sessions_remaining": e.sessions_remaining,
            "remaining_dzd": bal["remaining_dzd"],
            "academic_result": e.academic_result or "in_progress",
            "final_score": e.final_score or "",
        })
    return rows


@app.get("/api/students/{student_id}/qr")
def get_student_qr(
    student_id: int,
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    student = db.query(Student).filter(Student.id == student_id).first()
    if not student:
        raise HTTPException(status_code=404, detail="Élève introuvable")
    _ensure_teacher_student_access(user, student)
    qr = qrcode.QRCode(box_size=8, border=2)
    qr.add_data(student.matricule)
    qr.make(fit=True)
    img = qr.make_image(fill_color="#0f766e", back_color="white")
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    buf.seek(0)
    return StreamingResponse(buf, media_type="image/png")


# ---------- Enrollments & Payments (Tranches + Receipts + Outcomes) ----------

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
    eff_sessions = group.sessions_per_cycle if group.sessions_per_cycle is not None else group.program.sessions_per_cycle
    sessions_rem = (
        payload.sessions_remaining
        if payload.sessions_remaining is not None
        else eff_sessions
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


@app.patch("/api/enrollments/{enrollment_id}/outcome")
def update_enrollment_outcome(
    enrollment_id: int,
    payload: EnrollmentOutcomeUpdate,
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    enr = db.query(Enrollment).filter(Enrollment.id == enrollment_id).first()
    if not enr:
        raise HTTPException(status_code=404, detail="Inscription introuvable")
    if user and user.role == "teacher" and enr.group.teacher_id != user.teacher_id:
        raise HTTPException(status_code=403, detail="Vous ne pouvez évaluer que les élèves de vos classes")
    enr.academic_result = payload.academic_result
    enr.final_score = payload.final_score.strip()
    enr.evaluation_notes = payload.evaluation_notes.strip()
    enr.evaluated_at = datetime.utcnow()
    if payload.academic_result == "graduated":
        enr.status = "completed"
    db.commit()
    db.refresh(enr)
    return {
        "id": enr.id,
        "student_id": enr.student_id,
        "group_code": enr.group.code,
        "academic_result": enr.academic_result,
        "final_score": enr.final_score,
        "evaluation_notes": enr.evaluation_notes,
        "evaluated_at": enr.evaluated_at.isoformat() if enr.evaluated_at else None,
    }


@app.get("/api/payments")
def list_payments(db: Session = Depends(get_db)):
    payments = db.query(Payment).order_by(Payment.paid_at.desc()).all()
    return [
        {
            "id": p.id,
            "receipt_number": p.receipt_number,
            "student_id": p.student_id,
            "student_name": p.student.full_name,
            "student_name_ar": p.student.full_name_ar,
            "matricule": p.student.matricule,
            "parent_name": p.student.parent_name or p.student.full_name,
            "parent_phone": p.student.parent_phone or p.student.phone,
            "whatsapp_number": format_dz_whatsapp(p.student.parent_phone or p.student.phone),
            "enrollment_id": p.enrollment_id,
            "group_code": p.enrollment.group.code if p.enrollment else "Frais divers",
            "payment_type": p.payment_type,
            "amount_dzd": p.amount_dzd,
            "remaining_dzd": compute_enrollment_balance(db, p.enrollment)["remaining_dzd"] if p.enrollment else 0,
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
        if enr.student_id != student.id:
            raise HTTPException(status_code=400, detail="Cette inscription n'appartient pas à cet élève")

    seq = (db.query(func.max(Payment.id)).scalar() or 0) + 1
    yr = date.today().year
    while db.query(Payment).filter(Payment.receipt_number == f"REC-{yr}-{seq:05d}").first():
        seq += 1
    receipt_number = f"REC-{yr}-{seq:05d}"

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
    group_code = "Frais divers"
    if payment.enrollment:
        bal = compute_enrollment_balance(db, payment.enrollment)
        remaining_dzd = bal["remaining_dzd"]
        group_name = f"{payment.enrollment.group.code} — {payment.enrollment.group.name}"
        group_code = payment.enrollment.group.code

    wa_phone = student.parent_phone or student.phone
    return {
        "id": payment.id,
        "receipt_number": payment.receipt_number,
        "student_name": student.full_name,
        "student_name_ar": student.full_name_ar,
        "matricule": student.matricule,
        "parent_name": student.parent_name or student.full_name,
        "parent_phone": wa_phone,
        "whatsapp_number": format_dz_whatsapp(wa_phone),
        "group_code": group_code,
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
    if not q:
        raise HTTPException(status_code=422, detail="Veuillez saisir un matricule ou nom")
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

    if payload.group_id is not None:
        target_enr = next((e for e in active_enrollments if e.group_id == payload.group_id), None)
        if not target_enr:
            raise HTTPException(status_code=400, detail="Cet élève n'est pas inscrit dans le groupe sélectionné")
    else:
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
    already_checked = existing_att is not None and existing_att.status in ("present", "late")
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
    elif existing_att.status not in ("present", "late"):
        existing_att.status = "present"
        existing_att.checked_in_via = payload.checked_in_via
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
def recent_attendance(
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    q = db.query(Attendance).join(ClassSession, Attendance.session_id == ClassSession.id)
    if user and user.role == "teacher":
        if not user.teacher_id:
            return []
        q = q.filter(ClassSession.teacher_id == user.teacher_id)
    rows = q.order_by(Attendance.checked_at.desc()).limit(15).all()
    return [
        {
            "id": a.id,
            "student_id": a.student_id,
            "student_name": a.student.full_name,
            "student_name_ar": a.student.full_name_ar,
            "matricule": a.student.matricule,
            "parent_name": a.student.parent_name or a.student.full_name,
            "parent_phone": a.student.parent_phone or a.student.phone,
            "whatsapp_number": format_dz_whatsapp(a.student.parent_phone or a.student.phone),
            "group_id": a.session.group_id,
            "group_code": a.session.group.code,
            "session_date": str(a.session.session_date),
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
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    q = db.query(Attendance).join(ClassSession, Attendance.session_id == ClassSession.id)
    if user and user.role == "teacher":
        if not user.teacher_id:
            return {"stats": {"present": 0, "absent": 0, "late": 0, "excused": 0, "total": 0, "rate_pct": 100}, "records": []}
        q = q.filter(ClassSession.teacher_id == user.teacher_id)
    rows = q.order_by(Attendance.checked_at.desc()).all()
    filtered = []
    counts = {"present": 0, "absent": 0, "late": 0, "excused": 0}
    for a in rows:
        counts[a.status] = counts.get(a.status, 0) + 1
        if group_id and a.session.group_id != group_id:
            continue
        if status and a.status != status:
            continue
        wa_phone = a.student.parent_phone or a.student.phone
        filtered.append({
            "id": a.id,
            "student_id": a.student_id,
            "student_name": a.student.full_name,
            "student_name_ar": a.student.full_name_ar,
            "matricule": a.student.matricule,
            "parent_name": a.student.parent_name or a.student.full_name,
            "parent_phone": wa_phone,
            "whatsapp_number": format_dz_whatsapp(wa_phone),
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
def mark_attendance(
    payload: AttendanceMarkRequest,
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    student = db.query(Student).filter(Student.id == payload.student_id).first()
    group = db.query(Group).filter(Group.id == payload.group_id).first()
    if not student or not group:
        raise HTTPException(status_code=404, detail="Élève ou groupe introuvable")
    if user and user.role == "teacher" and group.teacher_id != user.teacher_id:
        raise HTTPException(status_code=403, detail="Vous ne pouvez marquer la présence que pour vos propres classes")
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
    enr = (
        db.query(Enrollment)
        .filter(
            Enrollment.student_id == student.id,
            Enrollment.group_id == group.id,
            Enrollment.status == "active",
        )
        .first()
    )
    if existing:
        prev_attended = existing.status in ("present", "late")
        now_attended = payload.status in ("present", "late")
        existing.status = payload.status
        existing.checked_in_via = "manual"
        if enr:
            if not prev_attended and now_attended and enr.sessions_remaining > 0:
                enr.sessions_remaining -= 1
            elif prev_attended and not now_attended:
                enr.sessions_remaining += 1
    else:
        db.add(
            Attendance(
                session_id=session.id,
                student_id=student.id,
                status=payload.status,
                checked_in_via="manual",
            )
        )
        if payload.status in ("present", "late") and enr and enr.sessions_remaining > 0:
            enr.sessions_remaining -= 1
    db.commit()
    wa_phone = student.parent_phone or student.phone
    return {
        "ok": True,
        "student_id": student.id,
        "student_name": student.full_name,
        "student_name_ar": student.full_name_ar,
        "parent_name": student.parent_name or student.full_name,
        "parent_phone": wa_phone,
        "whatsapp_number": format_dz_whatsapp(wa_phone),
        "group_id": group.id,
        "group_code": group.code,
        "group_name": group.name,
        "session_date": str(target_date),
        "status": payload.status,
    }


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
    if lead.status == "converted":
        raise HTTPException(status_code=400, detail="Ce prospect a déjà été converti en élève")
    matricule = _next_student_matricule(db)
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


# ---------- Auth, User Accounts & Teacher Portal ----------

@app.post("/api/auth/login")
def login(payload: LoginRequest, db: Session = Depends(get_db)):
    user = (
        db.query(UserAccount)
        .filter(UserAccount.username == payload.username.strip().lower(), UserAccount.active.is_(True))
        .first()
    )
    if not user or not verify_password(payload.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Identifiant ou mot de passe incorrect")
    token = create_access_token(user)
    return {
        "token": token,
        "user": {
            "id": user.id,
            "username": user.username,
            "role": user.role,
            "display_name": user.display_name,
            "teacher_id": user.teacher_id,
        },
    }


@app.get("/api/auth/me")
def auth_me(user: Optional[UserAccount] = Depends(get_optional_user)):
    if not user:
        return None
    return {
        "id": user.id,
        "username": user.username,
        "role": user.role,
        "display_name": user.display_name,
        "teacher_id": user.teacher_id,
    }


@app.post("/api/auth/change-credentials")
def change_own_credentials(
    payload: ChangeCredentialsRequest,
    user: UserAccount = Depends(require_user),
    db: Session = Depends(get_db),
):
    if not verify_password(payload.current_password, user.password_hash):
        raise HTTPException(status_code=400, detail="Mot de passe actuel incorrect")
    if payload.new_username is not None and payload.new_username.strip():
        new_uname = payload.new_username.strip().lower()
        conflict = (
            db.query(UserAccount)
            .filter(UserAccount.username == new_uname, UserAccount.id != user.id)
            .first()
        )
        if conflict:
            raise HTTPException(status_code=400, detail="Ce nom d'utilisateur est déjà utilisé")
        user.username = new_uname
    if payload.new_password is not None and payload.new_password.strip():
        user.password_hash = hash_password(payload.new_password.strip())
    db.commit()
    db.refresh(user)
    token = create_access_token(user)
    return {
        "token": token,
        "user": {
            "id": user.id,
            "username": user.username,
            "role": user.role,
            "display_name": user.display_name,
            "teacher_id": user.teacher_id,
        },
    }


@app.get("/api/users")
def list_users(db: Session = Depends(get_db)):
    users = db.query(UserAccount).order_by(UserAccount.id).all()
    return [
        {
            "id": u.id,
            "username": u.username,
            "role": u.role,
            "display_name": u.display_name,
            "teacher_id": u.teacher_id,
            "teacher_name": u.teacher.full_name if u.teacher else None,
            "active": u.active,
        }
        for u in users
    ]


@app.post("/api/users")
def create_user_account(payload: UserAccountCreate, db: Session = Depends(get_db)):
    uname = payload.username.strip().lower()
    if db.query(UserAccount).filter(UserAccount.username == uname).first():
        raise HTTPException(status_code=400, detail="Ce nom d'utilisateur existe déjà")
    if payload.role == "teacher" and not payload.teacher_id:
        raise HTTPException(status_code=400, detail="Veuillez sélectionner un enseignant pour ce compte")
    if payload.teacher_id is not None and not db.query(Teacher).filter(Teacher.id == payload.teacher_id).first():
        raise HTTPException(status_code=404, detail="Enseignant introuvable")
    acc = UserAccount(
        username=uname,
        password_hash=hash_password(payload.password),
        role=payload.role,
        display_name=payload.display_name.strip(),
        teacher_id=payload.teacher_id,
    )
    db.add(acc)
    db.commit()
    db.refresh(acc)
    return {
        "id": acc.id,
        "username": acc.username,
        "role": acc.role,
        "display_name": acc.display_name,
        "teacher_id": acc.teacher_id,
    }


def _resolve_teacher_for_portal(
    teacher_id: Optional[int],
    user: Optional[UserAccount],
    db: Session,
) -> Teacher:
    if user and user.role == "teacher":
        if not user.teacher_id:
            raise HTTPException(status_code=403, detail="Aucun profil enseignant lié à ce compte")
        target_id = user.teacher_id
    else:
        target_id = teacher_id
    if not target_id:
        first_t = db.query(Teacher).order_by(Teacher.id).first()
        if not first_t:
            raise HTTPException(status_code=404, detail="Aucun enseignant enregistré")
        return first_t
    teacher = db.query(Teacher).filter(Teacher.id == target_id).first()
    if not teacher:
        raise HTTPException(status_code=404, detail="Enseignant introuvable")
    return teacher


@app.get("/api/teacher-portal/workspace")
def teacher_portal_workspace(
    teacher_id: Optional[int] = Query(default=None),
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    teacher = _resolve_teacher_for_portal(teacher_id, user, db)
    summary = compute_teacher_summary(db, teacher)
    today = date.today()

    groups_data = []
    for g in teacher.groups:
        today_sess = (
            db.query(ClassSession)
            .filter(ClassSession.group_id == g.id, ClassSession.session_date == today)
            .first()
        )
        today_att_map = {a.student_id: a.status for a in today_sess.attendances} if today_sess else {}

        students_list = []
        for e in g.enrollments:
            if e.status not in ("active", "completed"):
                continue
            s = e.student
            age = _calc_age(s.birth_date)
            is_minor = bool(s.is_minor_declared or (age is not None and age < 18))
            students_list.append({
                "student_id": s.id,
                "enrollment_id": e.id,
                "matricule": s.matricule,
                "full_name": s.full_name,
                "full_name_ar": s.full_name_ar,
                "academic_level": s.academic_level,
                "placement_level": s.placement_level,
                "is_minor": is_minor,
                "parent_name": s.parent_name,
                "parent_phone": s.parent_phone or s.phone,
                "sessions_remaining": e.sessions_remaining,
                "status": e.status,
                "academic_result": e.academic_result or "in_progress",
                "final_score": e.final_score or "",
                "evaluation_notes": e.evaluation_notes or "",
                "today_status": today_att_map.get(s.id),
            })
        groups_data.append({
            "id": g.id,
            "code": g.code,
            "name": g.name,
            "category": g.program.category,
            "program_name": g.program.name_fr,
            "level_label": g.program.level_label,
            "room_name": g.room.name,
            "schedule_days": g.schedule_days,
            "start_time": g.start_time,
            "end_time": g.end_time,
            "duration_type": g.duration_type,
            "cycle_count": g.cycle_count,
            "sessions_per_week": g.sessions_per_week or _infer_sessions_per_week(g.schedule_days),
            "sessions_per_cycle": g.sessions_per_cycle if g.sessions_per_cycle is not None else g.program.sessions_per_cycle,
            "max_students": g.max_students,
            "students": students_list,
        })

    reports = (
        db.query(SessionReport)
        .filter(SessionReport.teacher_id == teacher.id)
        .order_by(SessionReport.report_date.desc(), SessionReport.id.desc())
        .all()
    )
    reports_data = [
        {
            "id": r.id,
            "group_id": r.group_id,
            "group_code": r.group.code,
            "group_name": r.group.name,
            "report_date": str(r.report_date),
            "topic": r.topic,
            "homework": r.homework,
            "observations": r.observations,
            "present_count": r.present_count,
            "absent_count": r.absent_count,
            "late_count": r.late_count,
            "status": r.status,
            "admin_note": r.admin_note,
        }
        for r in reports
    ]
    return {"teacher": summary, "groups": groups_data, "reports": reports_data}


@app.post("/api/teacher-portal/submit-session")
def submit_teacher_session_attendance_and_report(
    payload: TeacherBatchAttendanceSubmit,
    teacher_id: Optional[int] = Query(default=None),
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    group = db.query(Group).filter(Group.id == payload.group_id).first()
    if not group:
        raise HTTPException(status_code=404, detail="Groupe introuvable")
    teacher = _resolve_teacher_for_portal(teacher_id or group.teacher_id, user, db)
    if group.teacher_id != teacher.id:
        raise HTTPException(status_code=403, detail="Ce groupe n'est pas assigné à cet enseignant")

    rep_date = payload.report_date or date.today()
    session = (
        db.query(ClassSession)
        .filter(ClassSession.group_id == group.id, ClassSession.session_date == rep_date)
        .first()
    )
    if not session:
        session = ClassSession(
            group_id=group.id,
            teacher_id=teacher.id,
            session_date=rep_date,
            duration_hours=2.0,
            topic=payload.topic.strip(),
            teacher_present=True,
        )
        db.add(session)
        db.flush()
    else:
        session.topic = payload.topic.strip()

    enrolled_ids = {
        e.student_id: e
        for e in group.enrollments
        if e.status in ("active", "completed")
    }
    for entry in payload.entries:
        if entry.student_id not in enrolled_ids:
            continue
        enr = enrolled_ids[entry.student_id]
        existing = (
            db.query(Attendance)
            .filter(Attendance.session_id == session.id, Attendance.student_id == entry.student_id)
            .first()
        )
        if existing:
            prev_attended = existing.status in ("present", "late")
            now_attended = entry.status in ("present", "late")
            existing.status = entry.status
            existing.checked_in_via = "manual"
            if not prev_attended and now_attended and enr.sessions_remaining > 0:
                enr.sessions_remaining -= 1
            elif prev_attended and not now_attended:
                enr.sessions_remaining += 1
        else:
            db.add(
                Attendance(
                    session_id=session.id,
                    student_id=entry.student_id,
                    status=entry.status,
                    checked_in_via="manual",
                )
            )
            if entry.status in ("present", "late") and enr.sessions_remaining > 0:
                enr.sessions_remaining -= 1

    db.flush()
    db.refresh(session)
    present_c = sum(1 for a in session.attendances if a.status == "present")
    absent_c = sum(1 for a in session.attendances if a.status == "absent")
    late_c = sum(1 for a in session.attendances if a.status == "late")

    rep = SessionReport(
        group_id=group.id,
        teacher_id=teacher.id,
        report_date=rep_date,
        topic=payload.topic.strip(),
        homework=payload.homework.strip(),
        observations=payload.observations.strip(),
        present_count=present_c,
        absent_count=absent_c,
        late_count=late_c,
        status="submitted",
    )
    db.add(rep)
    db.commit()
    db.refresh(rep)
    return {
        "id": rep.id,
        "group_id": group.id,
        "group_code": group.code,
        "report_date": str(rep.report_date),
        "topic": rep.topic,
        "present_count": rep.present_count,
        "absent_count": rep.absent_count,
        "late_count": rep.late_count,
        "status": rep.status,
    }


@app.post("/api/teacher-portal/reports")
def submit_session_report(
    payload: SessionReportCreate,
    teacher_id: Optional[int] = Query(default=None),
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    group = db.query(Group).filter(Group.id == payload.group_id).first()
    if not group:
        raise HTTPException(status_code=404, detail="Groupe introuvable")
    teacher = _resolve_teacher_for_portal(teacher_id or group.teacher_id, user, db)
    if group.teacher_id != teacher.id:
        raise HTTPException(status_code=403, detail="Ce groupe n'est pas assigné à cet enseignant")

    rep_date = payload.report_date or date.today()
    session = (
        db.query(ClassSession)
        .filter(ClassSession.group_id == group.id, ClassSession.session_date == rep_date)
        .first()
    )
    if not session:
        session = ClassSession(
            group_id=group.id,
            teacher_id=teacher.id,
            session_date=rep_date,
            duration_hours=2.0,
            topic=payload.topic,
            teacher_present=True,
        )
        db.add(session)
        db.flush()

    present_c = sum(1 for a in session.attendances if a.status == "present")
    absent_c = sum(1 for a in session.attendances if a.status == "absent")
    late_c = sum(1 for a in session.attendances if a.status == "late")

    rep = SessionReport(
        group_id=group.id,
        teacher_id=teacher.id,
        report_date=rep_date,
        topic=payload.topic.strip(),
        homework=payload.homework.strip(),
        observations=payload.observations.strip(),
        present_count=present_c,
        absent_count=absent_c,
        late_count=late_c,
        status="submitted",
    )
    db.add(rep)
    db.commit()
    db.refresh(rep)
    return {
        "id": rep.id,
        "group_code": group.code,
        "report_date": str(rep.report_date),
        "topic": rep.topic,
        "present_count": rep.present_count,
        "absent_count": rep.absent_count,
        "late_count": rep.late_count,
        "status": rep.status,
    }


@app.get("/api/reports")
def list_all_session_reports(
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    query = db.query(SessionReport)
    if user and user.role == "teacher":
        if not user.teacher_id:
            return []
        query = query.filter(SessionReport.teacher_id == user.teacher_id)
    reports = query.order_by(SessionReport.report_date.desc(), SessionReport.id.desc()).all()
    out = []
    for r in reports:
        sess = (
            db.query(ClassSession)
            .filter(ClassSession.group_id == r.group_id, ClassSession.session_date == r.report_date)
            .first()
        )
        absent_students = []
        if sess:
            for a in sess.attendances:
                if a.status == "absent":
                    st = a.student
                    wa_phone = st.parent_phone or st.phone
                    absent_students.append({
                        "student_id": st.id,
                        "student_name": st.full_name,
                        "student_name_ar": st.full_name_ar,
                        "matricule": st.matricule,
                        "parent_name": st.parent_name or st.full_name,
                        "parent_phone": wa_phone,
                        "whatsapp_number": format_dz_whatsapp(wa_phone),
                    })
        out.append({
            "id": r.id,
            "group_id": r.group_id,
            "group_code": r.group.code,
            "group_name": r.group.name,
            "teacher_id": r.teacher_id,
            "teacher_name": r.teacher.full_name,
            "report_date": str(r.report_date),
            "topic": r.topic,
            "homework": r.homework,
            "observations": r.observations,
            "present_count": r.present_count,
            "absent_count": r.absent_count,
            "late_count": r.late_count,
            "absent_students": absent_students,
            "status": r.status,
            "admin_note": r.admin_note,
        })
    return out


@app.patch("/api/reports/{report_id}/review")
def review_session_report(
    report_id: int,
    payload: SessionReportReview,
    user: Optional[UserAccount] = Depends(get_optional_user),
    db: Session = Depends(get_db),
):
    if user and user.role == "teacher":
        raise HTTPException(status_code=403, detail="Seule l'administration peut valider un rapport")
    rep = db.query(SessionReport).filter(SessionReport.id == report_id).first()
    if not rep:
        raise HTTPException(status_code=404, detail="Rapport introuvable")
    rep.status = payload.status
    rep.admin_note = payload.admin_note.strip()
    db.commit()
    return {"id": rep.id, "status": rep.status, "admin_note": rep.admin_note}


# ---------- Static Frontend ----------

STATIC_DIR = os.path.join(os.path.dirname(__file__), "static")
app.mount("/static", StaticFiles(directory=STATIC_DIR), name="static")


@app.get("/")
def serve_index():
    return FileResponse(os.path.join(STATIC_DIR, "index.html"))
