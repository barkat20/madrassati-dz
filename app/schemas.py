from datetime import date, datetime
from typing import Optional
from pydantic import BaseModel, Field


class SchoolSettingsUpdate(BaseModel):
    name_fr: str
    name_ar: str
    wilaya: str
    commune: str
    address: str
    phone: str
    email: str
    rc_number: str
    nif_number: str
    agrement_number: str
    default_registration_fee_dzd: int = Field(ge=0)


class RoomCreate(BaseModel):
    name: str = Field(min_length=1, max_length=100)
    capacity: int = Field(ge=1, le=500, default=20)
    equipment: str = "Tableau blanc, Climatisation"


class ProgramCreate(BaseModel):
    category: str = Field(pattern="^(langues|soutien|formation)$")
    name_fr: str = Field(min_length=2, max_length=160)
    name_ar: str = ""
    level_label: str = Field(min_length=1, max_length=80)
    billing_mode: str = Field(default="monthly", pattern="^(monthly|package_sessions|module_level)$")
    default_price_dzd: int = Field(ge=0)
    sessions_per_cycle: int = Field(ge=1, le=200, default=4)


class TeacherCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=140)
    full_name_ar: str = ""
    phone: str = Field(min_length=8, max_length=30)
    specialty: str = Field(min_length=2, max_length=120)
    payout_model: str = Field(default="percentage", pattern="^(percentage|per_session|hourly|fixed_monthly)$")
    payout_rate: float = Field(ge=0)


class GroupCreate(BaseModel):
    code: str = Field(min_length=2, max_length=40)
    name: str = Field(min_length=2, max_length=140)
    program_id: int
    teacher_id: int
    room_id: int
    schedule_days: str = Field(min_length=2, max_length=80)
    start_time: str = Field(pattern=r"^\d{2}:\d{2}$")
    end_time: str = Field(pattern=r"^\d{2}:\d{2}$")
    max_students: int = Field(ge=1, le=200, default=18)
    price_override_dzd: Optional[int] = Field(default=None, ge=0)


class StudentCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=140)
    full_name_ar: str = ""
    gender: str = Field(default="M", pattern="^(M|F)$")
    birth_date: Optional[date] = None
    phone: str = ""
    parent_name: str = ""
    parent_phone: str = ""
    wilaya: str = "16 - Alger"
    commune: str = ""
    school_track: str = Field(default="langues", pattern="^(langues|soutien|both)$")
    academic_level: str = "Adulte"
    placement_level: str = "A évaluer"
    registration_fee_paid: bool = False
    notes: str = ""


class EnrollmentCreate(BaseModel):
    student_id: int
    group_id: int
    discount_dzd: int = Field(default=0, ge=0)
    discount_reason: str = ""
    sessions_remaining: Optional[int] = Field(default=None, ge=0)
    next_due_date: Optional[date] = None


class PaymentCreate(BaseModel):
    student_id: int
    enrollment_id: Optional[int] = None
    payment_type: str = Field(default="tuition", pattern="^(tuition|registration|book)$")
    amount_dzd: int = Field(gt=0)
    method: str = Field(default="cash", pattern="^(cash|baridimob|cib|ccp)$")
    reference: str = ""
    period_label: str = "Mensualité"
    received_by: str = "Réception"


class CheckInRequest(BaseModel):
    matricule_or_query: str = Field(min_length=1)
    group_id: Optional[int] = None
    session_topic: str = ""
    checked_in_via: str = Field(default="qr", pattern="^(qr|manual)$")


class AttendanceMarkRequest(BaseModel):
    student_id: int
    group_id: int
    status: str = Field(default="present", pattern="^(present|absent|late|excused)$")
    session_date: Optional[date] = None
    session_topic: str = ""


class TeacherPayoutCreate(BaseModel):
    teacher_id: int
    period_label: str
    paid_amount_dzd: int = Field(gt=0)
    method: str = Field(default="cash", pattern="^(cash|baridimob|cib|ccp)$")
    notes: str = ""


class LeadCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=140)
    phone: str = Field(min_length=8, max_length=30)
    source: str = "Facebook"
    interested_in: str = Field(min_length=2, max_length=140)
    category: str = Field(default="langues", pattern="^(langues|soutien|formation)$")
    notes: str = ""


class LeadUpdate(BaseModel):
    status: str = Field(pattern="^(new|test_scheduled|trial_done|converted|lost)$")
    test_score: str = ""
    recommended_level: str = ""
    notes: str = ""


class ExpenseCreate(BaseModel):
    title: str = Field(min_length=2, max_length=160)
    category: str = Field(default="fournitures", pattern="^(loyer|factures|fournitures|marketing|autre)$")
    amount_dzd: int = Field(gt=0)
    expense_date: Optional[date] = None
    notes: str = ""
