from datetime import datetime, date
from sqlalchemy import (
    Boolean,
    Column,
    Date,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
)
from sqlalchemy.orm import relationship
from .database import Base


class SchoolSettings(Base):
    __tablename__ = "school_settings"

    id = Column(Integer, primary_key=True, index=True)
    name_fr = Column(String(160), nullable=False, default="Institut El-Amel Langues & Soutien")
    name_ar = Column(String(160), nullable=False, default="معهد الأمل للغات والدعم المدرسي")
    wilaya = Column(String(80), nullable=False, default="16 - Alger")
    commune = Column(String(80), nullable=False, default="Hydra")
    address = Column(String(255), nullable=False, default="18 Rue Didouche Mourad, Alger")
    phone = Column(String(40), nullable=False, default="0550 12 34 56")
    email = Column(String(120), nullable=False, default="contact@elamel-dz.com")
    rc_number = Column(String(80), nullable=False, default="16/00-1045892B24")
    nif_number = Column(String(80), nullable=False, default="002416104589215")
    agrement_number = Column(String(80), nullable=False, default="AGR-MEN-16-2024-088")
    default_registration_fee_dzd = Column(Integer, nullable=False, default=1500)
    currency = Column(String(10), nullable=False, default="DZD")
    logo_data = Column(Text, nullable=False, default="")
    whatsapp_payment_mode = Column(String(16), nullable=False, default="manual")  # 'manual' | 'auto'
    whatsapp_absence_mode = Column(String(16), nullable=False, default="manual")  # 'manual' | 'auto'


class Room(Base):
    __tablename__ = "rooms"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String(100), nullable=False, unique=True)
    capacity = Column(Integer, nullable=False, default=20)
    equipment = Column(String(200), nullable=False, default="Tableau blanc, Climatisation")

    groups = relationship("Group", back_populates="room")


class Program(Base):
    __tablename__ = "programs"

    id = Column(Integer, primary_key=True, index=True)
    category = Column(String(30), nullable=False)  # 'langues', 'soutien', 'formation'
    name_fr = Column(String(160), nullable=False)
    name_ar = Column(String(160), nullable=False, default="")
    level_label = Column(String(80), nullable=False)  # e.g. 'CEFR B1', '3AS BAC Scientifique', '4AM BEM'
    billing_mode = Column(String(30), nullable=False, default="monthly")  # 'monthly', 'package_sessions', 'module_level'
    default_price_dzd = Column(Integer, nullable=False, default=3500)
    sessions_per_cycle = Column(Integer, nullable=False, default=4)

    groups = relationship("Group", back_populates="program")


class Teacher(Base):
    __tablename__ = "teachers"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(140), nullable=False)
    full_name_ar = Column(String(140), nullable=False, default="")
    phone = Column(String(30), nullable=False)
    specialty = Column(String(120), nullable=False)
    compensation_type = Column(String(20), nullable=False, default="contract")  # 'contract', 'salary'
    contract_type = Column(String(50), nullable=False, default="Vacataire / Contrat")
    contract_ref = Column(String(60), nullable=False, default="")
    contract_start = Column(Date, nullable=True)
    contract_end = Column(Date, nullable=True)
    contract_terms = Column(Text, nullable=False, default="")
    payout_model = Column(String(30), nullable=False, default="percentage")  # 'percentage', 'per_session', 'hourly', 'fixed_monthly'
    payout_rate = Column(Float, nullable=False, default=50.0)  # % (e.g. 50.0) or amount in DZD
    base_salary_dzd = Column(Integer, nullable=False, default=0)
    iep_dzd = Column(Integer, nullable=False, default=0)
    performance_bonus_dzd = Column(Integer, nullable=False, default=0)
    panier_dzd = Column(Integer, nullable=False, default=0)
    transport_dzd = Column(Integer, nullable=False, default=0)
    extra_fixed_dzd = Column(Integer, nullable=False, default=0)
    extra_percentage_rate = Column(Float, nullable=False, default=0.0)
    cnas_enabled = Column(Boolean, nullable=False, default=True)
    cnas_number = Column(String(40), nullable=False, default="")
    family_situation = Column(String(40), nullable=False, default="Célibataire")
    active = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    groups = relationship("Group", back_populates="teacher")
    payouts = relationship("TeacherPayout", back_populates="teacher")


class Group(Base):
    __tablename__ = "groups"

    id = Column(Integer, primary_key=True, index=True)
    code = Column(String(40), nullable=False, unique=True, index=True)
    name = Column(String(140), nullable=False)
    program_id = Column(Integer, ForeignKey("programs.id"), nullable=False)
    teacher_id = Column(Integer, ForeignKey("teachers.id"), nullable=False)
    room_id = Column(Integer, ForeignKey("rooms.id"), nullable=False)
    schedule_days = Column(String(80), nullable=False)  # e.g. 'Sam / Mar'
    start_time = Column(String(10), nullable=False)     # '17:30'
    end_time = Column(String(10), nullable=False)       # '19:30'
    max_students = Column(Integer, nullable=False, default=18)
    price_override_dzd = Column(Integer, nullable=True)
    duration_type = Column(String(20), nullable=False, default="sessions")  # 'sessions', 'months', 'level'
    cycle_count = Column(Integer, nullable=False, default=4)
    sessions_per_week = Column(Integer, nullable=False, default=1)
    sessions_per_cycle = Column(Integer, nullable=True)
    status = Column(String(20), nullable=False, default="open")  # 'open', 'full', 'completed'

    program = relationship("Program", back_populates="groups")
    teacher = relationship("Teacher", back_populates="groups")
    room = relationship("Room", back_populates="groups")
    enrollments = relationship("Enrollment", back_populates="group", cascade="all, delete-orphan")
    sessions = relationship("ClassSession", back_populates="group", cascade="all, delete-orphan")
    reports = relationship("SessionReport", back_populates="group", cascade="all, delete-orphan")


class Student(Base):
    __tablename__ = "students"

    id = Column(Integer, primary_key=True, index=True)
    matricule = Column(String(30), nullable=False, unique=True, index=True)
    full_name = Column(String(140), nullable=False)
    full_name_ar = Column(String(140), nullable=False, default="")
    gender = Column(String(10), nullable=False, default="M")
    birth_date = Column(Date, nullable=True)
    is_minor_declared = Column(Boolean, nullable=False, default=False)
    phone = Column(String(30), nullable=False, default="")
    parent_name = Column(String(140), nullable=False, default="")
    parent_phone = Column(String(30), nullable=False, default="")
    parent_relation = Column(String(40), nullable=False, default="Tuteur")
    parent_email = Column(String(120), nullable=False, default="")
    wilaya = Column(String(80), nullable=False, default="16 - Alger")
    commune = Column(String(80), nullable=False, default="")
    school_track = Column(String(30), nullable=False, default="langues")  # 'langues', 'soutien', 'both'
    academic_level = Column(String(80), nullable=False, default="Adulte")
    placement_level = Column(String(40), nullable=False, default="A évaluer")
    registration_fee_paid = Column(Boolean, nullable=False, default=False)
    notes = Column(Text, nullable=False, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    enrollments = relationship("Enrollment", back_populates="student", cascade="all, delete-orphan")
    payments = relationship("Payment", back_populates="student", cascade="all, delete-orphan")
    attendances = relationship("Attendance", back_populates="student", cascade="all, delete-orphan")
    documents = relationship("StudentDocument", back_populates="student", cascade="all, delete-orphan")


class StudentDocument(Base):
    __tablename__ = "student_documents"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False, index=True)
    doc_type = Column(String(80), nullable=False, default="Carte d'identité")
    title = Column(String(160), nullable=False, default="")
    original_filename = Column(String(255), nullable=False)
    stored_filename = Column(String(255), nullable=False)
    content_type = Column(String(120), nullable=False, default="application/octet-stream")
    file_size = Column(Integer, nullable=False, default=0)
    uploaded_at = Column(DateTime, default=datetime.utcnow)

    student = relationship("Student", back_populates="documents")


class Enrollment(Base):
    __tablename__ = "enrollments"

    id = Column(Integer, primary_key=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False)
    group_id = Column(Integer, ForeignKey("groups.id"), nullable=False)
    total_agreed_dzd = Column(Integer, nullable=False)
    discount_dzd = Column(Integer, nullable=False, default=0)
    discount_reason = Column(String(120), nullable=False, default="")
    sessions_remaining = Column(Integer, nullable=False, default=4)
    status = Column(String(20), nullable=False, default="active")  # 'active', 'frozen', 'completed', 'dropped'
    academic_result = Column(String(20), nullable=False, default="in_progress")  # 'in_progress', 'graduated', 'failed'
    final_score = Column(String(30), nullable=False, default="")
    evaluation_notes = Column(String(255), nullable=False, default="")
    evaluated_at = Column(DateTime, nullable=True)
    next_due_date = Column(Date, nullable=True)
    enrolled_at = Column(DateTime, default=datetime.utcnow)

    student = relationship("Student", back_populates="enrollments")
    group = relationship("Group", back_populates="enrollments")
    payments = relationship("Payment", back_populates="enrollment")


class Payment(Base):
    __tablename__ = "payments"

    id = Column(Integer, primary_key=True, index=True)
    receipt_number = Column(String(40), nullable=False, unique=True, index=True)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False)
    enrollment_id = Column(Integer, ForeignKey("enrollments.id"), nullable=True)
    payment_type = Column(String(30), nullable=False, default="tuition")  # 'tuition', 'registration', 'book'
    amount_dzd = Column(Integer, nullable=False)
    method = Column(String(30), nullable=False, default="cash")  # 'cash', 'baridimob', 'cib', 'ccp'
    reference = Column(String(80), nullable=False, default="")
    period_label = Column(String(120), nullable=False, default="Mensualité")
    received_by = Column(String(80), nullable=False, default="Réception")
    paid_at = Column(DateTime, default=datetime.utcnow)

    student = relationship("Student", back_populates="payments")
    enrollment = relationship("Enrollment", back_populates="payments")


class ClassSession(Base):
    __tablename__ = "class_sessions"

    id = Column(Integer, primary_key=True, index=True)
    group_id = Column(Integer, ForeignKey("groups.id"), nullable=False)
    teacher_id = Column(Integer, ForeignKey("teachers.id"), nullable=False)
    session_date = Column(Date, nullable=False, default=date.today)
    duration_hours = Column(Float, nullable=False, default=2.0)
    topic = Column(String(200), nullable=False, default="")
    teacher_present = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    group = relationship("Group", back_populates="sessions")
    attendances = relationship("Attendance", back_populates="session", cascade="all, delete-orphan")


class Attendance(Base):
    __tablename__ = "attendances"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("class_sessions.id"), nullable=False)
    student_id = Column(Integer, ForeignKey("students.id"), nullable=False)
    status = Column(String(20), nullable=False, default="present")  # 'present', 'absent', 'late', 'excused'
    checked_in_via = Column(String(20), nullable=False, default="qr")  # 'qr', 'manual'
    checked_at = Column(DateTime, default=datetime.utcnow)

    session = relationship("ClassSession", back_populates="attendances")
    student = relationship("Student", back_populates="attendances")


class SessionReport(Base):
    __tablename__ = "session_reports"

    id = Column(Integer, primary_key=True, index=True)
    group_id = Column(Integer, ForeignKey("groups.id"), nullable=False)
    teacher_id = Column(Integer, ForeignKey("teachers.id"), nullable=False)
    report_date = Column(Date, nullable=False, default=date.today)
    topic = Column(String(200), nullable=False)
    homework = Column(String(255), nullable=False, default="")
    observations = Column(Text, nullable=False, default="")
    present_count = Column(Integer, nullable=False, default=0)
    absent_count = Column(Integer, nullable=False, default=0)
    late_count = Column(Integer, nullable=False, default=0)
    status = Column(String(20), nullable=False, default="submitted")  # 'submitted', 'reviewed'
    admin_note = Column(String(255), nullable=False, default="")
    created_at = Column(DateTime, default=datetime.utcnow)

    group = relationship("Group", back_populates="reports")
    teacher = relationship("Teacher")


class UserAccount(Base):
    __tablename__ = "user_accounts"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(80), nullable=False, unique=True, index=True)
    password_hash = Column(String(255), nullable=False)
    role = Column(String(30), nullable=False, default="teacher")  # 'admin', 'reception', 'accounting', 'teacher'
    display_name = Column(String(140), nullable=False)
    teacher_id = Column(Integer, ForeignKey("teachers.id"), nullable=True)
    active = Column(Boolean, nullable=False, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    teacher = relationship("Teacher")


class TeacherPayout(Base):
    __tablename__ = "teacher_payouts"

    id = Column(Integer, primary_key=True, index=True)
    teacher_id = Column(Integer, ForeignKey("teachers.id"), nullable=False)
    period_label = Column(String(100), nullable=False)
    gross_collected_dzd = Column(Integer, nullable=False, default=0)
    sessions_count = Column(Integer, nullable=False, default=0)
    calculated_amount_dzd = Column(Integer, nullable=False, default=0)
    paid_amount_dzd = Column(Integer, nullable=False)
    payout_category = Column(String(20), nullable=False, default="contract")  # 'contract', 'salary'
    method = Column(String(30), nullable=False, default="cash")
    notes = Column(String(200), nullable=False, default="")
    paid_at = Column(DateTime, default=datetime.utcnow)

    teacher = relationship("Teacher", back_populates="payouts")


class Lead(Base):
    __tablename__ = "leads"

    id = Column(Integer, primary_key=True, index=True)
    full_name = Column(String(140), nullable=False)
    phone = Column(String(30), nullable=False)
    source = Column(String(40), nullable=False, default="Facebook")  # 'Facebook', 'Instagram', 'WhatsApp', 'Passage'
    interested_in = Column(String(140), nullable=False)
    category = Column(String(30), nullable=False, default="langues")
    status = Column(String(30), nullable=False, default="new")  # 'new', 'test_scheduled', 'trial_done', 'converted', 'lost'
    test_score = Column(String(40), nullable=False, default="")
    recommended_level = Column(String(40), nullable=False, default="")
    notes = Column(Text, nullable=False, default="")
    created_at = Column(DateTime, default=datetime.utcnow)


class Expense(Base):
    __tablename__ = "expenses"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(160), nullable=False)
    category = Column(String(40), nullable=False, default="fournitures")  # 'loyer', 'factures', 'fournitures', 'marketing', 'autre'
    amount_dzd = Column(Integer, nullable=False)
    expense_date = Column(Date, nullable=False, default=date.today)
    notes = Column(String(255), nullable=False, default="")
    created_at = Column(DateTime, default=datetime.utcnow)
