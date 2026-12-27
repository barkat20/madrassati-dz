import os
import sys
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, declarative_base

try:
    import sqlite3  # noqa: F401
    _sqlite_module = None
except ImportError:
    import pysqlite3
    import pysqlite3.dbapi2
    sys.modules["sqlite3"] = pysqlite3
    sys.modules["sqlite3.dbapi2"] = pysqlite3.dbapi2
    _sqlite_module = pysqlite3.dbapi2

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./madrassati_dz.db")

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}
engine_kwargs = {"connect_args": connect_args, "future": True}
if DATABASE_URL.startswith("sqlite") and _sqlite_module is not None:
    engine_kwargs["module"] = _sqlite_module

engine = create_engine(DATABASE_URL, **engine_kwargs)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine, future=True)
Base = declarative_base()


def ensure_sqlite_columns():
    if not DATABASE_URL.startswith("sqlite"):
        return
    migrations = {
        "groups": [
            ("duration_type", "VARCHAR(20) NOT NULL DEFAULT 'sessions'"),
            ("cycle_count", "INTEGER NOT NULL DEFAULT 4"),
            ("sessions_per_week", "INTEGER NOT NULL DEFAULT 1"),
            ("sessions_per_cycle", "INTEGER"),
        ],
        "students": [
            ("birth_date", "DATE"),
            ("is_minor_declared", "BOOLEAN NOT NULL DEFAULT 0"),
            ("parent_relation", "VARCHAR(40) NOT NULL DEFAULT 'Tuteur'"),
            ("parent_email", "VARCHAR(120) NOT NULL DEFAULT ''"),
        ],
        "enrollments": [
            ("academic_result", "VARCHAR(20) NOT NULL DEFAULT 'in_progress'"),
            ("final_score", "VARCHAR(30) NOT NULL DEFAULT ''"),
            ("evaluation_notes", "VARCHAR(255) NOT NULL DEFAULT ''"),
            ("evaluated_at", "DATETIME"),
        ],
        "school_settings": [
            ("logo_data", "TEXT NOT NULL DEFAULT ''"),
            ("whatsapp_payment_mode", "VARCHAR(16) NOT NULL DEFAULT 'manual'"),
            ("whatsapp_absence_mode", "VARCHAR(16) NOT NULL DEFAULT 'manual'"),
        ],
        "teachers": [
            ("compensation_type", "VARCHAR(20) NOT NULL DEFAULT 'contract'"),
            ("contract_type", "VARCHAR(50) NOT NULL DEFAULT 'Vacataire / Contrat'"),
            ("contract_ref", "VARCHAR(60) NOT NULL DEFAULT ''"),
            ("contract_start", "DATE"),
            ("contract_end", "DATE"),
            ("contract_terms", "TEXT NOT NULL DEFAULT ''"),
            ("base_salary_dzd", "INTEGER NOT NULL DEFAULT 0"),
            ("iep_dzd", "INTEGER NOT NULL DEFAULT 0"),
            ("performance_bonus_dzd", "INTEGER NOT NULL DEFAULT 0"),
            ("panier_dzd", "INTEGER NOT NULL DEFAULT 0"),
            ("transport_dzd", "INTEGER NOT NULL DEFAULT 0"),
            ("extra_fixed_dzd", "INTEGER NOT NULL DEFAULT 0"),
            ("extra_percentage_rate", "FLOAT NOT NULL DEFAULT 0"),
            ("cnas_enabled", "BOOLEAN NOT NULL DEFAULT 1"),
            ("cnas_number", "VARCHAR(40) NOT NULL DEFAULT ''"),
            ("family_situation", "VARCHAR(40) NOT NULL DEFAULT 'Célibataire'"),
        ],
        "teacher_payouts": [
            ("payout_category", "VARCHAR(20) NOT NULL DEFAULT 'contract'"),
        ],
    }
    with engine.begin() as conn:
        for table, cols in migrations.items():
            existing = {
                row[1]
                for row in conn.execute(text(f"PRAGMA table_info({table})")).fetchall()
            }
            for col_name, col_def in cols:
                if col_name not in existing:
                    conn.execute(text(f"ALTER TABLE {table} ADD COLUMN {col_name} {col_def}"))


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
