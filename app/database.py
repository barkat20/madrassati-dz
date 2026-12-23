import os
from sqlalchemy import create_engine, text
from sqlalchemy.orm import sessionmaker, declarative_base

DATABASE_URL = os.getenv("DATABASE_URL", "sqlite:///./madrassati_dz.db")

connect_args = {"check_same_thread": False} if DATABASE_URL.startswith("sqlite") else {}

engine = create_engine(DATABASE_URL, connect_args=connect_args, future=True)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine, future=True)
Base = declarative_base()


def ensure_sqlite_columns():
    if not DATABASE_URL.startswith("sqlite"):
        return
    migrations = {
        "groups": [
            ("duration_type", "VARCHAR(20) NOT NULL DEFAULT 'sessions'"),
            ("cycle_count", "INTEGER NOT NULL DEFAULT 4"),
            ("sessions_per_cycle", "INTEGER"),
        ],
        "students": [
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
