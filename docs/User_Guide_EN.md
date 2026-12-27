# Madrassati DZ — Complete User Manual (English)

**معهد الأمل للغات والدعم المدرسي** (*Al Amal Institute for Languages & Academic Support*) is a complete financial and academic management platform designed specifically for private language schools, tutoring centers (*soutien scolaire*), and training institutes in Algeria.

- **Live Cloud URL**: https://madrassati-dz-ve6joahm7a-nw.a.run.app
- **GitHub Repository**: https://github.com/barkat20/madrassati-dz

---

## 1. Getting Started & Access

### A. Default Accounts (Demo / Initial Setup)
Click the profile button in the top-right header (`Direction` / `Admin` -> **Sign In**) to log in with a real account:

| Role | Username | Password | Access Scope |
| :--- | :--- | :--- | :--- |
| **Director / Admin** | `admin` | `admin123` | Full access to all finances, students, teachers, reports, and settings |
| **Front Desk / Reception** | `reception` | `rec123` | Student registration, enrollments, QR check-in, payments |
| **Teacher (Example 1)** | `yacine` | `prof123` | Strictly scoped to Yacine's own classes, class members, roll-call & reports |
| **Teacher (Example 2)** | `sarah` | `prof123` | Strictly scoped to Sarah's own classes, class members, roll-call & reports |

> [!TIP]
> You can switch the interface language at any time using the **FR | EN | عربي** toggle in the top header. Switching to **عربي** flips the entire layout to full Right-to-Left (RTL) mode with `IBM Plex Sans Arabic` typography.

### B. Running Locally on Your Windows PC
1. Clone or pull the latest updates from GitHub:
   ```bat
   git clone https://github.com/barkat20/madrassati-dz.git
   cd madrassati-dz
   ```
   *(If already cloned: run `git pull origin main` inside the folder.)*
2. Create and activate a Python virtual environment, install dependencies, and start the server:
   ```bat
   py -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt
   python run.py
   ```
3. Open **http://127.0.0.1:8080** in your browser (press `Ctrl+F5` after updates to refresh static files).

---

## 2. Executive Dashboard

![Madrassati DZ Executive Dashboard](screenshots/01_dashboard_fr.png)

The **Dashboard** gives directors instant visibility into the financial and educational health of the institute:
- **KPI Cards**: Current Net Cashbox Balance (DZD), Total Revenue (Today & Monthly), Total Expenses, Unpaid Student Installments, Total Due to Teachers, and Active Students / Attendance Rate.
- **7-Day Cashflow Chart**: Interactive green (revenue) vs. red (expenses) daily bars showing net cash flow.
- **Payment Method Distribution**: Breakdown across **Cash**, **BaridiMob**, **CIB / Edahabia**, and **CCP Transfer**.
- **Recent Financial Transactions**: Unified ledger of student payments, teacher payouts, and institute expenses with 1-click **Receipt / Paper**, **WhatsApp**, and **Signed Voucher (Décharge)** actions.
- **Global Search**: Press `/` anywhere on the keyboard to jump immediately to any student, teacher, or group.

---

## 3. Students, Minor Guardians, Documents & Graduation

Navigate to **Students & Enrollments** from the sidebar (or click **+ New Student** in the top bar):

1. **Creating a Student & Minor Guardian Rules**:
   - Enter full name (Latin & Arabic), academic track (`Languages`, `Academic Support`, or `Both`), academic level (`CEFR A1-C2`, `3AS BAC`, `4AM BEM`, etc.), placement level, and Wilaya (all 58 Algerian Wilayas supported).
   - **Under-18 Rule**: If the student's **Birth Date** indicates they are under 18 (or the **Minor (-18)** toggle is checked), **Parent/Guardian Full Name, Relationship (`Father`, `Mother`, `Guardian`), and a valid Algerian Phone Number** are mandatory and automatically saved as the primary WhatsApp contact.
2. **Student Profile Tabs**: Click any student's name or **Profile** to open their full dossier:
   - **Overview**: Guardian contact, student phone, Wilaya, notes.
   - **Enrollments & Outcomes**: Enroll in any group (with optional sibling/promotional discount). Track remaining sessions, paid/remaining balance, and record **Academic Result** (`In Progress`, `Graduated`, or `Failed` + final grade/score). Once marked **Graduated**, a **Success Certificate / Diploma** button unlocks for printing!
   - **Payments**: Complete payment history with **Receipt / Paper** and **WhatsApp** buttons on every transaction.
   - **Attendance**: Full attendance log with 1-click **WhatsApp Parent** alerts on any `Absent` record.
   - **Student Documents (Dynamic Upload)**: Upload, view/download, or delete student papers (`National ID / CNI`, `Birth Certificate`, `Photo`, `Parent Authorization`, `Diploma`, `Other`) up to 10 MB (`PDF`, `JPG`, `PNG`, `WEBP`, `DOC/DOCX`).
3. **Printable Student Credentials**:
   - **QR Card**: Generates a unique QR student ID badge carrying the institute logo and matricule (`DZ-2026-XXXX`).
   - **Attestation**: Prints an official bilingual enrollment certificate bearing your institute logo, RC, and Agrément number.

---

## 4. Student Payments, Official Receipt Paper & WhatsApp Thank-You

![Official French Student Payment Paper and WhatsApp Thank-You](screenshots/02_student_receipt_whatsapp.png)

Whenever a student pays tuition, annual registration fees, or books:

1. Click **Collect** / **Pay** next to a student (from Dashboard, Students, Student Profile, or Finance -> Unpaid).
2. Choose **Payment Type** (`Tuition`, `Registration Fee`, `Books/Materials`), enter the **Amount (DA)**, choose the **Payment Method** (`Cash`, `BaridiMob`, `CIB / Edahabia`, `CCP`), and optional reference number.
3. **Official Printable Paper (`Attestation & Reçu de Paiement Officiel`)**:
   - Immediately upon saving, the receipt modal opens with **two tabs**:
     - **Official Paper (French — A4)**: Formal French document displaying the institute logo, legal identifiers (RC, NIF, Agrément), student name, paid amount in **both figures and French words**, remaining cycle balance, and **dual signature boxes** (*Student / Parent Signature* and *Administration Stamp & Signature*).
     - **80mm Thermal Ticket**: Compact POS thermal receipt format.
4. **WhatsApp Thank-You to Parent (Auto or Manual)**:
   - Sends a pre-formatted thank-you message in the active language (`FR`, `AR`, or `EN`) to the parent's phone (`213...`) showing the paid amount, receipt number, group/period, and remaining balance.
   - **Auto Mode**: Check **"Automatically open WhatsApp Thank-You to parent"** (pre-checked when `WhatsApp Payment Thank-You` is set to **Automatic**) to launch WhatsApp immediately upon payment.
   - **Manual Mode**: Click the green **WhatsApp Merci Parent / WhatsApp** button inside the receipt modal or on any payment row in **Dashboard**, **Finance -> Receipts**, or **Student Profile**.

---

## 5. Groups, Weekly Timetable & Classrooms

Navigate to **Groups & Timetable**:
1. **Flexible Cycle Durations**: When creating a group (`+ New Group`), choose how the course cycle is structured:
   - **Number of Sessions (`Séances`)**: Fixed session pack (e.g., 8 or 12 sessions).
   - **Months (`Mois`)**: Automatically computes sessions (`Months × 4`).
   - **Full Level (`Niveau complet`)**: Full academic/CEFR level cycle (`Levels × 12` sessions).
2. **Automatic Conflict Detection**: The system blocks double-booking the same **Classroom** or **Teacher** on overlapping days and time slots (`409 Conflict`).
3. **Visual Weekly Timetable**: Displays all active groups organized by day (`Saturday` through `Friday`) with time, room, teacher, and live seat capacity bars.

---

## 6. Attendance, QR Check-In & Parent Absence Alerts

![English Attendance, QR Check-In and WhatsApp Absence Controls](screenshots/05_attendance_en.png)

Navigate to **Attendance & QR Scan**:
1. **Access Control & QR Scan**: Scan a student's QR badge or type their matricule/name (`DZ-2026-0001`). The system validates active enrollment, deducts 1 session, alerts immediately if sessions are low or tuition is unpaid, and provides a 1-click **Payment Collect** or **WhatsApp Reminder** button.
2. **Quick Roll-Call by Group**: Select any class and mark members **Present**, **Late**, or **Absent** in 1 click.
3. **Parent Absence Notification (Auto vs. Manual)**:
   - Use the **WhatsApp Absence Alert (Parent)** bar (`Manual` | `Auto on Absence`) at the top of the screen:
     - **Auto on Absence**: Marking any student **Absent** immediately opens a pre-filled WhatsApp message informing the parent that their child did not attend class today.
     - **Manual**: Click the green **WhatsApp Parent** button on any student in **Quick Roll-Call**, **Recent Check-Ins**, **Attendance Log**, **Student Profile**, or **Class Reports -> WhatsApp Absents**.

---

## 7. Teachers: Auto-Accounts, Contracts vs. Fixed Salaries & Signed Payout Paper

### A. Adding a Teacher & Automatic Account Creation
In **Teachers** or **Finance & Cashbox -> + New Teacher**:
1. Choose the **Agreement Type**:
   - **Contract (`Contrat — % / Per Session / Per Hour`)**: Choose `Revenue Share %`, `Per-Session`, or `Hourly` rate, contract category (`Share %`, `Vacataire`, `CDD`), start/end dates, and contract clauses.
   - **Fixed Monthly Salary (`Salaire Fixe Mensuel`)**: Automatically sets fixed monthly DZD remuneration (`CDI / Salarié`) with contract reference (`SAL-2026-XXX`).
2. **Automatic Account Creation**: Leave **Username** and **Password** empty to let the system auto-generate unique credentials (e.g. `ahmed.mansouri` + temporary password `Dz...`), or type custom ones. Immediately after saving, a **Teacher Account Popup** displays the copyable username and password.

### B. Editing Contracts, Printing Contracts & Signed Payout Paper (*Décharge*)

![Teacher Signed Payment Voucher (Décharge) in Finance](screenshots/03_finance_teacher_decharge.png)

1. Open any **Teacher Profile** -> **Contract & Salary** tab to switch between **Contract** and **Fixed Salary**, edit rates/dates/terms, reset the teacher's password, or print their **Teaching Contract / Salary Sheet**.
2. To pay a teacher, click **Settle / Pay** (from Teachers, Teacher Profile, or Finance -> Teacher Payroll), choose **Payment Nature** (`Contract` vs `Fixed Salary`), amount, and method.
3. Upon confirming payment, the printable **Signed Payment Voucher (`DÉCHARGE & REÇU DE PAIEMENT ENSEIGNANT`)** opens automatically with the institute logo, amount in numbers & French words, remaining balance, and **two signature boxes** (*Teacher Signature — "Lu et approuvé"* and *Director Stamp & Signature*). You can also reprint any voucher later from **Finance -> Teacher Payment History** or **Teacher Profile -> Payments**.

---

## 8. Teacher Portal & Administration Class Reports

![Arabic RTL Teacher Portal showing Scoped Classes and Members](screenshots/04_teacher_portal_ar_rtl.png)

When a teacher logs in (using their auto-generated or custom username/password):
1. **Strict Class & Member Isolation**: The teacher sees **only their assigned classes** and **only students enrolled in those classes**—other groups, institute finances, and unrelated students are hidden and blocked at the API level (`403`).
2. **Self-Service Username & Password Change**: Teachers can click **⚙ Username & Password** in the Teacher Portal header (or from the top-right user menu) to enter their current password and update their username and/or password at any time.
3. **Marking Attendance & Sending Class Report to Administration**:
   - Filter by a specific class or click **✓ Mark All Present**.
   - Toggle each member's status (**Present**, **Late**, **Absent**) and optionally evaluate outcomes (**Graduated / Failed**).
   - Fill in Lesson Topic, Homework, and Observations and click **Save Attendance & Send to Administration**.
4. **Administration Review & Absentee Parent Alerts**: Directors view all submitted reports under **Class Reports** (`Rapports de Séance`), validate them (`Mark as Reviewed`), and click **WhatsApp Absents (`N`)** whenever a class report contains absent students to alert each parent in one click.

---

## 9. Levels, Programs, Leads CRM & Institute Settings

![Institute Settings with Logo Studio and WhatsApp Auto/Manual Configuration](screenshots/06_settings_branding_wa.png)

- **Levels & Programs**: Manage `Languages` (`CEFR`), `Academic Support` (`BEM/BAC`), and `Training` (`Formations`) with default fees and cycle lengths.
- **Leads & Level Tests**: Track Facebook / Instagram / WhatsApp / Walk-in prospects, record placement test scores and recommended levels, and click **Convert to Student** to enroll them without re-typing data.
- **Institute Settings**:
  - **Logo & Visual Identity Studio**: Upload your own `.png` / `.svg` / `.jpg` / `.webp` institute logo (up to 2 MB), pick from 3 built-in vector emblems (`Al Amal`, `Crest`, `Quill`), or reset to default. Your active logo updates the sidebar, browser favicon, student QR cards, attestations, diplomas, French payment papers, 80mm tickets, contracts, and teacher payout vouchers.
  - **Legal & Regional Settings**: Configure FR/AR names, 58 Wilayas, address, RC, NIF, Agrément N°, default registration fee, and **Auto / Manual WhatsApp Payment & Absence modes**.
  - **Users & Teacher Accounts**: View all staff/teacher usernames and create extra administrative or reception accounts.
