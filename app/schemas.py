from datetime import date, datetime
from typing import List, Optional
from pydantic import BaseModel, Field, field_validator, model_validator


def _calc_age(birth: Optional[date]) -> Optional[int]:
    if not birth:
        return None
    today = date.today()
    return today.year - birth.year - ((today.month, today.day) < (birth.month, birth.day))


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
    logo_data: Optional[str] = None
    whatsapp_payment_mode: Optional[str] = Field(default=None, pattern="^(manual|auto)$")
    whatsapp_absence_mode: Optional[str] = Field(default=None, pattern="^(manual|auto)$")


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
    compensation_type: str = Field(default="contract", pattern="^(contract|salary)$")
    contract_type: str = "Vacataire / Contrat"
    contract_ref: str = ""
    contract_start: Optional[date] = None
    contract_end: Optional[date] = None
    contract_terms: str = ""
    payout_model: str = Field(default="percentage", pattern="^(percentage|per_session|hourly|fixed_monthly)$")
    payout_rate: float = Field(ge=0)
    base_salary_dzd: int = Field(default=0, ge=0)
    iep_dzd: int = Field(default=0, ge=0)
    performance_bonus_dzd: int = Field(default=0, ge=0)
    panier_dzd: int = Field(default=0, ge=0)
    transport_dzd: int = Field(default=0, ge=0)
    extra_fixed_dzd: int = Field(default=0, ge=0)
    extra_percentage_rate: float = Field(default=0.0, ge=0, le=100)
    cnas_enabled: bool = True
    cnas_number: str = ""
    family_situation: str = "Célibataire"
    username: Optional[str] = Field(default=None, max_length=80)
    password: Optional[str] = Field(default=None, max_length=120)

    @field_validator("contract_start", "contract_end", mode="before")
    @classmethod
    def empty_contract_dates_to_none(cls, v):
        return None if v == "" else v


class TeacherContractUpdate(BaseModel):
    compensation_type: str = Field(pattern="^(contract|salary)$")
    contract_type: str = ""
    contract_ref: str = ""
    contract_start: Optional[date] = None
    contract_end: Optional[date] = None
    contract_terms: str = ""
    payout_model: Optional[str] = Field(default=None, pattern="^(percentage|per_session|hourly|fixed_monthly)$")
    payout_rate: float = Field(ge=0)
    base_salary_dzd: int = Field(default=0, ge=0)
    iep_dzd: int = Field(default=0, ge=0)
    performance_bonus_dzd: int = Field(default=0, ge=0)
    panier_dzd: int = Field(default=0, ge=0)
    transport_dzd: int = Field(default=0, ge=0)
    extra_fixed_dzd: int = Field(default=0, ge=0)
    extra_percentage_rate: float = Field(default=0.0, ge=0, le=100)
    cnas_enabled: bool = True
    cnas_number: str = ""
    family_situation: str = "Célibataire"

    @field_validator("contract_start", "contract_end", mode="before")
    @classmethod
    def empty_contract_dates_to_none(cls, v):
        return None if v == "" else v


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
    duration_type: str = Field(default="sessions", pattern="^(sessions|months|level)$")
    cycle_count: int = Field(default=4, ge=1, le=200)
    sessions_per_week: Optional[int] = Field(default=None, ge=1, le=21)
    sessions_per_cycle: Optional[int] = Field(default=None, ge=1, le=500)


class StudentCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=140)
    full_name_ar: str = ""
    gender: str = Field(default="M", pattern="^(M|F)$")
    birth_date: Optional[date] = None
    is_minor_declared: bool = False
    phone: str = ""
    parent_name: str = ""
    parent_phone: str = ""
    parent_relation: str = "Tuteur"
    parent_email: str = ""
    wilaya: str = "16 - Alger"
    commune: str = ""
    school_track: str = Field(default="langues", pattern="^(langues|soutien|both)$")
    academic_level: str = "Adulte"
    placement_level: str = "A évaluer"
    registration_fee_paid: bool = False
    notes: str = ""

    @field_validator("birth_date", mode="before")
    @classmethod
    def empty_birth_date_to_none(cls, v):
        return None if v == "" else v

    @field_validator("full_name")
    @classmethod
    def full_name_non_blank(cls, v: str) -> str:
        cleaned = v.strip()
        if len(cleaned) < 2:
            raise ValueError("Le nom complet doit contenir au moins 2 caractères")
        return cleaned

    @model_validator(mode="after")
    def check_parent_if_minor(self):
        age = _calc_age(self.birth_date)
        is_minor = self.is_minor_declared or (age is not None and age < 18)
        if is_minor:
            if not self.parent_name.strip():
                raise ValueError("Le nom du parent/tuteur est obligatoire pour un élève de moins de 18 ans")
            if not self.parent_phone.strip() or len("".join(c for c in self.parent_phone if c.isdigit())) < 9:
                raise ValueError("Un numéro de téléphone parent valide est obligatoire pour un élève de moins de 18 ans")
        return self


class StudentUpdate(BaseModel):
    full_name: Optional[str] = Field(default=None, min_length=2, max_length=140)
    full_name_ar: Optional[str] = None
    birth_date: Optional[date] = None
    is_minor_declared: Optional[bool] = None
    phone: Optional[str] = None
    parent_name: Optional[str] = None
    parent_phone: Optional[str] = None
    parent_relation: Optional[str] = None
    parent_email: Optional[str] = None
    wilaya: Optional[str] = None
    commune: Optional[str] = None
    school_track: Optional[str] = Field(default=None, pattern="^(langues|soutien|both)$")
    academic_level: Optional[str] = None
    placement_level: Optional[str] = None
    notes: Optional[str] = None

    @field_validator("birth_date", mode="before")
    @classmethod
    def empty_birth_date_to_none(cls, v):
        return None if v == "" else v

    @field_validator("full_name")
    @classmethod
    def full_name_non_blank(cls, v: Optional[str]) -> Optional[str]:
        if v is None:
            return None
        cleaned = v.strip()
        if len(cleaned) < 2:
            raise ValueError("Le nom complet doit contenir au moins 2 caractères")
        return cleaned


class EnrollmentCreate(BaseModel):
    student_id: int
    group_id: int
    discount_dzd: int = Field(default=0, ge=0)
    discount_reason: str = ""
    sessions_remaining: Optional[int] = Field(default=None, ge=0)
    next_due_date: Optional[date] = None


class EnrollmentOutcomeUpdate(BaseModel):
    academic_result: str = Field(pattern="^(in_progress|graduated|failed)$")
    final_score: str = ""
    evaluation_notes: str = ""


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


class SessionReportCreate(BaseModel):
    group_id: int
    report_date: Optional[date] = None
    topic: str = Field(min_length=2, max_length=200)
    homework: str = ""
    observations: str = ""


class TeacherAttendanceEntry(BaseModel):
    student_id: int
    status: str = Field(default="present", pattern="^(present|absent|late|excused)$")


class TeacherBatchAttendanceSubmit(BaseModel):
    group_id: int
    report_date: Optional[date] = None
    topic: str = Field(min_length=2, max_length=200)
    homework: str = ""
    observations: str = ""
    entries: List[TeacherAttendanceEntry] = Field(default_factory=list)


class SessionReportReview(BaseModel):
    status: str = Field(pattern="^(submitted|reviewed)$")
    admin_note: str = ""


class LoginRequest(BaseModel):
    username: str = Field(min_length=2, max_length=80)
    password: str = Field(min_length=3, max_length=120)


class ChangeCredentialsRequest(BaseModel):
    current_password: str = Field(min_length=1, max_length=120)
    new_username: Optional[str] = Field(default=None, min_length=3, max_length=80)
    new_password: Optional[str] = Field(default=None, min_length=4, max_length=120)


class UserAccountCreate(BaseModel):
    username: str = Field(min_length=3, max_length=80)
    password: str = Field(min_length=4, max_length=120)
    role: str = Field(default="teacher", pattern="^(admin|reception|accounting|teacher)$")
    display_name: str = Field(min_length=2, max_length=140)
    teacher_id: Optional[int] = None


class TeacherPayoutCreate(BaseModel):
    teacher_id: int
    period_label: str
    paid_amount_dzd: int = Field(gt=0)
    payout_category: Optional[str] = Field(default=None, pattern="^(contract|salary)$")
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
