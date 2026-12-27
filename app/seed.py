from datetime import date, datetime, timedelta
from sqlalchemy.orm import Session
from .auth import hash_password
from .models import (
    SchoolSettings,
    Room,
    Program,
    Teacher,
    Group,
    Student,
    Enrollment,
    Payment,
    ClassSession,
    Attendance,
    SessionReport,
    TeacherPayout,
    UserAccount,
    Lead,
    Expense,
)


def seed_database(db: Session) -> None:
    if db.query(SchoolSettings).first() is not None:
        return

    settings = SchoolSettings(
        name_fr="Institut El-Amel Langues & Soutien",
        name_ar="معهد الأمل للغات والدعم المدرسي",
        wilaya="16 - Alger",
        commune="Kouba",
        address="24 Rue Mohamed Garidi, Kouba, Alger",
        phone="0550 48 22 19",
        email="contact@elamel-ecole.dz",
        rc_number="16/00-2410982B25",
        nif_number="002516241098219",
        agrement_number="AGR-MEN-16-2025-114",
        default_registration_fee_dzd=1500,
        currency="DZD",
    )
    db.add(settings)

    rooms = [
        Room(name="Salle Ibn Khaldoun (A1)", capacity=20, equipment="Tableau interactif, Climatisation, Audio"),
        Room(name="Salle Malek Bennabi (A2)", capacity=18, equipment="Data Show, Tableau blanc, Climatisation"),
        Room(name="Labo Langues (B1)", capacity=14, equipment="PC Audio, Casques, Climatisation"),
        Room(name="Amphi El-Khawarizmi (C1)", capacity=32, equipment="Grand tableau, Micro, Climatisation"),
    ]
    db.add_all(rooms)
    db.flush()

    programs = [
        Program(
            category="langues",
            name_fr="Anglais Communication — Niveau B1",
            name_ar="الإنجليزية المحادثة — المستوى B1",
            level_label="CEFR B1",
            billing_mode="module_level",
            default_price_dzd=9500,
            sessions_per_cycle=16,
        ),
        Program(
            category="langues",
            name_fr="Français Académique & TCF — Niveau B2",
            name_ar="الفرنسية الأكاديمية وتحضير TCF — المستوى B2",
            level_label="CEFR B2 / TCF",
            billing_mode="module_level",
            default_price_dzd=10500,
            sessions_per_cycle=16,
        ),
        Program(
            category="langues",
            name_fr="Allemand Intensif — Niveau A1 (Goethe)",
            name_ar="الألمانية المكثفة — المستوى A1",
            level_label="CEFR A1",
            billing_mode="module_level",
            default_price_dzd=12000,
            sessions_per_cycle=20,
        ),
        Program(
            category="soutien",
            name_fr="Soutien Mathématiques — 3AS BAC Scientifique",
            name_ar="دعم الرياضيات — الثالثة ثانوي علوم تجريبية",
            level_label="3AS BAC",
            billing_mode="monthly",
            default_price_dzd=3500,
            sessions_per_cycle=4,
        ),
        Program(
            category="soutien",
            name_fr="Soutien Physique-Chimie — 4AM BEM",
            name_ar="دعم الفيزياء — الرابعة متوسط (شهادة التعليم المتوسط)",
            level_label="4AM BEM",
            billing_mode="monthly",
            default_price_dzd=3000,
            sessions_per_cycle=4,
        ),
        Program(
            category="formation",
            name_fr="Bureautique & Excel Pro",
            name_ar="الإعلام الآلي المكتبي وإكسل",
            level_label="Certificat Pratique",
            billing_mode="package_sessions",
            default_price_dzd=8000,
            sessions_per_cycle=12,
        ),
    ]
    db.add_all(programs)
    db.flush()

    teachers = [
        Teacher(
            full_name="Pr. Yacine Benali",
            full_name_ar="الأستاذ ياسين بن علي",
            phone="0551 74 11 08",
            specialty="Mathématiques BAC / CEM",
            compensation_type="contract",
            contract_type="Partage %",
            contract_ref="CTR-2026-001",
            contract_start=date(2026, 9, 1),
            contract_terms="Contrat pédagogique annuel — partage 55% sur les frais encaissés des groupes assignés.",
            payout_model="percentage",
            payout_rate=55.0,
        ),
        Teacher(
            full_name="Mme. Sarah Khelifi",
            full_name_ar="الأستاذة سارة خليفي",
            phone="0662 33 89 41",
            specialty="Anglais (CELTA / IELTS)",
            compensation_type="contract",
            contract_type="Vacataire / Séance",
            contract_ref="CTR-2026-002",
            contract_start=date(2026, 9, 1),
            contract_terms="Contrat à la séance (2 800 DA / séance assurée).",
            payout_model="per_session",
            payout_rate=2800.0,
        ),
        Teacher(
            full_name="M. Karim Boudiaf",
            full_name_ar="الأستاذ كريم بوضياف",
            phone="0770 91 20 55",
            specialty="Français / TCF & DALF",
            compensation_type="contract",
            contract_type="Partage %",
            contract_ref="CTR-2026-003",
            contract_start=date(2026, 9, 1),
            payout_model="percentage",
            payout_rate=50.0,
        ),
        Teacher(
            full_name="Mme. Nadia Mansouri",
            full_name_ar="الأستاذة نادية منصوري",
            phone="0558 19 64 30",
            specialty="Physique-Chimie BEM / BAC",
            compensation_type="salary",
            contract_type="CDI / Salarié",
            contract_ref="SAL-2026-004",
            contract_start=date(2026, 9, 1),
            contract_terms="Salaire mensuel fixe + suivi des classes BEM/BAC.",
            payout_model="fixed_monthly",
            payout_rate=48000.0,
            base_salary_dzd=38000,
            iep_dzd=4000,
            performance_bonus_dzd=3000,
            panier_dzd=1800,
            transport_dzd=1200,
            extra_fixed_dzd=0,
            extra_percentage_rate=0.0,
            cnas_enabled=True,
            cnas_number="16 2849 0192 44",
            family_situation="Marié(e)",
        ),
    ]
    db.add_all(teachers)
    db.flush()

    groups = [
        Group(
            code="ANG-B1-G01",
            name="Anglais B1 — Soir (Sam/Mar)",
            program_id=programs[0].id,
            teacher_id=teachers[1].id,
            room_id=rooms[2].id,
            schedule_days="Sam / Mar",
            start_time="17:30",
            end_time="19:30",
            max_students=14,
            status="open",
        ),
        Group(
            code="FR-TCF-G01",
            name="Français TCF B2 — Matin (Dim/Mer)",
            program_id=programs[1].id,
            teacher_id=teachers[2].id,
            room_id=rooms[0].id,
            schedule_days="Dim / Mer",
            start_time="09:30",
            end_time="11:30",
            max_students=18,
            status="open",
        ),
        Group(
            code="MATH-BAC-G01",
            name="Maths 3AS BAC Sci — Samedi",
            program_id=programs[3].id,
            teacher_id=teachers[0].id,
            room_id=rooms[3].id,
            schedule_days="Samedi",
            start_time="10:00",
            end_time="12:30",
            max_students=30,
            status="open",
        ),
        Group(
            code="PHYS-BEM-G01",
            name="Physique 4AM BEM — Vendredi",
            program_id=programs[4].id,
            teacher_id=teachers[3].id,
            room_id=rooms[1].id,
            schedule_days="Vendredi",
            start_time="15:00",
            end_time="17:00",
            max_students=18,
            status="open",
        ),
    ]
    db.add_all(groups)
    db.flush()

    students = [
        Student(
            matricule="DZ-2026-0001",
            full_name="Amine Belkacem",
            full_name_ar="أمين بلقاسم",
            gender="M",
            phone="0554 11 22 33",
            parent_name="M. Mourad Belkacem",
            parent_phone="0550 88 99 10",
            wilaya="16 - Alger",
            commune="Kouba",
            school_track="both",
            academic_level="3AS Scientifique",
            placement_level="B1",
            registration_fee_paid=True,
        ),
        Student(
            matricule="DZ-2026-0002",
            full_name="Lina Haddad",
            full_name_ar="لينة حداد",
            gender="F",
            phone="0661 45 78 12",
            parent_name="Mme. Salima Haddad",
            parent_phone="0661 45 78 00",
            wilaya="16 - Alger",
            commune="Bir Mourad Raïs",
            school_track="langues",
            academic_level="Universitaire",
            placement_level="B2",
            registration_fee_paid=True,
        ),
        Student(
            matricule="DZ-2026-0003",
            full_name="Youssef Rahmani",
            full_name_ar="يوسف رحماني",
            gender="M",
            phone="",
            parent_name="M. Abdelkader Rahmani",
            parent_phone="0771 23 45 67",
            wilaya="16 - Alger",
            commune="El Harrach",
            school_track="soutien",
            academic_level="4AM (BEM)",
            placement_level="N/A",
            registration_fee_paid=True,
        ),
        Student(
            matricule="DZ-2026-0004",
            full_name="Meriem Zerrouki",
            full_name_ar="مريم زروقي",
            gender="F",
            phone="0559 67 34 21",
            parent_name="M. Rachid Zerrouki",
            parent_phone="0559 67 34 00",
            wilaya="09 - Blida",
            commune="Boufarik",
            school_track="langues",
            academic_level="Adulte / Ingénieur",
            placement_level="B1",
            registration_fee_paid=False,
        ),
        Student(
            matricule="DZ-2026-0005",
            full_name="Rayan Benmoussa",
            full_name_ar="ريان بن موسى",
            gender="M",
            phone="0670 12 98 44",
            parent_name="Mme. Farida Benmoussa",
            parent_phone="0662 12 98 44",
            wilaya="16 - Alger",
            commune="Hussein Dey",
            school_track="soutien",
            academic_level="3AS Scientifique",
            placement_level="N/A",
            registration_fee_paid=True,
        ),
    ]
    db.add_all(students)
    db.flush()

    today = date.today()

    enrollments = [
        Enrollment(
            student_id=students[0].id,
            group_id=groups[2].id,  # Maths BAC 3500
            total_agreed_dzd=3500,
            discount_dzd=0,
            sessions_remaining=3,
            status="active",
            next_due_date=today + timedelta(days=12),
        ),
        Enrollment(
            student_id=students[0].id,
            group_id=groups[0].id,  # Anglais B1 9500 with sibling discount
            total_agreed_dzd=8500,
            discount_dzd=1000,
            discount_reason="Remise double inscription",
            sessions_remaining=14,
            status="active",
            next_due_date=today + timedelta(days=5),
        ),
        Enrollment(
            student_id=students[1].id,
            group_id=groups[1].id,  # TCF B2 10500
            total_agreed_dzd=10500,
            discount_dzd=0,
            sessions_remaining=12,
            status="active",
            next_due_date=today + timedelta(days=20),
        ),
        Enrollment(
            student_id=students[2].id,
            group_id=groups[3].id,  # Physique BEM 3000 (unpaid tranche!)
            total_agreed_dzd=3000,
            discount_dzd=0,
            sessions_remaining=2,
            status="active",
            next_due_date=today - timedelta(days=2),
        ),
        Enrollment(
            student_id=students[3].id,
            group_id=groups[0].id,  # Anglais B1 9500 (paid 5000, owes 4500)
            total_agreed_dzd=9500,
            discount_dzd=0,
            sessions_remaining=15,
            status="active",
            next_due_date=today - timedelta(days=1),
        ),
        Enrollment(
            student_id=students[4].id,
            group_id=groups[2].id,  # Maths BAC 3500
            total_agreed_dzd=3500,
            discount_dzd=0,
            sessions_remaining=4,
            status="active",
            next_due_date=today + timedelta(days=18),
        ),
    ]
    db.add_all(enrollments)
    db.flush()

    now = datetime.utcnow()
    payments = [
        Payment(
            receipt_number="REC-2026-00001",
            student_id=students[0].id,
            enrollment_id=enrollments[0].id,
            payment_type="tuition",
            amount_dzd=3500,
            method="cash",
            period_label="Mensualité Décembre — Maths BAC",
            received_by="Réception (Samira)",
            paid_at=now - timedelta(days=5),
        ),
        Payment(
            receipt_number="REC-2026-00002",
            student_id=students[0].id,
            enrollment_id=enrollments[1].id,
            payment_type="tuition",
            amount_dzd=5000,
            method="baridimob",
            reference="BM-8841209",
            period_label="Tranche 1/2 — Anglais B1",
            received_by="Réception (Samira)",
            paid_at=now - timedelta(days=3),
        ),
        Payment(
            receipt_number="REC-2026-00003",
            student_id=students[1].id,
            enrollment_id=enrollments[2].id,
            payment_type="tuition",
            amount_dzd=10500,
            method="cib",
            reference="CIB-440219",
            period_label="Session Complète TCF B2",
            received_by="Direction",
            paid_at=now - timedelta(days=2),
        ),
        Payment(
            receipt_number="REC-2026-00004",
            student_id=students[2].id,
            enrollment_id=enrollments[3].id,
            payment_type="tuition",
            amount_dzd=1500,
            method="cash",
            period_label="Avance Tranche 1 — Physique BEM",
            received_by="Réception (Samira)",
            paid_at=now - timedelta(days=4),
        ),
        Payment(
            receipt_number="REC-2026-00005",
            student_id=students[3].id,
            enrollment_id=enrollments[4].id,
            payment_type="tuition",
            amount_dzd=5000,
            method="cash",
            period_label="Tranche 1/2 — Anglais B1",
            received_by="Réception (Samira)",
            paid_at=now,
        ),
        Payment(
            receipt_number="REC-2026-00006",
            student_id=students[4].id,
            enrollment_id=enrollments[5].id,
            payment_type="tuition",
            amount_dzd=3500,
            method="cash",
            period_label="Mensualité Décembre — Maths BAC",
            received_by="Réception (Samira)",
            paid_at=now,
        ),
    ]
    db.add_all(payments)

    s1 = ClassSession(
        group_id=groups[2].id,
        teacher_id=teachers[0].id,
        session_date=today - timedelta(days=3),
        duration_hours=2.5,
        topic="Fonctions exponentielles & suites numériques (Sujet BAC)",
        teacher_present=True,
    )
    s2 = ClassSession(
        group_id=groups[0].id,
        teacher_id=teachers[1].id,
        session_date=today - timedelta(days=1),
        duration_hours=2.0,
        topic="Business Speaking & Present Perfect Continuous",
        teacher_present=True,
    )
    db.add_all([s1, s2])
    db.flush()

    db.add_all([
        Attendance(session_id=s1.id, student_id=students[0].id, status="present", checked_in_via="qr"),
        Attendance(session_id=s1.id, student_id=students[4].id, status="present", checked_in_via="qr"),
        Attendance(session_id=s2.id, student_id=students[0].id, status="present", checked_in_via="qr"),
        Attendance(session_id=s2.id, student_id=students[3].id, status="present", checked_in_via="manual"),
    ])

    db.add(
        TeacherPayout(
            teacher_id=teachers[2].id,
            period_label="Acompte Session TCF B2",
            gross_collected_dzd=10500,
            sessions_count=0,
            calculated_amount_dzd=5250,
            paid_amount_dzd=3000,
            method="cash",
            notes="Avance remise en espèces",
            paid_at=now - timedelta(days=1),
        )
    )

    db.add_all([
        Lead(
            full_name="Ines Benabdallah",
            phone="0552 84 19 02",
            source="Instagram",
            interested_in="Allemand A1 (Goethe)",
            category="langues",
            status="test_scheduled",
            notes="Souhaite groupe du soir après 17h",
        ),
        Lead(
            full_name="Walid Mansour",
            phone="0774 33 10 91",
            source="Facebook",
            interested_in="Soutien Maths 3AS BAC",
            category="soutien",
            status="new",
            notes="Parent intéressé par formule Maths + Physique",
        ),
        Lead(
            full_name="Chaima Kaci",
            phone="0665 90 12 48",
            source="WhatsApp",
            interested_in="Anglais Communication",
            category="langues",
            status="trial_done",
            test_score="14/20",
            recommended_level="CEFR B1",
            notes="Séance d'essai validée avec Mme Sarah",
        ),
    ])

    db.add_all([
        Expense(
            title="Impression polycopiés BAC & fiches B1",
            category="fournitures",
            amount_dzd=2400,
            expense_date=today,
            notes="Imprimerie El-Fajr Kouba",
        ),
        Expense(
            title="Facture Fibre Optique Algérie Télécom",
            category="factures",
            amount_dzd=3200,
            expense_date=today - timedelta(days=2),
            notes="Idoom Fibre 100Mbps",
        ),
    ])

    # Mark sample minor birth dates & parent relations
    students[2].birth_date = date(2012, 5, 14)  # Youssef Rahmani (14 yrs)
    students[2].is_minor_declared = True
    students[2].parent_relation = "Père"
    students[4].birth_date = date(2009, 9, 22)  # Rayan Benmoussa (17 yrs)
    students[4].is_minor_declared = True
    students[4].parent_relation = "Mère"

    groups[0].duration_type = "level"
    groups[0].cycle_count = 1
    groups[0].sessions_per_week = 2
    groups[0].sessions_per_cycle = 16
    groups[1].duration_type = "level"
    groups[1].cycle_count = 1
    groups[1].sessions_per_week = 2
    groups[1].sessions_per_cycle = 16
    groups[2].duration_type = "months"
    groups[2].cycle_count = 1
    groups[2].sessions_per_week = 1
    groups[2].sessions_per_cycle = 4
    groups[3].duration_type = "sessions"
    groups[3].cycle_count = 4
    groups[3].sessions_per_week = 1
    groups[3].sessions_per_cycle = 4

    db.add(
        SessionReport(
            group_id=groups[2].id,
            teacher_id=teachers[0].id,
            report_date=today - timedelta(days=1),
            topic="Fonctions exponentielles & suites numériques (Sujet BAC)",
            homework="Série d'exercices N°4 (Exercices 1 à 5)",
            observations="Bonne participation du groupe. Amine et Rayan sont prêts pour le devoir.",
            present_count=2,
            absent_count=0,
            late_count=0,
            status="submitted",
        )
    )

    db.commit()
    seed_default_accounts(db)


def seed_default_accounts(db: Session) -> None:
    if db.query(UserAccount).first() is not None:
        return
    accounts = [
        UserAccount(
            username="admin",
            password_hash=hash_password("admin123"),
            role="admin",
            display_name="Direction Générale",
            teacher_id=None,
        ),
        UserAccount(
            username="reception",
            password_hash=hash_password("rec123"),
            role="reception",
            display_name="Samira (Accueil)",
            teacher_id=None,
        ),
    ]
    teachers = db.query(Teacher).order_by(Teacher.id).all()
    for t in teachers:
        base_user = (
            t.full_name.lower()
            .replace("pr.", "")
            .replace("mme.", "")
            .replace("m.", "")
            .strip()
            .split()[0]
        )
        uname = "".join(ch for ch in base_user if ch.isalnum()) or f"prof{t.id}"
        if any(a.username == uname for a in accounts):
            uname = f"{uname}{t.id}"
        accounts.append(
            UserAccount(
                username=uname,
                password_hash=hash_password("prof123"),
                role="teacher",
                display_name=t.full_name,
                teacher_id=t.id,
            )
        )
    db.add_all(accounts)
    db.commit()
