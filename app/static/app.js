const I18N = {
  fr: {
    brand_sub: "Langues & Soutien Scolaire",
    currency_tag: "Devise : DZD (DA)",
    toggle_sidebar: "Réduire / Agrandir le menu",
    toggle_lang_title: "Changer de langue (FR / العربية)",
    notifications_title: "Notifications",
    global_search_placeholder: "Rechercher élève, prof, groupe... (/)",
    nav_grp_overview: "Vue d'ensemble",
    nav_grp_academic: "Pédagogie & Scolarité",
    nav_grp_finance: "Finances & Admissions",
    nav_grp_admin: "Administration",
    nav_dashboard: "Tableau de bord",
    nav_students: "Élèves & Inscriptions",
    nav_groups: "Groupes & Emploi du temps",
    nav_checkin: "Présences & Pointage QR",
    nav_teachers: "Enseignants",
    nav_programs: "Niveaux & Programmes",
    nav_finance: "Finances & Caisse",
    nav_leads: "Prospects & Tests",
    nav_settings: "Paramètres Institut",
    btn_new_student: "+ Nouvel Élève",
    btn_view_all: "Tout voir",
    btn_manage_schedule: "Gérer planning",
    btn_back: "Retour",

    role_director: "Direction Générale",
    role_director_short: "Direction",
    role_reception: "Réception & Accueil",
    role_reception_short: "Réception",
    role_accounting: "Comptabilité",
    role_accounting_short: "Comptabilité",
    role_director_scope: "Accès complet : Caisse, Paie enseignants, Paramètres, Élèves, Groupes",
    role_reception_scope: "Inscriptions, Pointage QR, Encaissements tranches, Reçus 80mm, Prospects",
    role_accounting_scope: "Caisse nette, Dépenses, Relances impayés, Règlements enseignants",
    switch_role_head: "Changer d'opérateur",

    // Dashboard (Financial Workspace)
    kpi_net_cashbox: "Solde Actuel de Caisse",
    kpi_net_sub: "Net disponible en caisse",
    kpi_total_rev: "Total des Revenus",
    kpi_today_sub: "Aujourd'hui : {today} • Mois : {month}",
    kpi_expenses: "Dépenses Totales",
    kpi_expenses_sub: "Ce mois : {month}",
    kpi_unpaid: "Créances & Impayés",
    kpi_unpaid_sub: "{count} tranche(s) en attente",
    kpi_teacher_due: "Dû Enseignants",
    kpi_teachers_sub: "{count} professeurs actifs",
    kpi_students_groups: "Élèves & Inscriptions",
    kpi_students_val: "{total} élèves • {enr} inscr.",
    kpi_students_sub: "{groups} groupes • Taux présence {att}%",
    kpi_attendance_rate: "Taux de Présence",
    kpi_att_sub: "{total} pointages enregistrés",
    dash_chart_title: "Trésorerie & Flux Financier (7 jours)",
    dash_chart_sub: "Revenus mensuels, dépenses et flux net quotidien en DZD",
    chart_revenue: "Recettes",
    chart_expenses: "Dépenses",
    fin_net_month: "Flux Net du Mois",
    dash_methods_title: "Répartition par Mode de Paiement",
    dash_payroll_debt_head: "Indicateurs Paie Profs & Recouvrement",
    fin_payroll_ratio: "Paie enseignants réglée",
    fin_collection_ratio: "Taux de recouvrement élèves",
    dash_tx_title: "Transactions Financières Récentes",
    dash_tx_sub: "Encaissements élèves, règlements enseignants et dépenses de caisse",
    dash_unpaid_title: "Impayés & Tranches en Attente",
    dash_recent_payments: "Derniers reçus encaissés",
    dash_schedule_title: "Groupes Actifs & Emploi du temps",
    col_tx_id: "N° Transaction",
    col_tx_party: "Élève / Enseignant",
    col_tx_type: "Type",
    col_installment_info: "Tranche",
    tx_tuition: "Scolarité",
    tx_registration: "Inscription",
    tx_book: "Manuel",
    tx_teacher_payout: "Paie Prof",
    tx_expense: "Dépense",
    tx_completed: "Validé",
    tx_pending: "En attente",
    btn_receipt_short: "Reçu",

    // Students & Profile
    students_title: "Registre des Élèves (Langues & Soutien)",
    students_count_sub: "{count} élève(s) affiché(s)",
    students_search_placeholder: "Rechercher nom, matricule, tél...",
    filter_all_tracks: "Toutes filières",
    filter_all_balances: "Tous soldes",
    filter_unpaid_only: "Impayés uniquement",
    filter_paid_only: "À jour",
    sort_recent: "Plus récents",
    sort_name: "Nom (A-Z)",
    sort_debt: "Reste à payer",
    btn_profile: "Profil",
    btn_qr_badge: "Badge QR",
    btn_attestation: "Attestation",
    btn_add_group: "+ Groupe",
    btn_pay: "Payer",
    status_uptodate: "À jour",
    remaining_prefix: "Reste {amount}",
    no_group: "Aucun groupe",
    sessions_count_short: "{count} séances",
    tab_overview: "Aperçu & Infos",
    tab_enrollments: "Inscriptions & Groupes",
    tab_payments: "Paiements & Tranches",
    tab_attendance: "Présences & Assiduité",
    page_info: "Page {page} / {total}",
    btn_prev: "Précédent",
    btn_next: "Suivant",

    // Groups & Timetable
    timetable_title: "Emploi du temps hebdomadaire (Samedi → Vendredi)",
    timetable_subtitle: "Semaine scolaire algérienne — salles, enseignants et taux de remplissage",
    timetable_empty_day: "Aucune séance",
    groups_title: "Groupes & Emplois du temps",
    btn_new_group: "+ Nouveau Groupe",
    rooms_title: "Salles de cours",
    btn_new_room: "+ Salle",
    room_seats: "{count} places",

    // Attendance & Checkin
    checkin_title: "Contrôle d'accès & Pointage QR",
    checkin_help: "Scannez la carte QR de l'élève ou saisissez son matricule / nom (ex: DZ-2026-0001).",
    checkin_placeholder: "DZ-2026-0001 ou nom...",
    checkin_auto_group: "Groupe automatique (inscription active)",
    btn_checkin: "Valider Pointage",
    checkin_recent: "Derniers passages enregistrés",
    rollcall_title: "Appel rapide par groupe",
    rollcall_sub: "Présent, Absent, Retard ou Excusé en 1 clic",
    att_history_title: "Historique des présences",
    filter_all_statuses: "Tous statuts",
    att_present: "Présent",
    att_absent: "Absent",
    att_late: "Retard",
    att_excused: "Excusé",
    checkin_sessions_left: "Séances restantes :",
    checkin_notify_wa: "Notifier Parent (WhatsApp)",
    toast_already_checked: "Déjà pointé aujourd'hui",
    toast_checkin_saved: "Pointage enregistré !",
    toast_att_marked: "Statut de présence mis à jour",

    // Teachers
    teachers_dir_title: "Corps Enseignant & Rémunérations",
    teachers_dir_sub: "Cliquez sur un enseignant pour consulter son emploi du temps et son historique de paie",
    teachers_search_placeholder: "Rechercher enseignant ou matière...",
    btn_new_teacher: "+ Nouvel Enseignant",
    btn_settle: "Régler",
    payout_pct: "{rate}% des recettes",
    payout_session: "{amount} / séance",
    payout_hour: "{amount} / heure",
    payout_fixed: "Fixe {amount}",
    tab_t_groups: "Groupes & Horaires",
    tab_t_sessions: "Séances assurées",
    tab_t_payouts: "Historique Paiements",

    // Programs
    programs_page_title: "Niveaux, Langues & Programmes Pédagogiques",
    programs_page_sub: "Filières CEFR (Langues), Soutien Scolaire (BEM / BAC) et Formations",
    btn_new_program: "+ Programme",
    bm_monthly: "Mensuel (4 séances)",
    bm_package: "Carnet de séances",
    bm_module: "Session / Niveau complet",

    // Finance
    ftab_payroll: "Paie Enseignants",
    ftab_transactions: "Reçus & Encaissements",
    ftab_unpaid: "Impayés & Relances",
    ftab_expenses: "Dépenses",
    btn_new_expense: "+ Dépense",
    btn_receipt_80: "Reçu 80mm",
    fin_monthly_rev: "Recettes du mois",
    fin_monthly_exp: "Dépenses du mois",

    // Leads
    leads_title: "Prospects CRM & Tests de Niveau",
    leads_sub: "Suivi des demandes entrantes (Facebook, Instagram, WhatsApp) jusqu'à l'inscription",
    btn_new_lead: "+ Nouveau Prospect",
    btn_level_test: "Test Niveau",
    btn_convert_student: "Convertir Élève",
    lead_converted: "Converti",
    lead_status_new: "Nouveau",
    lead_status_test_scheduled: "Test planifié",
    lead_status_trial_done: "Essai effectué",
    lead_status_converted: "Converti",
    lead_status_lost: "Perdu",

    // Settings
    settings_title: "Paramètres de l'Institut (Algérie)",
    stab_institute: "Établissement & Identité",
    stab_academic: "Langue & Scolarité",
    stab_roles: "Utilisateurs & Rôles",
    set_name_fr: "Nom de l'école (FR)",
    set_name_ar: "اسم المؤسسة (AR)",
    set_wilaya: "Wilaya (58 Wilayas)",
    set_commune: "Commune",
    set_address: "Adresse complète",
    set_phone: "Téléphone",
    set_email: "Email",
    set_reg_fee: "Frais d'inscription par défaut (DA)",
    set_rc: "Registre de Commerce (RC)",
    set_nif: "NIF",
    set_agrement: "N° Agrément",
    btn_save_settings: "Enregistrer les paramètres",
    set_lang_pref_title: "Langue de l'interface",
    set_lang_pref_desc: "Basculez instantanément entre le Français (LTR) et l'Arabe (RTL) sur toute la plateforme.",
    btn_switch_lang_now: "Changer de langue (FR / العربية)",
    set_currency_title: "Devise & Facturation DZ",
    set_currency_desc: "Devise officielle : Dinar Algérien (DZD / DA). Modes supportés : Espèces, BaridiMob, CIB/Edahabia et CCP.",

    // Columns & common
    col_code: "Code",
    col_matricule: "Matricule",
    col_student: "Élève",
    col_group: "Groupe",
    col_groups: "Groupes actifs",
    col_program: "Programme",
    col_category: "Catégorie",
    col_level: "Niveau",
    col_billing_mode: "Mode facturation",
    col_teacher: "Enseignant",
    col_room: "Salle",
    col_room_capacity: "Capacité",
    col_equipment: "Équipements",
    col_schedule: "Horaire",
    col_capacity: "Effectif",
    col_price: "Tarif (DA)",
    col_remaining: "Reste (DA)",
    col_paid: "Payé (DA)",
    col_balance: "Solde (DA)",
    col_track: "Filière / Niveau",
    col_phone: "Parent / Tél",
    col_specialty: "Spécialité",
    col_payout_model: "Modèle de Paie",
    col_group_revenue: "Recettes Groupes",
    col_sessions: "Séances",
    col_earned: "Dû Calculé",
    col_already_paid: "Déjà Versé",
    col_balance_due: "Reste à Payer",
    col_receipt_no: "N° Reçu",
    col_amount: "Montant (DA)",
    col_method: "Mode",
    col_label: "Libellé",
    col_date: "Date",
    col_name: "Nom",
    col_telephone: "Téléphone",
    col_source: "Source",
    col_interest: "Intérêt",
    col_status: "Statut",
    col_score_level: "Score / Niveau",
    col_actions: "Actions",
    col_role: "Rôle",
    col_scope: "Périmètre d'accès",
    status_active: "Actif",

    track_langues: "Langues",
    track_soutien: "Soutien",
    track_both: "Langues + Soutien",
    track_formation: "Formation",

    method_cash: "Espèces",
    method_cash_full: "Espèces (Caisse)",
    method_baridimob: "BaridiMob",
    method_cib: "CIB / Edahabia",
    method_ccp: "CCP / Virement",

    btn_collect: "Encaisser",
    btn_collect_amount: "Encaisser {amount}",
    btn_whatsapp: "WhatsApp",
    empty_unpaid: "Aucun impayé en attente.",
    empty_payments: "Aucun paiement enregistré.",
    empty_groups: "Aucun groupe configuré.",
    empty_students: "Aucun élève trouvé.",
    empty_attendance: "Aucun enregistrement de présence.",
    empty_teachers: "Aucun enseignant enregistré.",
    empty_programs: "Aucun programme trouvé.",
    empty_rooms: "Aucune salle configurée.",
    empty_expenses: "Aucune dépense enregistrée.",
    empty_leads: "Aucun prospect enregistré.",
    empty_search: "Aucun résultat.",
    wa_reminder_msg: "Salam {name}, rappel de l'école {school} : il reste {amount} pour le groupe {group}. Merci.",
    wa_checkin_msg: "Bonjour, {name} a bien pointé en séance ({group}) aujourd'hui.",

    // Modals & forms
    modal_new_student: "Nouvel Élève (Langues & Soutien)",
    modal_enroll: "Inscrire l'élève à un groupe",
    modal_payment: "Encaisser un Paiement / Tranche (DZD)",
    modal_qr_badge: "Carte Élève QR — {name}",
    modal_attestation: "Attestation d'Inscription — {name}",
    modal_receipt: "Reçu 80mm — {receipt}",
    modal_payout: "Régler Enseignant — {name}",
    modal_lead_test: "Enregistrer Test de Niveau",
    modal_new_group: "Créer un Groupe (avec détection de conflits)",
    modal_new_program: "Nouveau Programme (Langues / Soutien)",
    modal_new_room: "Nouvelle Salle",
    modal_new_teacher: "Nouvel Enseignant",
    modal_new_expense: "Enregistrer une Dépense",
    modal_new_lead: "Nouveau Prospect",
    lbl_fullname_fr: "Nom complet (FR) *",
    lbl_fullname_ar: "الاسم الكامل (AR)",
    lbl_track: "Filière",
    opt_track_langues: "École de Langues",
    opt_track_soutien: "Cours de Soutien",
    opt_track_both: "Langues + Soutien",
    opt_cat_formation: "Formation Pro",
    lbl_school_level: "Niveau scolaire / Statut",
    lbl_cefr_level: "Niveau langue (CEFR)",
    lbl_student_phone: "Téléphone élève",
    lbl_parent_name: "Nom du parent",
    lbl_parent_phone: "Tél Parent (WhatsApp)",
    lbl_wilaya: "Wilaya",
    lbl_commune: "Commune",
    btn_create_student_qr: "Créer Élève + Matricule QR",
    lbl_group_req: "Groupe *",
    lbl_discount: "Remise / Fratrie (DA)",
    lbl_discount_reason: "Motif remise",
    ph_discount_reason: "Tarif fratrie, double inscription...",
    btn_validate_enroll: "Valider Inscription",
    lbl_pay_type: "Type",
    opt_pay_tuition: "Scolarité / Tranche",
    opt_pay_reg: "Frais d'inscription",
    opt_pay_book: "Manuel / Polycopié",
    lbl_amount_req: "Montant (DA) *",
    lbl_pay_method: "Mode de paiement",
    lbl_pay_ref: "Référence (si BaridiMob/CIB)",
    lbl_pay_period: "Libellé / Période",
    val_default_period: "Mensualité / Tranche",
    btn_collect_receipt: "Encaisser & Générer Reçu",
    lbl_period: "Période",
    val_default_payout_period: "Règlement Décembre 2026",
    lbl_amount_paid: "Montant versé (DA)",
    lbl_notes: "Notes",
    btn_confirm_payout: "Confirmer Paiement Prof",
    lbl_test_score: "Score du test",
    lbl_rec_level: "Niveau recommandé",
    btn_update: "Mettre à jour",
    lbl_group_code: "Code Groupe *",
    lbl_group_name: "Nom du Groupe *",
    lbl_days: "Jours",
    lbl_start_time: "Début",
    lbl_end_time: "Fin",
    lbl_max_cap: "Capacité Max",
    btn_create_group: "Créer le Groupe",
    lbl_level_track: "Niveau / Filière",
    lbl_prog_name_fr: "Nom Programme (FR)",
    lbl_prog_name_ar: "اسم البرنامج (AR)",
    lbl_default_price: "Tarif par défaut (DA)",
    lbl_sessions_cycle: "Séances / Cycle",
    btn_save_program: "Enregistrer Programme",
    lbl_room_name: "Nom de la salle",
    lbl_capacity: "Capacité",
    lbl_equipment: "Équipements",
    val_default_equipment: "Tableau blanc, Climatisation",
    btn_add_room: "Ajouter Salle",
    lbl_fullname: "Nom complet",
    lbl_payout_model: "Modèle de Paie",
    opt_model_pct: "Pourcentage des recettes (%)",
    opt_model_session: "Par séance (DA)",
    opt_model_hour: "Par heure (DA)",
    opt_model_fixed: "Salaire fixe mensuel (DA)",
    lbl_rate: "Taux (% ou DA)",
    btn_add_teacher: "Ajouter Enseignant",
    opt_exp_supplies: "Fournitures / Impressions",
    opt_exp_rent: "Loyer",
    opt_exp_bills: "Électricité / Internet",
    opt_exp_ads: "Publicité Facebook / Insta",
    opt_exp_other: "Autre",
    btn_save_expense: "Enregistrer Dépense",
    opt_src_visit: "Visite sur place",
    lbl_interested_in: "Intéressé par",
    btn_add_lead: "Ajouter Prospect",
    btn_print_card: "Imprimer Carte Élève",
    btn_print_receipt: "Imprimer Ticket 80mm",
    btn_print_attestation: "Imprimer Attestation",
    receipt_no_lbl: "REÇU N° :",
    receipt_date_lbl: "Date :",
    receipt_student_lbl: "Élève :",
    receipt_obj_lbl: "Objet :",
    receipt_mode_lbl: "Mode :",
    receipt_paid_lbl: "MONTANT PAYÉ :",
    receipt_rem_lbl: "Reste à payer :",
    receipt_thanks: "Merci pour votre confiance — شكراً لثقتكم",
    att_doc_title: "ATTESTATION D'INSCRIPTION & DE NIVEAU — شهادة تسجيل ومستوى",
    att_certify: "La direction de l'établissement certifie que l'apprenant(e) :",
    att_matricule: "Matricule :",
    att_track: "Filière :",
    att_level: "Niveau scolaire / Langue :",
    att_wilaya: "Wilaya / Commune :",
    att_enrolled_in: "Est régulièrement inscrit(e) dans les groupes suivants :",
    att_delivered: "Fait pour servir et valoir ce que de droit.",
    att_stamp: "Signature & Cachet de la Direction",
    notif_unpaid: "{count} tranche(s) impayée(s) ({amount})",
    notif_teachers: "Reste à régler aux enseignants : {amount}",
    notif_leads: "{count} prospect(s) en attente de test/inscription",
    notif_none: "Aucune alerte urgente.",
    toast_student_created: "Élève créé : {matricule}",
    toast_enroll_saved: "Inscription enregistrée !",
    toast_receipt_paid: "Reçu {receipt} encaissé",
    toast_payout_saved: "Versement enseignant enregistré",
    toast_lead_updated: "Prospect mis à jour",
    toast_lead_converted: "Converti en élève : {matricule}",
    toast_group_created: "Groupe créé sans conflit !",
    toast_program_added: "Programme ajouté",
    toast_room_added: "Salle ajoutée",
    toast_teacher_added: "Enseignant ajouté",
    toast_expense_saved: "Dépense enregistrée",
    toast_lead_added: "Prospect ajouté",
    toast_settings_saved: "Paramètres sauvegardés !",
  },
  ar: {
    brand_sub: "اللغات والدعم المدرسي",
    currency_tag: "العملة: دج",
    toggle_sidebar: "طي / توسيع القائمة",
    toggle_lang_title: "تغيير اللغة (FR / العربية)",
    notifications_title: "التنبيهات",
    global_search_placeholder: "ابحث عن تلميذ، أستاذ، فوج... (/)",
    nav_grp_overview: "نظرة عامة",
    nav_grp_academic: "الشؤون البيداغوجية",
    nav_grp_finance: "المالية والتسجيل",
    nav_grp_admin: "الإدارة",
    nav_dashboard: "لوحة القيادة",
    nav_students: "التلاميذ والتسجيلات",
    nav_groups: "الأفواج والجدول الزمني",
    nav_checkin: "الحضور والغياب QR",
    nav_teachers: "الأساتذة",
    nav_programs: "المستويات والبرامج",
    nav_finance: "الصندوق والأجور",
    nav_leads: "المهتمون واختبار المستوى",
    nav_settings: "إعدادات المؤسسة",
    btn_new_student: "+ تلميذ جديد",
    btn_view_all: "عرض الكل",
    btn_manage_schedule: "إدارة الجدول",
    btn_back: "رجوع",

    role_director: "الإدارة العامة",
    role_director_short: "الإدارة",
    role_reception: "الاستقبال والتسجيل",
    role_reception_short: "الاستقبال",
    role_accounting: "المحاسبة",
    role_accounting_short: "المحاسبة",
    role_director_scope: "صلاحيات كاملة: الصندوق، أجور الأساتذة، الإعدادات، التلاميذ والأفواج",
    role_reception_scope: "التسجيلات، مسح QR، تحصيل الأقساط، وصولات 80 مم، المهتمون",
    role_accounting_scope: "الرصيد الصافي، المصاريف، متابعة الديون، تسوية مستحقات الأساتذة",
    switch_role_head: "تغيير الحساب النشط",

    // Dashboard (Financial Workspace)
    kpi_net_cashbox: "الرصيد الحالي للصندوق",
    kpi_net_sub: "السيولة المتوفرة حالياً",
    kpi_total_rev: "إجمالي المداخيل",
    kpi_today_sub: "اليوم: {today} • الشهر: {month}",
    kpi_expenses: "المصاريف",
    kpi_expenses_sub: "مصاريف الشهر: {month}",
    kpi_unpaid: "المستحقات غير المدفوعة",
    kpi_unpaid_sub: "{count} قسط قيد الانتظار",
    kpi_teacher_due: "مستحقات الأساتذة",
    kpi_teachers_sub: "{count} أستاذ نشط",
    kpi_students_groups: "إجمالي التلاميذ والتسجيلات",
    kpi_students_val: "{total} تلميذ • {enr} تسجيل",
    kpi_students_sub: "{groups} أفواج • الحضور {att}%",
    kpi_attendance_rate: "نسبة الحضور",
    kpi_att_sub: "{total} عملية تسجيل حضور",
    dash_chart_title: "الخزينة والتدفق المالي (7 أيام)",
    dash_chart_sub: "المداخيل الشهرية، المصاريف والرصيد اليومي بالدينار",
    chart_revenue: "المداخيل",
    chart_expenses: "المصاريف",
    fin_net_month: "صافي الشهر",
    dash_methods_title: "توزيع المداخيل حسب وسيلة الدفع",
    dash_payroll_debt_head: "مؤشرات أجور الأساتذة والتحصيل",
    fin_payroll_ratio: "نسبة تسوية أجور الأساتذة",
    fin_collection_ratio: "نسبة تحصيل مستحقات التلاميذ",
    dash_tx_title: "أحدث المعاملات المالية",
    dash_tx_sub: "مدفوعات التلاميذ، مستحقات الأساتذة ومصاريف الصندوق",
    dash_unpaid_title: "الأقساط والمستحقات غير المدفوعة",
    dash_recent_payments: "آخر الوصولات المسجلة",
    dash_schedule_title: "الأفواج النشطة والجدول الزمني",
    col_tx_id: "رقم المعاملة",
    col_tx_party: "التلميذ / الأستاذ",
    col_tx_type: "النوع",
    col_installment_info: "القسط",
    tx_tuition: "رسوم التمدرس",
    tx_registration: "رسوم التسجيل",
    tx_book: "كتب ومطبوعات",
    tx_teacher_payout: "أجر أستاذ",
    tx_expense: "مصروف",
    tx_completed: "مكتمل",
    tx_pending: "معلق",
    btn_receipt_short: "وصل",

    // Students & Profile
    students_title: "سجل التلاميذ (اللغات والدعم)",
    students_count_sub: "{count} تلميذ معروض",
    students_search_placeholder: "ابحث بالاسم، الرقم التسلسلي، الهاتف...",
    filter_all_tracks: "كل المسارات",
    filter_all_balances: "كل الأرصدة",
    filter_unpaid_only: "المتأخرون فقط",
    filter_paid_only: "مسدد بالكامل",
    sort_recent: "الأحدث",
    sort_name: "الاسم (أ-ي)",
    sort_debt: "أعلى مستحقات",
    btn_profile: "الملف",
    btn_qr_badge: "بطاقة QR",
    btn_attestation: "شهادة",
    btn_add_group: "+ فوج",
    btn_pay: "دفع",
    status_uptodate: "مسدد",
    remaining_prefix: "المتبقي {amount}",
    no_group: "بدون فوج",
    sessions_count_short: "{count} حصص",
    tab_overview: "نظرة عامة والبيانات",
    tab_enrollments: "التسجيلات والأفواج",
    tab_payments: "المدفوعات والأقساط",
    tab_attendance: "سجل الحضور والغياب",
    page_info: "صفحة {page} / {total}",
    btn_prev: "السابق",
    btn_next: "التالي",

    // Groups & Timetable
    timetable_title: "الجدول الأسبوعي للدروس (السبت ← الجمعة)",
    timetable_subtitle: "الأسبوع المدرسي الجزائري — القاعات والأساتذة ونسبة الامتلاء",
    timetable_empty_day: "لا توجد حصص",
    groups_title: "الأفواج والجدول الزمني",
    btn_new_group: "+ فوج جديد",
    rooms_title: "قاعات التدريس",
    btn_new_room: "+ قاعة",
    room_seats: "{count} مقعد",

    // Attendance & Checkin
    checkin_title: "مراقبة الدخول وتسجيل الحضور QR",
    checkin_help: "امسح بطاقة التلميذ أو أدخل الرقم التسلسلي / الاسم (مثال: DZ-2026-0001).",
    checkin_placeholder: "DZ-2026-0001 أو الاسم...",
    checkin_auto_group: "فوج تلقائي (التسجيل النشط)",
    btn_checkin: "تسجيل الحضور",
    checkin_recent: "آخر عمليات الدخول",
    rollcall_title: "النداء السريع حسب الفوج",
    rollcall_sub: "تسجيل حاضر، غائب، متأخر أو مبرر بنقرة واحدة",
    att_history_title: "سجل الحضور والغياب",
    filter_all_statuses: "كل الحالات",
    att_present: "حاضر",
    att_absent: "غائب",
    att_late: "متأخر",
    att_excused: "مبرر",
    checkin_sessions_left: "الحصص المتبقية:",
    checkin_notify_wa: "إشعار الولي (واتساب)",
    toast_already_checked: "تم تسجيل الحضور مسبقاً اليوم",
    toast_checkin_saved: "تم تسجيل الحضور بنجاح!",
    toast_att_marked: "تم تحديث حالة الحضور",

    // Teachers
    teachers_dir_title: "هيئة التدريس والأجور",
    teachers_dir_sub: "اضغط على أي أستاذ لعرض جدوله الزمني وسجل مستحقاته",
    teachers_search_placeholder: "ابحث عن أستاذ أو مادة...",
    btn_new_teacher: "+ أستاذ جديد",
    btn_settle: "تسوية",
    payout_pct: "{rate}% من المداخيل",
    payout_session: "{amount} / حصة",
    payout_hour: "{amount} / ساعة",
    payout_fixed: "ثابت {amount}",
    tab_t_groups: "الأفواج والتوقيت",
    tab_t_sessions: "الحصص المنجزة",
    tab_t_payouts: "سجل المستحقات",

    // Programs
    programs_page_title: "المستويات واللغات والبرامج البيداغوجية",
    programs_page_sub: "مسارات اللغات CEFR، الدعم المدرسي (BEM / BAC) والتكوينات",
    btn_new_program: "+ برنامج",
    bm_monthly: "شهري (4 حصص)",
    bm_package: "رصيد حصص",
    bm_module: "دورة / مستوى كامل",

    // Finance
    ftab_payroll: "أجور الأساتذة",
    ftab_transactions: "الوصولات والمداخيل",
    ftab_unpaid: "الديون والمتابعة",
    ftab_expenses: "المصاريف",
    btn_new_expense: "+ مصروف",
    btn_receipt_80: "وصل 80 مم",
    fin_monthly_rev: "مداخيل الشهر",
    fin_monthly_exp: "مصاريف الشهر",

    // Leads
    leads_title: "إدارة المهتمين واختبارات المستوى",
    leads_sub: "متابعة طلبات التسجيل (فيسبوك، إنستغرام، واتساب) حتى الترسيم",
    btn_new_lead: "+ مهتم جديد",
    btn_level_test: "اختبار المستوى",
    btn_convert_student: "تحويل لتلميذ",
    lead_converted: "تم التحويل",
    lead_status_new: "جديد",
    lead_status_test_scheduled: "اختبار مبرمج",
    lead_status_trial_done: "حصة تجريبية",
    lead_status_converted: "تم التحويل",
    lead_status_lost: "ملغى",

    // Settings
    settings_title: "إعدادات المؤسسة (الجزائر)",
    stab_institute: "المؤسسة والهوية",
    stab_academic: "اللغة والتمدرس",
    stab_roles: "المستخدمون والصلاحيات",
    set_name_fr: "اسم المؤسسة (FR)",
    set_name_ar: "اسم المؤسسة (AR)",
    set_wilaya: "الولاية (58 ولاية)",
    set_commune: "البلدية",
    set_address: "العنوان الكامل",
    set_phone: "الهاتف",
    set_email: "البريد الإلكتروني",
    set_reg_fee: "رسوم التسجيل الافتراضية (دج)",
    set_rc: "السجل التجاري (RC)",
    set_nif: "الرقم الجبائي (NIF)",
    set_agrement: "رقم الاعتماد",
    btn_save_settings: "حفظ الإعدادات",
    set_lang_pref_title: "لغة الواجهة",
    set_lang_pref_desc: "التبديل الفوري بين العربية (RTL) والفرنسية (LTR) في كامل النظام.",
    btn_switch_lang_now: "تغيير اللغة (FR / العربية)",
    set_currency_title: "العملة والفوترة (الجزائر)",
    set_currency_desc: "العملة الرسمية: الدينار الجزائري (دج). الوسائل المدعومة: نقداً، بريدي موب، الذهبية/CIB و CCP.",

    // Columns & common
    col_code: "الرمز",
    col_matricule: "الرقم التسلسلي",
    col_student: "التلميذ",
    col_group: "الفوج",
    col_groups: "الأفواج النشطة",
    col_program: "البرنامج",
    col_category: "الفئة",
    col_level: "المستوى",
    col_billing_mode: "نمط الدفع",
    col_teacher: "الأستاذ",
    col_room: "القاعة",
    col_room_capacity: "الاستيعاب",
    col_equipment: "التجهيزات",
    col_schedule: "التوقيت",
    col_capacity: "التعداد",
    col_price: "التسعيرة (دج)",
    col_remaining: "المتبقي (دج)",
    col_paid: "المدفوع (دج)",
    col_balance: "الرصيد (دج)",
    col_track: "المسار / المستوى",
    col_phone: "الولي / الهاتف",
    col_specialty: "التخصص",
    col_payout_model: "نظام الأجر",
    col_group_revenue: "مداخيل الأفواج",
    col_sessions: "الحصص",
    col_earned: "المستحق",
    col_already_paid: "المدفوع",
    col_balance_due: "المتبقي للدفع",
    col_receipt_no: "رقم الوصل",
    col_amount: "المبلغ (دج)",
    col_method: "الوسيلة",
    col_label: "البيان",
    col_date: "التاريخ",
    col_name: "الاسم",
    col_telephone: "الهاتف",
    col_source: "المصدر",
    col_interest: "الاهتمام",
    col_status: "الحالة",
    col_score_level: "النتيجة / المستوى",
    col_actions: "إجراءات",
    col_role: "الدور",
    col_scope: "الصلاحيات",
    status_active: "نشط",

    track_langues: "لغات",
    track_soutien: "دعم مدرسي",
    track_both: "لغات + دعم",
    track_formation: "تكوين",

    method_cash: "نقداً",
    method_cash_full: "نقداً (الصندوق)",
    method_baridimob: "بريدي موب",
    method_cib: "CIB / الذهبية",
    method_ccp: "CCP / تحويل",

    btn_collect: "تحصيل",
    btn_collect_amount: "تحصيل {amount}",
    btn_whatsapp: "واتساب",
    empty_unpaid: "لا توجد مستحقات غير مدفوعة.",
    empty_payments: "لا توجد مدفوعات مسجلة.",
    empty_groups: "لا توجد أفواج مبرمجة.",
    empty_students: "لم يتم العثور على أي تلميذ.",
    empty_attendance: "لا توجد سجلات حضور.",
    empty_teachers: "لا يوجد أساتذة مسجلون.",
    empty_programs: "لا توجد برامج.",
    empty_rooms: "لا توجد قاعات.",
    empty_expenses: "لا توجد مصاريف مسجلة.",
    empty_leads: "لا يوجد مهتمون مسجلون.",
    empty_search: "لا توجد نتائج.",
    wa_reminder_msg: "السلام عليكم {name}، تذكير من {school}: يتبقى مبلغ {amount} لفوج {group}. شكراً.",
    wa_checkin_msg: "مرحباً، تم تسجيل حضور {name} في حصة ({group}) اليوم.",

    // Modals & forms
    modal_new_student: "تلميذ جديد (لغات ودعم)",
    modal_enroll: "تسجيل التلميذ في فوج",
    modal_payment: "تحصيل دفعة / قسط (دج)",
    modal_qr_badge: "بطاقة التلميذ QR — {name}",
    modal_attestation: "شهادة تسجيل ومستوى — {name}",
    modal_receipt: "وصل دفع 80 مم — {receipt}",
    modal_payout: "تسوية مستحقات الأستاذ — {name}",
    modal_lead_test: "تسجيل اختبار المستوى",
    modal_new_group: "إنشاء فوج جديد (مع كشف التعارضات)",
    modal_new_program: "برنامج جديد (لغات / دعم)",
    modal_new_room: "قاعة جديدة",
    modal_new_teacher: "أستاذ جديد",
    modal_new_expense: "تسجيل مصروف",
    modal_new_lead: "مهتم جديد",
    lbl_fullname_fr: "الاسم بالفرنسية *",
    lbl_fullname_ar: "الاسم الكامل (عربي)",
    lbl_track: "المسار",
    opt_track_langues: "مدرسة لغات",
    opt_track_soutien: "دروس الدعم",
    opt_track_both: "لغات + دعم",
    opt_cat_formation: "تكوين مهني",
    lbl_school_level: "المستوى الدراسي / الصفة",
    lbl_cefr_level: "مستوى اللغة (CEFR)",
    lbl_student_phone: "هاتف التلميذ",
    lbl_parent_name: "اسم الولي",
    lbl_parent_phone: "هاتف الولي (واتساب)",
    lbl_wilaya: "الولاية",
    lbl_commune: "البلدية",
    btn_create_student_qr: "إنشاء التلميذ + رمز QR",
    lbl_group_req: "الفوج *",
    lbl_discount: "تخفيض / إخوة (دج)",
    lbl_discount_reason: "سبب التخفيض",
    ph_discount_reason: "تخفيض الإخوة، تسجيل مزدوج...",
    btn_validate_enroll: "تأكيد التسجيل",
    lbl_pay_type: "النوع",
    opt_pay_tuition: "أقساط الدراسة",
    opt_pay_reg: "رسوم التسجيل",
    opt_pay_book: "كتب / مطبوعات",
    lbl_amount_req: "المبلغ (دج) *",
    lbl_pay_method: "وسيلة الدفع",
    lbl_pay_ref: "المرجع (بريدي موب / CIB)",
    lbl_pay_period: "البيان / الفترة",
    val_default_period: "قسط شهري / دفعة",
    btn_collect_receipt: "تحصيل وإصدار وصل",
    lbl_period: "الفترة",
    val_default_payout_period: "تسوية ديسمبر 2026",
    lbl_amount_paid: "المبلغ المدفوع (دج)",
    lbl_notes: "ملاحظات",
    btn_confirm_payout: "تأكيد الدفع للأستاذ",
    lbl_test_score: "نتيجة الاختبار",
    lbl_rec_level: "المستوى المقترح",
    btn_update: "تحديث",
    lbl_group_code: "رمز الفوج *",
    lbl_group_name: "اسم الفوج *",
    lbl_days: "الأيام",
    lbl_start_time: "البداية",
    lbl_end_time: "النهاية",
    lbl_max_cap: "الحد الأقصى للتلاميذ",
    btn_create_group: "إنشاء الفوج",
    lbl_level_track: "المستوى / الشعبة",
    lbl_prog_name_fr: "اسم البرنامج (FR)",
    lbl_prog_name_ar: "اسم البرنامج (عربي)",
    lbl_default_price: "التسعيرة الافتراضية (دج)",
    lbl_sessions_cycle: "الحصص / الدورة",
    btn_save_program: "حفظ البرنامج",
    lbl_room_name: "اسم القاعة",
    lbl_capacity: "السعة",
    lbl_equipment: "التجهيزات",
    val_default_equipment: "سبورة بيضاء، مكيف",
    btn_add_room: "إضافة القاعة",
    lbl_fullname: "الاسم الكامل",
    lbl_payout_model: "نظام الأجر",
    opt_model_pct: "نسبة من المداخيل (%)",
    opt_model_session: "بالحصة (دج)",
    opt_model_hour: "بالساعة (دج)",
    opt_model_fixed: "راتب شهري ثابت (دج)",
    lbl_rate: "النسبة (% أو دج)",
    btn_add_teacher: "إضافة الأستاذ",
    opt_exp_supplies: "مستلزمات / طباعة",
    opt_exp_rent: "إيجار",
    opt_exp_bills: "كهرباء / إنترنت",
    opt_exp_ads: "إعلانات فيسبوك / إنستغرام",
    opt_exp_other: "أخرى",
    btn_save_expense: "حفظ المصروف",
    opt_src_visit: "زيارة ميدانية",
    lbl_interested_in: "مهتم بـ",
    btn_add_lead: "إضافة المهتم",
    btn_print_card: "طباعة البطاقة",
    btn_print_receipt: "طباعة وصل 80 مم",
    btn_print_attestation: "طباعة الشهادة",
    receipt_no_lbl: "وصل رقم :",
    receipt_date_lbl: "التاريخ :",
    receipt_student_lbl: "التلميذ :",
    receipt_obj_lbl: "الموضوع :",
    receipt_mode_lbl: "الوسيلة :",
    receipt_paid_lbl: "المبلغ المدفوع :",
    receipt_rem_lbl: "المتبقي :",
    receipt_thanks: "شكراً لثقتكم — Merci pour votre confiance",
    att_doc_title: "شهادة تسجيل ومستوى — ATTESTATION D'INSCRIPTION",
    att_certify: "تشهد إدارة المؤسسة أن المتعلم(ة) :",
    att_matricule: "الرقم التسلسلي :",
    att_track: "المسار :",
    att_level: "المستوى الدراسي / اللغة :",
    att_wilaya: "الولاية / البلدية :",
    att_enrolled_in: "مسجل(ة) بصفة نظامية في الأفواج التالية :",
    att_delivered: "سلمت هذه الشهادة للاستظهار بها عند الحاجة.",
    att_stamp: "إمضاء وختم الإدارة",
    notif_unpaid: "{count} أقساط غير مدفوعة ({amount})",
    notif_teachers: "مستحقات الأساتذة المتبقية: {amount}",
    notif_leads: "{count} مهتمين في انتظار الاختبار أو التسجيل",
    notif_none: "لا توجد تنبيهات عاجلة.",
    toast_student_created: "تم إنشاء التلميذ: {matricule}",
    toast_enroll_saved: "تم تسجيل الفوج بنجاح!",
    toast_receipt_paid: "تم تحصيل الوصل {receipt}",
    toast_payout_saved: "تم تسجيل مستحقات الأستاذ",
    toast_lead_updated: "تم تحديث بيانات المهتم",
    toast_lead_converted: "تم التحويل إلى تلميذ: {matricule}",
    toast_group_created: "تم إنشاء الفوج دون تعارض!",
    toast_program_added: "تمت إضافة البرنامج",
    toast_room_added: "تمت إضافة القاعة",
    toast_teacher_added: "تمت إضافة الأستاذ",
    toast_expense_saved: "تم تسجيل المصروف",
    toast_lead_added: "تمت إضافة المهتم",
    toast_settings_saved: "تم حفظ الإعدادات!",
  },
};

const WEEK_DAYS = [
  { key: "sam", fr: "Samedi", ar: "السبت", tokens: ["sam", "samedi", "السبت"] },
  { key: "dim", fr: "Dimanche", ar: "الأحد", tokens: ["dim", "dimanche", "الأحد"] },
  { key: "lun", fr: "Lundi", ar: "الإثنين", tokens: ["lun", "lundi", "الإثنين"] },
  { key: "mar", fr: "Mardi", ar: "الثلاثاء", tokens: ["mar", "mardi", "الثلاثاء"] },
  { key: "mer", fr: "Mercredi", ar: "الأربعاء", tokens: ["mer", "mercredi", "الأربعاء"] },
  { key: "jeu", fr: "Jeudi", ar: "الخميس", tokens: ["jeu", "jeudi", "الخميس"] },
  { key: "ven", fr: "Vendredi", ar: "الجمعة", tokens: ["ven", "vendredi", "الجمعة"] },
];

const ROLES = [
  { id: "director", initials: "DR", nameFr: "Direction", nameAr: "الإدارة", labelKey: "role_director_short", roleKey: "role_director" },
  { id: "reception", initials: "RC", nameFr: "Samira (Accueil)", nameAr: "سميرة (الاستقبال)", labelKey: "role_reception_short", roleKey: "role_reception" },
  { id: "accounting", initials: "CP", nameFr: "Comptabilité", nameAr: "المحاسبة", labelKey: "role_accounting_short", roleKey: "role_accounting" },
];

const state = {
  lang: "fr",
  view: "dashboard",
  role: "director",
  settings: null,
  dashboardData: null,
  wilayas: [],
  groups: [],
  programs: [],
  rooms: [],
  teachers: [],
  students: [],
  payments: [],
  expenses: [],
  leads: [],
  attendanceData: null,
  activeStudentProfile: null,
  activeTeacherProfile: null,
  studentPage: 1,
  studentPageSize: 8,
  programFilterCat: "",
  financeSubTab: "payroll",
  settingsSubTab: "institute",
};

function t(key, vars = {}) {
  const dict = I18N[state.lang] || I18N.fr;
  let str = dict[key] ?? I18N.fr[key] ?? key;
  for (const [k, v] of Object.entries(vars)) {
    str = str.replaceAll(`{${k}}`, String(v));
  }
  return str;
}

function esc(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmtDZD(n) {
  const num = Number(n || 0).toLocaleString("fr-FR");
  return state.lang === "ar" ? `${num} دج` : `${num} DA`;
}

function fmtAmtHtml(n) {
  return `<span class="amt">${esc(fmtDZD(n))}</span>`;
}

function ltr(str) {
  return `<span class="bidi-ltr">${esc(str)}</span>`;
}

function txTypeLabel(txType) {
  const map = {
    tuition: "tx_tuition",
    registration: "tx_registration",
    book: "tx_book",
    teacher_payout: "tx_teacher_payout",
    expense: "tx_expense",
  };
  return t(map[txType] || "tx_tuition");
}

function initials(name) {
  const parts = String(name || "?").trim().split(/\s+/);
  return parts.slice(0, 2).map((p) => p[0] || "").join("").toUpperCase() || "AL";
}

function trackLabel(track) {
  if (track === "langues") return t("track_langues");
  if (track === "soutien") return t("track_soutien");
  if (track === "both") return t("track_both");
  if (track === "formation") return t("track_formation");
  return track || "-";
}

function methodLabel(method, full = false) {
  if (method === "cash") return full ? t("method_cash_full") : t("method_cash");
  if (method === "baridimob") return t("method_baridimob");
  if (method === "cib") return t("method_cib");
  if (method === "ccp") return t("method_ccp");
  return String(method || "cash").toUpperCase();
}

function renderMethodBadge(method) {
  const m = String(method || "cash").toLowerCase();
  return `<span class="method-badge m-${esc(m)}">${esc(methodLabel(m))}</span>`;
}

function attBadge(status) {
  if (status === "present") return `<span class="badge badge-green">${esc(t("att_present"))}</span>`;
  if (status === "late") return `<span class="badge badge-amber">${esc(t("att_late"))}</span>`;
  if (status === "absent") return `<span class="badge badge-red">${esc(t("att_absent"))}</span>`;
  return `<span class="badge badge-blue">${esc(t("att_excused"))}</span>`;
}

function renderCapacityBar(enrolled, max) {
  const safeMax = Math.max(1, Number(max || 1));
  const safeEnrolled = Math.max(0, Number(enrolled || 0));
  const pct = Math.min(100, Math.round((safeEnrolled / safeMax) * 100));
  const fillCls = pct >= 100 ? "is-full" : pct >= 80 ? "is-high" : "";
  return `
    <div class="cap-cell">
      <div class="cap-meta">
        <span>${safeEnrolled} / ${safeMax}</span>
        <span class="cap-pct">${pct}%</span>
      </div>
      <div class="cap-bar-track"><div class="cap-bar-fill ${fillCls}" style="width:${pct}%"></div></div>
    </div>`;
}

function kpiIcon(kind) {
  const icons = {
    wallet: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1"/><path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4"/></svg>`,
    trend: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>`,
    alert: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
    briefcase: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg>`,
    users: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  };
  return icons[kind] || icons.wallet;
}

function showToast(msg, isError = false) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.className = `toast ${isError ? "error" : ""}`;
  setTimeout(() => el.classList.add("hidden"), 3400);
}

async function api(path, opts = {}) {
  const headers = { ...(opts.headers || {}) };
  if (opts.body && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  const res = await fetch(path, { ...opts, headers });
  if (!res.ok) {
    let msg = `Erreur ${res.status}`;
    try {
      const err = await res.json();
      msg = err.detail || msg;
    } catch (_) {}
    throw new Error(msg);
  }
  return res.json();
}

function applyRoleUI() {
  const r = ROLES.find((x) => x.id === state.role) || ROLES[0];
  document.getElementById("sidebarUserAvatar").textContent = r.initials;
  document.getElementById("sidebarUserName").textContent = state.lang === "ar" ? r.nameAr : r.nameFr;
  document.getElementById("sidebarUserRole").textContent = t(r.roleKey);
  document.getElementById("topUserAvatar").textContent = r.initials;
  document.getElementById("topUserRoleLabel").textContent = t(r.labelKey);
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.getAttribute("data-i18n"));
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder")));
  });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => {
    el.setAttribute("title", t(el.getAttribute("data-i18n-title")));
  });

  const navView = state.view === "student-profile" ? "students" : state.view === "teacher-profile" ? "teachers" : state.view;
  const activeNav = document.querySelector(`.nav-item[data-view="${navView}"] .nav-label`);
  if (activeNav) {
    document.getElementById("pageTitle").textContent = activeNav.textContent;
    document.getElementById("breadcrumbCurrent").textContent = activeNav.textContent;
  }
  if (state.settings) {
    const schoolTitle = state.lang === "ar" ? state.settings.name_ar : state.settings.name_fr;
    document.getElementById("sidebarSchoolName").textContent = schoolTitle;
    document.getElementById("breadcrumbRoot").textContent = schoolTitle;
  }
  const langLabel = document.getElementById("langToggleLabel");
  if (langLabel) {
    langLabel.textContent = state.lang === "ar" ? "العربية / FR" : "FR / العربية";
  }
  applyRoleUI();
}

function renderActiveViewFromCache() {
  if (state.view === "dashboard" && state.dashboardData) return renderDashboard(state.dashboardData);
  if (state.view === "students" && state.students.length) return renderStudentsTable();
  if (state.view === "student-profile" && state.activeStudentProfile) return renderStudentProfile(state.activeStudentProfile);
  if (state.view === "groups" && state.groups.length) return renderGroupsView();
  if (state.view === "checkin" && state.attendanceData) return renderCheckinView();
  if (state.view === "teachers" && state.teachers.length) return renderTeachersDirectory();
  if (state.view === "teacher-profile" && state.activeTeacherProfile) return renderTeacherProfile(state.activeTeacherProfile);
  if (state.view === "programs" && state.programs.length) return renderProgramsTable();
  if (state.view === "finance" && state.teachers.length) return renderFinanceView();
  if (state.view === "leads" && state.leads.length) return renderLeadsTable();
}

window.switchView = function (view) {
  state.view = view;
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  document.getElementById(`view-${view}`).classList.add("active");
  const navKey = view === "student-profile" ? "students" : view === "teacher-profile" ? "teachers" : view;
  document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));
  const targetNav = document.querySelector(`.nav-item[data-view="${navKey}"]`);
  if (targetNav) targetNav.classList.add("active");
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.add("hidden");
  applyLanguage();
  refreshCurrentView();
};

async function refreshCurrentView() {
  try {
    if (state.view === "dashboard") await loadDashboard();
    if (state.view === "students") await loadStudents();
    if (state.view === "groups") await loadGroupsView();
    if (state.view === "checkin") await loadCheckinView();
    if (state.view === "teachers") await loadTeachersDirectory();
    if (state.view === "programs") await loadProgramsView();
    if (state.view === "finance") await loadFinance();
    if (state.view === "leads") await loadLeads();
    if (state.view === "settings") await loadSettings();
  } catch (err) {
    showToast(err.message, true);
  }
}

async function loadBootstrap() {
  const [settings, wilayas] = await Promise.all([api("/api/settings"), api("/api/wilayas")]);
  state.settings = settings;
  state.wilayas = wilayas;
  document.getElementById("sidebarWilaya").textContent = settings.wilaya;
}

// ---------- A. EXECUTIVE DASHBOARD ----------

async function loadDashboard() {
  const data = await api("/api/dashboard");
  state.dashboardData = data;
  renderDashboard(data);
  renderNotifications(data);
}

function renderNotifications(data) {
  const k = data.kpis;
  const items = [];
  if (k.unpaid_count > 0) {
    items.push({ text: t("notif_unpaid", { count: k.unpaid_count, amount: fmtDZD(k.total_unpaid_dzd) }), view: "finance" });
  }
  if (k.total_teacher_due_dzd > 0) {
    items.push({ text: t("notif_teachers", { amount: fmtDZD(k.total_teacher_due_dzd) }), view: "teachers" });
  }
  if (k.leads_open > 0) {
    items.push({ text: t("notif_leads", { count: k.leads_open }), view: "leads" });
  }
  const badge = document.getElementById("notifBadge");
  if (items.length > 0) {
    badge.textContent = items.length;
    badge.classList.remove("hidden");
  } else {
    badge.classList.add("hidden");
  }
  document.getElementById("notifPopover").innerHTML =
    items.length === 0
      ? `<div class="empty-cell">${esc(t("notif_none"))}</div>`
      : items
          .map(
            (it) => `<button type="button" class="popover-item" onclick="switchView('${it.view}');document.getElementById('notifPopover').classList.add('hidden');">
              <span>${esc(it.text)}</span>
              <span class="badge badge-slate">→</span>
            </button>`
          )
          .join("");
}

window.showChartTooltip = function (ev, label, rev, exp) {
  const wrap = document.getElementById("revenueChartBox");
  let tip = document.getElementById("chartTooltip");
  if (!tip) {
    tip = document.createElement("div");
    tip.id = "chartTooltip";
    tip.className = "chart-tooltip";
    wrap.appendChild(tip);
  }
  const rect = wrap.getBoundingClientRect();
  tip.innerHTML = `<strong>${esc(label)}</strong><br>${esc(t("chart_revenue"))}: +${esc(fmtDZD(rev))}<br>${esc(t("chart_expenses"))}: -${esc(fmtDZD(exp))}`;
  tip.style.left = `${Math.max(8, Math.min(rect.width - 165, ev.clientX - rect.left + 12))}px`;
  tip.style.top = `${Math.max(6, ev.clientY - rect.top - 52)}px`;
  tip.classList.remove("hidden");
};

window.hideChartTooltip = function () {
  const tip = document.getElementById("chartTooltip");
  if (tip) tip.classList.add("hidden");
};

function renderRevenueSvgChart(series) {
  const box = document.getElementById("revenueChartBox");
  if (!series || !series.length) {
    box.innerHTML = `<div class="empty-cell">${esc(t("empty_payments"))}</div>`;
    return;
  }
  const w = 540;
  const h = 195;
  const padL = 16;
  const padR = 16;
  const padT = 18;
  const padB = 28;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const maxVal = Math.max(1000, ...series.flatMap((d) => [d.revenue_dzd, d.expenses_dzd]));
  const slotW = innerW / series.length;
  const barW = Math.min(20, slotW * 0.34);

  const gridLines = [0.25, 0.5, 0.75, 1]
    .map((f) => {
      const y = padT + innerH * (1 - f);
      return `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#E5E7EB" stroke-dasharray="3 3" />`;
    })
    .join("");

  const bars = series
    .map((d, idx) => {
      const cx = padL + idx * slotW + slotW / 2;
      const revH = Math.max(3, (d.revenue_dzd / maxVal) * innerH);
      const expH = Math.max(d.expenses_dzd > 0 ? 3 : 0, (d.expenses_dzd / maxVal) * innerH);
      return `
        <g onmousemove="showChartTooltip(event, '${esc(d.label)}', ${d.revenue_dzd}, ${d.expenses_dzd})" onmouseleave="hideChartTooltip()">
          <rect x="${padL + idx * slotW}" y="${padT}" width="${slotW}" height="${innerH}" fill="transparent" />
          <rect x="${cx - barW - 2}" y="${padT + innerH - revH}" width="${barW}" height="${revH}" rx="4" fill="#087F70" />
          <rect x="${cx + 2}" y="${padT + innerH - expH}" width="${barW}" height="${expH}" rx="4" fill="#DC2626" />
          <text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="11" fill="#667085">${esc(d.label)}</text>
        </g>`;
    })
    .join("");

  box.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Cash flow chart">${gridLines}${bars}</svg>`;
}

function renderDashboard(data) {
  const k = data.kpis;
  const kpiCards = [
    { label: t("kpi_net_cashbox"), valHtml: fmtAmtHtml(k.net_cashbox_dzd), sub: t("kpi_net_sub"), cls: "kpi-hero", icon: "wallet" },
    { label: t("kpi_total_rev"), valHtml: fmtAmtHtml(k.total_revenue_dzd), sub: t("kpi_today_sub", { today: fmtDZD(k.today_revenue_dzd), month: fmtDZD(k.monthly_revenue_dzd) }), cls: "is-good", icon: "trend" },
    { label: t("kpi_expenses"), valHtml: fmtAmtHtml(k.total_expenses_dzd), sub: t("kpi_expenses_sub", { month: fmtDZD(k.monthly_expenses_dzd) }), cls: k.total_expenses_dzd > 0 ? "is-danger" : "", icon: "alert" },
    { label: t("kpi_unpaid"), valHtml: fmtAmtHtml(k.total_unpaid_dzd), sub: t("kpi_unpaid_sub", { count: k.unpaid_count }), cls: k.total_unpaid_dzd > 0 ? "is-warn" : "", icon: "alert" },
    { label: t("kpi_teacher_due"), valHtml: fmtAmtHtml(k.total_teacher_due_dzd), sub: t("kpi_teachers_sub", { count: k.total_teachers }), cls: "", icon: "briefcase" },
    { label: t("kpi_students_groups"), valHtml: esc(t("kpi_students_val", { total: k.total_students, enr: k.total_enrollments ?? k.active_students ?? k.total_students })), sub: t("kpi_students_sub", { groups: k.active_groups, att: k.attendance_rate_pct ?? 100 }), cls: "", icon: "users" },
  ];
  document.getElementById("dashboardKpis").innerHTML = kpiCards
    .map(
      (c) => `
      <div class="kpi-card ${c.cls}">
        <div class="kpi-head">
          <div class="kpi-label">${esc(c.label)}</div>
          <div class="kpi-icon" aria-hidden="true">${kpiIcon(c.icon)}</div>
        </div>
        <div class="kpi-value">${c.valHtml}</div>
        <div class="kpi-foot"><div class="kpi-sub">${esc(c.sub)}</div></div>
      </div>`
    )
    .join("");

  const netMonth = (k.monthly_revenue_dzd || 0) - (k.monthly_expenses_dzd || 0);
  document.getElementById("chartSummaryStrip").innerHTML = `
    <div><div class="chart-stat-lbl">${esc(t("fin_monthly_rev"))}</div><div class="chart-stat-val" style="color:var(--primary)">${fmtAmtHtml(k.monthly_revenue_dzd)}</div></div>
    <div><div class="chart-stat-lbl">${esc(t("fin_monthly_exp"))}</div><div class="chart-stat-val" style="color:var(--error)">${fmtAmtHtml(k.monthly_expenses_dzd)}</div></div>
    <div><div class="chart-stat-lbl">${esc(t("fin_net_month"))}</div><div class="chart-stat-val">${fmtAmtHtml(netMonth)}</div></div>`;

  renderRevenueSvgChart(data.revenue_series);

  const methods = data.revenue_by_method;
  const totalRev = Math.max(1, Object.values(methods).reduce((a, b) => a + b, 0));
  document.getElementById("methodBars").innerHTML = Object.entries(methods)
    .map(([key, val]) => {
      const pct = Math.round((val / totalRev) * 100);
      return `
      <div class="method-row">
        <div class="method-row-top">
          <span>${esc(methodLabel(key, true))}</span>
          <span>${fmtAmtHtml(val)} <small style="color:var(--text-muted)">(${pct}%)</small></span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%"></div></div>
      </div>`;
    })
    .join("");

  const totalEarned = Math.max(1, k.total_teacher_earned_dzd || (k.total_teacher_paid_dzd + k.total_teacher_due_dzd) || 1);
  const payrollPct = Math.min(100, Math.round(((k.total_teacher_paid_dzd || 0) / totalEarned) * 100));
  const totalExpected = Math.max(1, (k.total_revenue_dzd || 0) + (k.total_unpaid_dzd || 0));
  const collectionPct = Math.min(100, Math.round(((k.total_revenue_dzd || 0) / totalExpected) * 100));
  document.getElementById("dashFinRatiosBox").innerHTML = `
    <div class="method-bars">
      <div class="method-row">
        <div class="method-row-top"><span>${esc(t("fin_collection_ratio"))}</span><span>${collectionPct}%</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${collectionPct}%"></div></div>
      </div>
      <div class="method-row">
        <div class="method-row-top"><span>${esc(t("fin_payroll_ratio"))}</span><span>${payrollPct}%</span></div>
        <div class="bar-track"><div class="bar-fill" style="width:${payrollPct}%;background:#175CD3;"></div></div>
      </div>
    </div>`;

  // Unified Transactions Table
  const txList = data.recent_transactions || [];
  document.querySelector("#dashTransactionsTable tbody").innerHTML =
    txList.length === 0
      ? `<tr><td colspan="8" class="empty-cell">${esc(t("empty_payments"))}</td></tr>`
      : txList
          .map((tx) => {
            const partyDisplay = state.lang === "ar" && tx.party_name_ar ? tx.party_name_ar : tx.party_name;
            const amtSign = tx.direction === "in" ? "+" : "-";
            const amtClass = tx.direction === "in" ? "tx-in" : "tx-out";
            const dateStr = (tx.date || "").slice(0, 10);
            const actBtn = tx.receipt_payload
              ? `<button class="btn btn-secondary btn-xs" onclick='printPaymentReceipt(${JSON.stringify(tx.receipt_payload)})'>${esc(t("btn_receipt_short"))}</button>`
              : tx.party_type === "teacher"
              ? `<button class="btn btn-secondary btn-xs" onclick="openTeacherProfile(${tx.party_id})">${esc(t("btn_profile"))}</button>`
              : `<span style="color:var(--text-muted)">—</span>`;
            return `
            <tr>
              <td><strong>${ltr(tx.tx_id)}</strong></td>
              <td><strong>${esc(partyDisplay)}</strong><br><small style="color:var(--text-muted)">${ltr(tx.party_sub)}</small></td>
              <td><span class="badge ${tx.direction === "in" ? "badge-green" : "badge-slate"}">${esc(txTypeLabel(tx.tx_type))}</span></td>
              <td>${renderMethodBadge(tx.method)}</td>
              <td class="num-cell ${amtClass}"><span class="amt">${amtSign} ${esc(fmtDZD(tx.amount_dzd))}</span></td>
              <td>${ltr(dateStr)}</td>
              <td><span class="badge badge-success">${esc(t("tx_completed"))}</span></td>
              <td>${actBtn}</td>
            </tr>`;
          })
          .join("");

  document.getElementById("unpaidCountBadge").textContent = k.unpaid_count;
  const schoolDisplay = state.lang === "ar" ? state.settings?.name_ar : state.settings?.name_fr;
  document.querySelector("#dashUnpaidTable tbody").innerHTML =
    data.unpaid_items.length === 0
      ? `<tr><td colspan="5" class="empty-cell">${esc(t("empty_unpaid"))}</td></tr>`
      : data.unpaid_items
          .map((u) => {
            const waText = encodeURIComponent(
              t("wa_reminder_msg", { name: u.student_name, school: schoolDisplay || "", amount: fmtDZD(u.remaining_dzd), group: u.group_code })
            );
            const paidPct = Math.min(100, Math.round((u.paid_dzd / Math.max(1, u.total_agreed_dzd)) * 100));
            return `
            <tr>
              <td><a href="#" onclick="openStudentProfile(${u.student_id});return false;" style="color:inherit;text-decoration:none;"><strong>${esc(u.student_name)}</strong></a><br><small style="color:var(--text-muted)">${ltr(u.matricule)}</small></td>
              <td>${ltr(u.group_code)}</td>
              <td style="min-width:130px;">
                <div class="cap-meta"><span>${fmtAmtHtml(u.paid_dzd)}</span><span class="cap-pct">${paidPct}%</span></div>
                <div class="cap-bar-track"><div class="cap-bar-fill" style="width:${paidPct}%"></div></div>
              </td>
              <td class="num-cell"><span class="badge badge-amber">${fmtAmtHtml(u.remaining_dzd)}</span></td>
              <td class="actions-cell"><div class="btn-row">
                <button class="btn btn-primary btn-xs" onclick="openPaymentModal(${u.student_id}, ${u.enrollment_id}, ${u.remaining_dzd})">${esc(t("btn_collect"))}</button>
                ${u.whatsapp_number ? `<a class="btn btn-whatsapp btn-xs" target="_blank" rel="noopener noreferrer" href="https://wa.me/${esc(u.whatsapp_number)}?text=${waText}">${esc(t("btn_whatsapp"))}</a>` : ""}
              </div></td>
            </tr>`;
          })
          .join("");

  document.querySelector("#dashGroupsTable tbody").innerHTML =
    data.groups.length === 0
      ? `<tr><td colspan="4" class="empty-cell">${esc(t("empty_groups"))}</td></tr>`
      : data.groups
          .map(
            (g) => `
          <tr>
            <td><strong>${ltr(g.code)}</strong></td>
            <td>${esc(g.name)}<br><small style="color:var(--text-muted)">${esc(g.teacher_name)} • ${esc(g.room_name)}</small></td>
            <td><small>${esc(g.schedule_days)}</small><br>${ltr(`${g.start_time}-${g.end_time}`)}</td>
            <td>${renderCapacityBar(g.enrolled_count, g.max_students)}</td>
          </tr>`
          )
          .join("");
}

// ---------- B. STUDENTS REGISTRY & TABBED PROFILE ----------

async function loadStudents() {
  const q = document.getElementById("studentSearchInput").value || "";
  const [students, groups] = await Promise.all([
    api(`/api/students${q ? `?q=${encodeURIComponent(q)}` : ""}`),
    api("/api/groups"),
  ]);
  state.students = students;
  state.groups = groups;
  state.studentPage = 1;
  renderStudentsTable();
}

function renderStudentsTable() {
  const trackFilter = document.getElementById("studentTrackFilter").value;
  const balFilter = document.getElementById("studentBalanceFilter").value;
  const sortMode = document.getElementById("studentSortSelect").value;

  let rows = [...state.students];
  if (trackFilter) rows = rows.filter((s) => s.school_track === trackFilter);
  if (balFilter === "unpaid") rows = rows.filter((s) => s.total_remaining_dzd > 0);
  if (balFilter === "paid") rows = rows.filter((s) => s.total_remaining_dzd === 0);

  if (sortMode === "name") rows.sort((a, b) => a.full_name.localeCompare(b.full_name));
  if (sortMode === "debt") rows.sort((a, b) => b.total_remaining_dzd - a.total_remaining_dzd);

  document.getElementById("studentsCountSub").textContent = t("students_count_sub", { count: rows.length });

  const totalPages = Math.max(1, Math.ceil(rows.length / state.studentPageSize));
  if (state.studentPage > totalPages) state.studentPage = totalPages;
  const start = (state.studentPage - 1) * state.studentPageSize;
  const paged = rows.slice(start, start + state.studentPageSize);

  const tbody = document.querySelector("#studentsTable tbody");
  tbody.innerHTML =
    paged.length === 0
      ? `<tr><td colspan="7" class="empty-cell">${esc(t("empty_students"))}</td></tr>`
      : paged
          .map((s) => {
            const groupsHtml =
              s.enrollments.length === 0
                ? `<small style="color:var(--text-muted)">${esc(t("no_group"))}</small>`
                : s.enrollments
                    .map((e) => `<div><strong>${ltr(e.group_code)}</strong> <small>(${esc(t("sessions_count_short", { count: e.sessions_remaining }))})</small></div>`)
                    .join("");
            const balBadge =
              s.total_remaining_dzd > 0
                ? `<span class="badge badge-amber">${esc(t("remaining_prefix", { amount: fmtDZD(s.total_remaining_dzd) }))}</span>`
                : `<span class="badge badge-green">${esc(t("status_uptodate"))}</span>`;
            const firstEnrId = s.enrollments[0]?.id || "";
            return `
            <tr>
              <td><strong>${ltr(s.matricule)}</strong></td>
              <td>
                <a href="#" onclick="openStudentProfile(${s.id});return false;" style="color:inherit;text-decoration:none;">
                  <strong>${esc(state.lang === "ar" && s.full_name_ar ? s.full_name_ar : s.full_name)}</strong>
                </a><br>
                <small style="color:var(--text-muted)">${esc(state.lang === "ar" ? s.full_name : (s.full_name_ar || ""))}</small>
              </td>
              <td>
                <span class="badge ${s.school_track === "langues" ? "badge-blue" : s.school_track === "both" ? "badge-amber" : "badge-green"}">${esc(trackLabel(s.school_track))}</span><br>
                <small>${esc(s.academic_level)} • ${ltr(s.placement_level)}</small>
              </td>
              <td>${esc(s.parent_name || "-")}<br><small>${ltr(s.parent_phone || s.phone)}</small></td>
              <td>${groupsHtml}</td>
              <td>${balBadge}</td>
              <td class="actions-cell"><div class="btn-row">
                <button class="btn btn-secondary btn-xs" onclick="openStudentProfile(${s.id})">${esc(t("btn_profile"))}</button>
                <button class="btn btn-secondary btn-xs" onclick="openQrBadgeModal(${s.id})">${esc(t("btn_qr_badge"))}</button>
                <button class="btn btn-secondary btn-xs" onclick="openAttestationModal(${s.id})">${esc(t("btn_attestation"))}</button>
                <button class="btn btn-primary btn-xs" onclick="openPaymentModal(${s.id}, '${firstEnrId}', ${s.total_remaining_dzd || 3500})">${esc(t("btn_pay"))}</button>
              </div></td>
            </tr>`;
          })
          .join("");

  document.getElementById("studentsPagination").innerHTML = `
    <span>${esc(t("page_info", { page: state.studentPage, total: totalPages }))}</span>
    <div class="btn-row">
      <button class="btn btn-secondary btn-xs" ${state.studentPage <= 1 ? "disabled" : ""} onclick="state.studentPage--;renderStudentsTable();">${esc(t("btn_prev"))}</button>
      <button class="btn btn-secondary btn-xs" ${state.studentPage >= totalPages ? "disabled" : ""} onclick="state.studentPage++;renderStudentsTable();">${esc(t("btn_next"))}</button>
    </div>`;
}

window.openStudentProfile = async function (studentId) {
  try {
    const prof = await api(`/api/students/${studentId}`);
    state.activeStudentProfile = prof;
    if (!state.students.some((s) => s.id === prof.id)) state.students.push(prof);
    state.view = "student-profile";
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById("view-student-profile").classList.add("active");
    applyLanguage();
    renderStudentProfile(prof);
  } catch (err) {
    showToast(err.message, true);
  }
};

function renderStudentProfile(s) {
  const firstEnrId = s.enrollments[0]?.id || "";
  const container = document.getElementById("studentProfileContainer");
  container.innerHTML = `
    <div>
      <button class="btn btn-secondary btn-sm" onclick="switchView('students')">← ${esc(t("btn_back"))}</button>
    </div>
    <div class="profile-banner" style="margin-top:12px;">
      <div class="profile-identity">
        <div class="profile-avatar-lg">${esc(initials(s.full_name))}</div>
        <div>
          <h2 style="margin:0;">${esc(s.full_name)} ${s.full_name_ar ? `<span style="color:var(--text-muted);font-weight:500;">— ${esc(s.full_name_ar)}</span>` : ""}</h2>
          <div class="profile-meta-line">
            <span class="badge badge-slate">${esc(s.matricule)}</span>
            <span class="badge badge-blue">${esc(trackLabel(s.school_track))}</span>
            <span>${esc(s.academic_level)} • ${esc(s.placement_level)}</span>
            <span>• ${esc(s.wilaya)}</span>
          </div>
        </div>
      </div>
      <div class="btn-row">
        <button class="btn btn-secondary btn-sm" onclick="openQrBadgeModal(${s.id})">${esc(t("btn_qr_badge"))}</button>
        <button class="btn btn-secondary btn-sm" onclick="openAttestationModal(${s.id})">${esc(t("btn_attestation"))}</button>
        <button class="btn btn-secondary btn-sm" onclick="openEnrollModal(${s.id})">${esc(t("btn_add_group"))}</button>
        <button class="btn btn-primary btn-sm" onclick="openPaymentModal(${s.id}, '${firstEnrId}', ${s.total_remaining_dzd || 3500})">${esc(t("btn_collect"))}</button>
      </div>
    </div>

    <div class="kpi-grid kpi-grid-compact" style="margin-top:14px;">
      <div class="kpi-card is-good"><div class="kpi-label">${esc(t("col_paid"))}</div><div class="kpi-value">${esc(fmtDZD(s.total_paid_dzd))}</div></div>
      <div class="kpi-card ${s.total_remaining_dzd > 0 ? "is-warn" : ""}"><div class="kpi-label">${esc(t("col_remaining"))}</div><div class="kpi-value">${esc(fmtDZD(s.total_remaining_dzd))}</div></div>
      <div class="kpi-card"><div class="kpi-label">${esc(t("col_groups"))}</div><div class="kpi-value">${s.enrollments.length}</div></div>
      <div class="kpi-card"><div class="kpi-label">${esc(t("tab_attendance"))}</div><div class="kpi-value">${s.attendance_stats.present} / ${s.attendance_stats.total}</div></div>
    </div>

    <div class="panel" style="margin-top:14px;">
      <div class="panel-header wrap-header">
        <div class="segmented-tabs" id="spTabs">
          <button type="button" class="seg-btn active" onclick="switchSubTab('sp','overview',this)">${esc(t("tab_overview"))}</button>
          <button type="button" class="seg-btn" onclick="switchSubTab('sp','enrollments',this)">${esc(t("tab_enrollments"))}</button>
          <button type="button" class="seg-btn" onclick="switchSubTab('sp','payments',this)">${esc(t("tab_payments"))}</button>
          <button type="button" class="seg-btn" onclick="switchSubTab('sp','attendance',this)">${esc(t("tab_attendance"))}</button>
        </div>
      </div>

      <div class="ptab-pane active" id="sp-overview">
        <div class="form-grid">
          <div class="mini-card"><strong>${esc(t("lbl_student_phone"))}</strong><p>${esc(s.phone || "-")}</p></div>
          <div class="mini-card"><strong>${esc(t("lbl_parent_name"))}</strong><p>${esc(s.parent_name || "-")} (${esc(s.parent_phone || "-")})</p></div>
          <div class="mini-card"><strong>${esc(t("lbl_wilaya"))}</strong><p>${esc(s.wilaya)} — ${esc(s.commune || "-")}</p></div>
          <div class="mini-card"><strong>${esc(t("lbl_notes"))}</strong><p>${esc(s.notes || "-")}</p></div>
        </div>
      </div>

      <div class="ptab-pane" id="sp-enrollments">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>${esc(t("col_code"))}</th><th>${esc(t("col_group"))}</th><th>${esc(t("col_teacher"))}</th><th>${esc(t("col_paid"))}</th><th>${esc(t("col_remaining"))}</th><th>${esc(t("col_sessions"))}</th></tr></thead>
            <tbody>
              ${s.enrollments.length === 0 ? `<tr><td colspan="6" class="empty-cell">${esc(t("no_group"))}</td></tr>` : s.enrollments.map((e) => `
                <tr>
                  <td><strong>${esc(e.group_code)}</strong></td>
                  <td>${esc(e.group_name)}</td>
                  <td>${esc(e.teacher_name)}</td>
                  <td>${esc(fmtDZD(e.paid_dzd))}</td>
                  <td><span class="badge ${e.remaining_dzd > 0 ? "badge-amber" : "badge-green"}">${esc(fmtDZD(e.remaining_dzd))}</span></td>
                  <td>${e.sessions_remaining}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ptab-pane" id="sp-payments">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>${esc(t("col_receipt_no"))}</th><th>${esc(t("col_label"))}</th><th>${esc(t("col_amount"))}</th><th>${esc(t("col_method"))}</th><th>${esc(t("col_actions"))}</th></tr></thead>
            <tbody>
              ${s.payments.length === 0 ? `<tr><td colspan="5" class="empty-cell">${esc(t("empty_payments"))}</td></tr>` : s.payments.map((p) => `
                <tr>
                  <td><strong>${esc(p.receipt_number)}</strong></td>
                  <td>${esc(p.period_label)}</td>
                  <td class="num-cell">${esc(fmtDZD(p.amount_dzd))}</td>
                  <td>${renderMethodBadge(p.method)}</td>
                  <td><button class="btn btn-secondary btn-xs" onclick='printPaymentReceipt(${JSON.stringify(p)})'>${esc(t("btn_receipt_80"))}</button></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ptab-pane" id="sp-attendance">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>${esc(t("col_date"))}</th><th>${esc(t("col_group"))}</th><th>${esc(t("col_label"))}</th><th>${esc(t("col_status"))}</th></tr></thead>
            <tbody>
              ${s.attendances.length === 0 ? `<tr><td colspan="4" class="empty-cell">${esc(t("empty_attendance"))}</td></tr>` : s.attendances.map((a) => `
                <tr>
                  <td>${esc(a.session_date)}</td>
                  <td><strong>${esc(a.group_code)}</strong></td>
                  <td>${esc(a.topic)}</td>
                  <td>${attBadge(a.status)}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
}

window.switchSubTab = function (prefix, tabId, btn) {
  btn.parentElement.querySelectorAll(".seg-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  const container = btn.closest(".panel");
  container.querySelectorAll(".ptab-pane").forEach((p) => p.classList.remove("active"));
  document.getElementById(`${prefix}-${tabId}`).classList.add("active");
};

// ---------- C. GROUPS, TIMETABLE & ROOMS ----------

async function loadGroupsView() {
  const [groups, programs, rooms, teachers] = await Promise.all([
    api("/api/groups"),
    api("/api/programs"),
    api("/api/rooms"),
    api("/api/teachers"),
  ]);
  state.groups = groups;
  state.programs = programs;
  state.rooms = rooms;
  state.teachers = teachers;
  renderGroupsView();
}

function renderGroupsView() {
  const catFilter = document.getElementById("groupsCategoryFilter").value;
  const filtered = catFilter ? state.groups.filter((g) => g.category === catFilter) : state.groups;

  renderWeeklyTimetable(filtered);

  document.querySelector("#groupsTable tbody").innerHTML =
    filtered.length === 0
      ? `<tr><td colspan="8" class="empty-cell">${esc(t("empty_groups"))}</td></tr>`
      : filtered
          .map(
            (g) => `
          <tr>
            <td><strong>${esc(g.code)}</strong></td>
            <td>${esc(g.name)}</td>
            <td>${esc(state.lang === "ar" && g.program_name_ar ? g.program_name_ar : g.program_name)}</td>
            <td>${esc(g.teacher_name)}</td>
            <td>${esc(g.room_name)}</td>
            <td>${esc(g.schedule_days)} (${esc(g.start_time)}-${esc(g.end_time)})</td>
            <td class="num-cell">${esc(fmtDZD(g.price_dzd))}</td>
            <td>${renderCapacityBar(g.enrolled_count, g.max_students)}</td>
          </tr>`
          )
          .join("");

  document.querySelector("#roomsTable tbody").innerHTML =
    state.rooms.length === 0
      ? `<tr><td colspan="3" class="empty-cell">${esc(t("empty_rooms"))}</td></tr>`
      : state.rooms
          .map(
            (r) => `
          <tr>
            <td><strong>${esc(r.name)}</strong></td>
            <td>${esc(t("room_seats", { count: r.capacity }))}</td>
            <td><small>${esc(r.equipment)}</small></td>
          </tr>`
          )
          .join("");
}

function groupMatchesDay(scheduleDays, dayObj) {
  const parts = String(scheduleDays || "").toLowerCase().replaceAll("-", "/").replaceAll(",", "/").split("/").map((p) => p.trim()).filter(Boolean);
  return parts.some((part) => dayObj.tokens.some((tok) => part.startsWith(tok) || tok.startsWith(part)));
}

function renderWeeklyTimetable(groups) {
  const grid = document.getElementById("weeklyTimetableGrid");
  if (!grid) return;
  grid.innerHTML = WEEK_DAYS.map((day) => {
    const dayGroups = groups.filter((g) => groupMatchesDay(g.schedule_days, day)).sort((a, b) => a.start_time.localeCompare(b.start_time));
    const cardsHtml =
      dayGroups.length === 0
        ? `<div class="tt-empty">${esc(t("timetable_empty_day"))}</div>`
        : dayGroups
            .map(
              (g) => `
            <div class="tt-card cat-${esc(g.category)}">
              <div class="tt-time">${esc(g.start_time)} – ${esc(g.end_time)}</div>
              <div class="tt-code">${esc(g.code)}</div>
              <div class="tt-meta">${esc(g.room_name)} • ${esc(g.teacher_name)}</div>
              ${renderCapacityBar(g.enrolled_count, g.max_students)}
            </div>`
            )
            .join("");
    return `
      <div class="tt-day-col">
        <div class="tt-day-head">
          <span>${esc(state.lang === "ar" ? day.ar : day.fr)}</span>
          <span class="badge badge-slate">${dayGroups.length}</span>
        </div>
        <div>${cardsHtml}</div>
      </div>`;
  }).join("");
}

// ---------- D. ATTENDANCE & QR CHECK-IN ----------

async function loadCheckinView() {
  const [groups, students, recent, attData] = await Promise.all([
    api("/api/groups"),
    api("/api/students"),
    api("/api/attendance/recent"),
    api("/api/attendance"),
  ]);
  state.groups = groups;
  state.students = students;
  state.attendanceData = { ...attData, recent };
  renderCheckinView();
  await loadRollcallRoster();
}

function renderCheckinView() {
  const d = state.attendanceData;
  const st = d.stats || { rate_pct: 100, present: 0, absent: 0, late: 0 };

  document.getElementById("attendanceStatsStrip").innerHTML = [
    { label: t("kpi_attendance_rate"), val: `${st.rate_pct}%`, cls: "is-good" },
    { label: t("att_present"), val: st.present, cls: "is-good" },
    { label: t("att_late"), val: st.late, cls: "is-warn" },
    { label: t("att_absent"), val: st.absent, cls: "" },
  ]
    .map((c) => `<div class="kpi-card ${c.cls}"><div class="kpi-label">${esc(c.label)}</div><div class="kpi-value">${esc(c.val)}</div></div>`)
    .join("");

  const sel = document.getElementById("checkinGroupSelect");
  sel.innerHTML = `<option value="">${esc(t("checkin_auto_group"))}</option>` + state.groups.map((g) => `<option value="${g.id}">${esc(g.code)} — ${esc(g.name)}</option>`).join("");

  const rcSel = document.getElementById("rollcallGroupSelect");
  const curVal = rcSel.value;
  rcSel.innerHTML = state.groups.map((g) => `<option value="${g.id}">${esc(g.code)} — ${esc(g.name)}</option>`).join("");
  if (curVal) rcSel.value = curVal;

  document.getElementById("checkinQuickChips").innerHTML = state.students
    .slice(0, 5)
    .map((s) => `<button type="button" class="chip" onclick="quickFillCheckin('${esc(s.matricule)}')">${esc(s.matricule)} • ${esc(s.full_name)}</button>`)
    .join("");

  document.getElementById("recentAttendanceList").innerHTML =
    d.recent.length === 0
      ? `<div class="empty-cell">${esc(t("empty_attendance"))}</div>`
      : d.recent
          .map(
            (r) => `
          <div class="compact-item">
            <div>
              <strong>${esc(r.student_name)}</strong> (${esc(r.matricule)})<br>
              <small>${esc(r.group_code)} • ${esc(r.checked_in_via.toUpperCase())}</small>
            </div>
            ${attBadge(r.status)}
          </div>`
          )
          .join("");

  const statusFilter = document.getElementById("attStatusFilter").value;
  const records = statusFilter ? d.records.filter((r) => r.status === statusFilter) : d.records;
  document.querySelector("#attendanceHistoryTable tbody").innerHTML =
    records.length === 0
      ? `<tr><td colspan="4" class="empty-cell">${esc(t("empty_attendance"))}</td></tr>`
      : records
          .slice(0, 20)
          .map(
            (r) => `
          <tr>
            <td>${esc(r.session_date)}</td>
            <td><strong>${esc(r.student_name)}</strong><br><small>${esc(r.matricule)}</small></td>
            <td>${esc(r.group_code)}</td>
            <td>${attBadge(r.status)}</td>
          </tr>`
          )
          .join("");
}

async function loadRollcallRoster() {
  const gid = document.getElementById("rollcallGroupSelect").value;
  const box = document.getElementById("rollcallRosterList");
  if (!gid) {
    box.innerHTML = `<div class="empty-cell">${esc(t("empty_groups"))}</div>`;
    return;
  }
  const roster = await api(`/api/groups/${gid}/students`);
  box.innerHTML =
    roster.length === 0
      ? `<div class="empty-cell">${esc(t("empty_students"))}</div>`
      : roster
          .map(
            (st) => `
          <div class="compact-item">
            <div>
              <strong>${esc(st.full_name)}</strong> <small>(${esc(st.matricule)})</small><br>
              <small>${esc(t("sessions_count_short", { count: st.sessions_remaining }))}</small>
            </div>
            <div class="btn-row">
              <button class="btn btn-primary btn-xs" onclick="markRollcall(${st.student_id}, ${gid}, 'present')">${esc(t("att_present"))}</button>
              <button class="btn btn-secondary btn-xs" onclick="markRollcall(${st.student_id}, ${gid}, 'late')">${esc(t("att_late"))}</button>
              <button class="btn btn-secondary btn-xs" onclick="markRollcall(${st.student_id}, ${gid}, 'absent')">${esc(t("att_absent"))}</button>
            </div>
          </div>`
          )
          .join("");
}

window.markRollcall = async function (studentId, groupId, status) {
  try {
    await api("/api/attendance/mark", {
      method: "POST",
      body: JSON.stringify({ student_id: studentId, group_id: groupId, status }),
    });
    showToast(t("toast_att_marked"));
    await loadCheckinView();
  } catch (err) {
    showToast(err.message, true);
  }
};

window.quickFillCheckin = function (matricule) {
  document.getElementById("checkinQueryInput").value = matricule;
  document.getElementById("checkinForm").dispatchEvent(new Event("submit"));
};

// ---------- E. TEACHERS DIRECTORY & PROFILE ----------

async function loadTeachersDirectory() {
  state.teachers = await api("/api/teachers");
  renderTeachersDirectory();
}

function formatPayoutModel(tr) {
  if (tr.payout_model === "percentage") return t("payout_pct", { rate: tr.payout_rate });
  if (tr.payout_model === "per_session") return t("payout_session", { amount: fmtDZD(tr.payout_rate) });
  if (tr.payout_model === "hourly") return t("payout_hour", { amount: fmtDZD(tr.payout_rate) });
  return t("payout_fixed", { amount: fmtDZD(tr.payout_rate) });
}

function renderTeachersDirectory() {
  const q = (document.getElementById("teacherSearchInput").value || "").trim().toLowerCase();
  const list = q
    ? state.teachers.filter((tr) => tr.full_name.toLowerCase().includes(q) || tr.specialty.toLowerCase().includes(q))
    : state.teachers;

  const grid = document.getElementById("teachersCardsGrid");
  grid.innerHTML =
    list.length === 0
      ? `<div class="empty-cell">${esc(t("empty_teachers"))}</div>`
      : list
          .map(
            (tr) => `
          <div class="entity-card">
            <div class="entity-card-head">
              <div class="avatar-circle">${esc(initials(tr.full_name))}</div>
              <div style="min-width:0;">
                <strong>${esc(tr.full_name)}</strong>
                <div style="font-size:12px;color:var(--text-muted);">${esc(tr.specialty)}</div>
                <span class="badge badge-blue" style="margin-top:4px;">${esc(formatPayoutModel(tr))}</span>
              </div>
            </div>
            <div class="entity-stats-row">
              <div><small style="color:var(--text-muted);">${esc(t("col_groups"))}</small><div class="entity-stat-val">${tr.groups_count}</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("col_sessions"))}</small><div class="entity-stat-val">${tr.sessions_count} (${tr.total_hours}h)</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("col_balance_due"))}</small><div class="entity-stat-val" style="color:${tr.balance_due_dzd > 0 ? "var(--warning)" : "var(--primary)"};">${esc(fmtDZD(tr.balance_due_dzd))}</div></div>
            </div>
            <div class="btn-row">
              <button class="btn btn-secondary btn-sm" onclick="openTeacherProfile(${tr.id})">${esc(t("btn_profile"))}</button>
              <button class="btn btn-primary btn-sm" onclick="openTeacherPayoutModal(${tr.id}, '${esc(tr.full_name)}', ${tr.balance_due_dzd || 3000})">${esc(t("btn_settle"))}</button>
            </div>
          </div>`
          )
          .join("");
}

window.openTeacherProfile = async function (teacherId) {
  try {
    const prof = await api(`/api/teachers/${teacherId}`);
    state.activeTeacherProfile = prof;
    state.view = "teacher-profile";
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.getElementById("view-teacher-profile").classList.add("active");
    applyLanguage();
    renderTeacherProfile(prof);
  } catch (err) {
    showToast(err.message, true);
  }
};

function renderTeacherProfile(tr) {
  document.getElementById("teacherProfileContainer").innerHTML = `
    <div>
      <button class="btn btn-secondary btn-sm" onclick="switchView('teachers')">← ${esc(t("btn_back"))}</button>
    </div>
    <div class="profile-banner" style="margin-top:12px;">
      <div class="profile-identity">
        <div class="profile-avatar-lg">${esc(initials(tr.full_name))}</div>
        <div>
          <h2 style="margin:0;">${esc(tr.full_name)}</h2>
          <div class="profile-meta-line">
            <span class="badge badge-blue">${esc(formatPayoutModel(tr))}</span>
            <span>${esc(tr.specialty)}</span>
            <span>• ${esc(tr.phone)}</span>
          </div>
        </div>
      </div>
      <button class="btn btn-primary btn-sm" onclick="openTeacherPayoutModal(${tr.id}, '${esc(tr.full_name)}', ${tr.balance_due_dzd || 3000})">${esc(t("btn_settle"))}</button>
    </div>

    <div class="kpi-grid kpi-grid-compact" style="margin-top:14px;">
      <div class="kpi-card"><div class="kpi-label">${esc(t("col_group_revenue"))}</div><div class="kpi-value">${esc(fmtDZD(tr.collected_dzd))}</div></div>
      <div class="kpi-card is-good"><div class="kpi-label">${esc(t("col_earned"))}</div><div class="kpi-value">${esc(fmtDZD(tr.earned_dzd))}</div></div>
      <div class="kpi-card"><div class="kpi-label">${esc(t("col_already_paid"))}</div><div class="kpi-value">${esc(fmtDZD(tr.already_paid_dzd))}</div></div>
      <div class="kpi-card ${tr.balance_due_dzd > 0 ? "is-warn" : ""}"><div class="kpi-label">${esc(t("col_balance_due"))}</div><div class="kpi-value">${esc(fmtDZD(tr.balance_due_dzd))}</div></div>
    </div>

    <div class="panel" style="margin-top:14px;">
      <div class="panel-header">
        <div class="segmented-tabs">
          <button type="button" class="seg-btn active" onclick="switchSubTab('tp','groups',this)">${esc(t("tab_t_groups"))}</button>
          <button type="button" class="seg-btn" onclick="switchSubTab('tp','sessions',this)">${esc(t("tab_t_sessions"))}</button>
          <button type="button" class="seg-btn" onclick="switchSubTab('tp','payouts',this)">${esc(t("tab_t_payouts"))}</button>
        </div>
      </div>
      <div class="ptab-pane active" id="tp-groups">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>${esc(t("col_code"))}</th><th>${esc(t("col_group"))}</th><th>${esc(t("col_room"))}</th><th>${esc(t("col_schedule"))}</th><th>${esc(t("col_capacity"))}</th></tr></thead>
            <tbody>
              ${tr.groups.map((g) => `<tr><td><strong>${esc(g.code)}</strong></td><td>${esc(g.name)}</td><td>${esc(g.room_name)}</td><td>${esc(g.schedule_days)} (${esc(g.start_time)}-${esc(g.end_time)})</td><td>${renderCapacityBar(g.enrolled_count, g.max_students)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="ptab-pane" id="tp-sessions">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>${esc(t("col_date"))}</th><th>${esc(t("col_group"))}</th><th>${esc(t("col_label"))}</th><th>${esc(t("att_present"))}</th></tr></thead>
            <tbody>
              ${tr.sessions.map((s) => `<tr><td>${esc(s.session_date)}</td><td><strong>${esc(s.group_code)}</strong></td><td>${esc(s.topic)}</td><td>${s.present_count}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
      <div class="ptab-pane" id="tp-payouts">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>${esc(t("lbl_period"))}</th><th>${esc(t("col_amount"))}</th><th>${esc(t("col_method"))}</th><th>${esc(t("lbl_notes"))}</th></tr></thead>
            <tbody>
              ${tr.payouts.length === 0 ? `<tr><td colspan="4" class="empty-cell">${esc(t("empty_payments"))}</td></tr>` : tr.payouts.map((p) => `<tr><td><strong>${esc(p.period_label)}</strong></td><td class="num-cell">${esc(fmtDZD(p.paid_amount_dzd))}</td><td>${renderMethodBadge(p.method)}</td><td>${esc(p.notes || "-")}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
}

// ---------- F. LEVELS & PROGRAMS ----------

async function loadProgramsView() {
  state.programs = await api("/api/programs");
  renderProgramsTable();
}

function renderProgramsTable() {
  const list = state.programFilterCat
    ? state.programs.filter((p) => p.category === state.programFilterCat)
    : state.programs;

  const modeLbl = (m) => (m === "monthly" ? t("bm_monthly") : m === "package_sessions" ? t("bm_package") : t("bm_module"));
  document.querySelector("#programsTable tbody").innerHTML =
    list.length === 0
      ? `<tr><td colspan="5" class="empty-cell">${esc(t("empty_programs"))}</td></tr>`
      : list
          .map(
            (p) => `
          <tr>
            <td><span class="badge ${p.category === "langues" ? "badge-blue" : p.category === "formation" ? "badge-amber" : "badge-green"}">${esc(trackLabel(p.category))}</span></td>
            <td><strong>${esc(state.lang === "ar" && p.name_ar ? p.name_ar : p.name_fr)}</strong><br><small style="color:var(--text-muted)">${esc(state.lang === "ar" ? p.name_fr : p.name_ar)}</small></td>
            <td>${esc(p.level_label)} • ${esc(t("sessions_count_short", { count: p.sessions_per_cycle }))}</td>
            <td>${esc(modeLbl(p.billing_mode))}</td>
            <td class="num-cell">${esc(fmtDZD(p.default_price_dzd))}</td>
          </tr>`
          )
          .join("");
}

// ---------- G. FINANCE & PAYROLL ----------

async function loadFinance() {
  const [teachers, payments, expenses, dash] = await Promise.all([
    api("/api/teachers"),
    api("/api/payments"),
    api("/api/expenses"),
    api("/api/dashboard"),
  ]);
  state.teachers = teachers;
  state.payments = payments;
  state.expenses = expenses;
  state.dashboardData = dash;
  renderFinanceView();
}

function renderFinanceView() {
  const k = state.dashboardData?.kpis || {};
  document.getElementById("financeSummaryKpis").innerHTML = [
    { label: t("kpi_net_cashbox"), val: fmtDZD(k.net_cashbox_dzd), cls: "is-good", icon: "wallet" },
    { label: t("fin_monthly_rev"), val: fmtDZD(k.monthly_revenue_dzd), cls: "", icon: "trend" },
    { label: t("fin_monthly_exp"), val: fmtDZD(k.monthly_expenses_dzd), cls: "", icon: "alert" },
    { label: t("kpi_teacher_due"), val: fmtDZD(k.total_teacher_due_dzd), cls: k.total_teacher_due_dzd > 0 ? "is-warn" : "", icon: "briefcase" },
  ]
    .map(
      (c) => `<div class="kpi-card ${c.cls}"><div class="kpi-head"><div class="kpi-label">${esc(c.label)}</div><div class="kpi-icon">${kpiIcon(c.icon)}</div></div><div class="kpi-value">${esc(c.val)}</div></div>`
    )
    .join("");

  document.querySelector("#teachersTable tbody").innerHTML =
    state.teachers.length === 0
      ? `<tr><td colspan="9" class="empty-cell">${esc(t("empty_teachers"))}</td></tr>`
      : state.teachers
          .map(
            (tr) => `
          <tr>
            <td><a href="#" onclick="openTeacherProfile(${tr.id});return false;" style="color:inherit;text-decoration:none;"><strong>${esc(tr.full_name)}</strong></a><br><small>${esc(tr.phone)}</small></td>
            <td>${esc(tr.specialty)}</td>
            <td><span class="badge badge-blue">${esc(formatPayoutModel(tr))}</span></td>
            <td class="num-cell">${esc(fmtDZD(tr.collected_dzd))}</td>
            <td>${tr.sessions_count} (${tr.total_hours}h)</td>
            <td class="num-cell"><strong>${esc(fmtDZD(tr.earned_dzd))}</strong></td>
            <td class="num-cell">${esc(fmtDZD(tr.already_paid_dzd))}</td>
            <td class="num-cell"><span class="badge ${tr.balance_due_dzd > 0 ? "badge-amber" : "badge-green"}">${esc(fmtDZD(tr.balance_due_dzd))}</span></td>
            <td><button class="btn btn-primary btn-xs" onclick="openTeacherPayoutModal(${tr.id}, '${esc(tr.full_name)}', ${tr.balance_due_dzd || 3000})">${esc(t("btn_settle"))}</button></td>
          </tr>`
          )
          .join("");

  document.querySelector("#paymentsTable tbody").innerHTML =
    state.payments.length === 0
      ? `<tr><td colspan="6" class="empty-cell">${esc(t("empty_payments"))}</td></tr>`
      : state.payments
          .map(
            (p) => `
          <tr>
            <td><strong>${esc(p.receipt_number)}</strong></td>
            <td>${esc(p.student_name)}<br><small>${esc(p.group_code)}</small></td>
            <td>${esc(p.period_label)}</td>
            <td class="num-cell"><strong>${esc(fmtDZD(p.amount_dzd))}</strong></td>
            <td>${renderMethodBadge(p.method)}</td>
            <td><button class="btn btn-secondary btn-xs" onclick='printPaymentReceipt(${JSON.stringify(p)})'>${esc(t("btn_receipt_80"))}</button></td>
          </tr>`
          )
          .join("");

  const unpaid = state.dashboardData?.unpaid_items || [];
  document.querySelector("#financeUnpaidTable tbody").innerHTML =
    unpaid.length === 0
      ? `<tr><td colspan="5" class="empty-cell">${esc(t("empty_unpaid"))}</td></tr>`
      : unpaid
          .map(
            (u) => `
          <tr>
            <td><strong>${esc(u.student_name)}</strong> (${esc(u.matricule)})</td>
            <td>${esc(u.group_code)}</td>
            <td class="num-cell">${esc(fmtDZD(u.paid_dzd))}</td>
            <td class="num-cell"><span class="badge badge-amber">${esc(fmtDZD(u.remaining_dzd))}</span></td>
            <td><button class="btn btn-primary btn-xs" onclick="openPaymentModal(${u.student_id}, ${u.enrollment_id}, ${u.remaining_dzd})">${esc(t("btn_collect"))}</button></td>
          </tr>`
          )
          .join("");

  document.querySelector("#expensesTable tbody").innerHTML =
    state.expenses.length === 0
      ? `<tr><td colspan="4" class="empty-cell">${esc(t("empty_expenses"))}</td></tr>`
      : state.expenses
          .map(
            (e) => `
          <tr>
            <td><strong>${esc(e.title)}</strong><br><small>${esc(e.notes)}</small></td>
            <td>${esc(e.category)}</td>
            <td>${esc(e.expense_date)}</td>
            <td class="num-cell"><span class="badge badge-red">-${esc(fmtDZD(e.amount_dzd))}</span></td>
          </tr>`
          )
          .join("");
}

// ---------- H. LEADS & I. SETTINGS ----------

async function loadLeads() {
  state.leads = await api("/api/leads");
  renderLeadsTable();
}

function renderLeadsTable() {
  document.querySelector("#leadsTable tbody").innerHTML =
    state.leads.length === 0
      ? `<tr><td colspan="7" class="empty-cell">${esc(t("empty_leads"))}</td></tr>`
      : state.leads
          .map(
            (l) => `
          <tr>
            <td><strong>${esc(l.full_name)}</strong></td>
            <td>${esc(l.phone)}</td>
            <td>${esc(l.source)}</td>
            <td>${esc(l.interested_in)}</td>
            <td><span class="badge ${l.status === "converted" ? "badge-green" : "badge-blue"}">${esc(t(`lead_status_${l.status}`))}</span></td>
            <td>${esc(l.test_score || "-")} ${l.recommended_level ? `• ${esc(l.recommended_level)}` : ""}</td>
            <td class="btn-row">
              ${
                l.status !== "converted"
                  ? `<button class="btn btn-secondary btn-xs" onclick="openLeadTestModal(${l.id})">${esc(t("btn_level_test"))}</button>
                     <button class="btn btn-primary btn-xs" onclick="convertLead(${l.id})">${esc(t("btn_convert_student"))}</button>`
                  : `<small>${esc(t("lead_converted"))}</small>`
              }
            </td>
          </tr>`
          )
          .join("");
}

async function loadSettings() {
  const s = await api("/api/settings");
  state.settings = s;
  const wilSel = document.getElementById("settingsWilayaSelect");
  wilSel.innerHTML = state.wilayas.map((w) => `<option value="${esc(w)}">${esc(w)}</option>`).join("");
  const form = document.getElementById("settingsForm");
  Object.keys(s).forEach((k) => {
    if (form.elements[k]) form.elements[k].value = s[k];
  });
}

// ---------- Modals & Printable Docs ----------

function openModal(title, html) {
  document.getElementById("modalTitle").textContent = title;
  document.getElementById("modalBody").innerHTML = html;
  document.getElementById("modalBackdrop").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("modalBackdrop").classList.add("hidden");
}

window.printHtmlElement = function (elId) {
  document.getElementById("printContainer").innerHTML = document.getElementById(elId).outerHTML;
  window.print();
};

window.openQrBadgeModal = function (studentId) {
  const s = state.students.find((x) => x.id === studentId) || state.activeStudentProfile;
  if (!s) return;
  const schoolFr = state.settings?.name_fr || "Institut El-Amel";
  const schoolAr = state.settings?.name_ar || "معهد الأمل";
  openModal(
    t("modal_qr_badge", { name: s.full_name }),
    `<div class="dz-id-card" id="badgeCardArea">
      <div class="dz-id-head">
        <div style="font-size:12px;font-weight:700;">${esc(schoolAr)}</div>
        <div style="font-size:11px;opacity:0.85;">${esc(schoolFr)}</div>
      </div>
      <div class="dz-id-body">
        <div class="dz-id-avatar">${esc(initials(s.full_name))}</div>
        <h3 style="margin:0 0 2px;">${esc(s.full_name)}</h3>
        ${s.full_name_ar ? `<div style="font-size:13.5px;color:#475569;">${esc(s.full_name_ar)}</div>` : ""}
        <div style="margin-top:8px;"><span class="badge badge-green">${esc(trackLabel(s.school_track))}</span></div>
        <img src="/api/students/${s.id}/qr" alt="QR ${esc(s.matricule)}" />
        <div style="font-weight:700;font-size:15px;">${esc(s.matricule)}</div>
        <div style="font-size:12px;color:#64748B;margin-top:4px;">${esc(s.academic_level)} • ${esc(s.wilaya)}</div>
      </div>
    </div>
    <div class="form-actions" style="margin-top:16px;">
      <button class="btn btn-primary" onclick="printHtmlElement('badgeCardArea')">${esc(t("btn_print_card"))}</button>
    </div>`
  );
};

window.openAttestationModal = function (studentId) {
  const s = state.students.find((x) => x.id === studentId) || state.activeStudentProfile;
  if (!s) return;
  const st = state.settings || {};
  const todayStr = new Date().toLocaleDateString(state.lang === "ar" ? "ar-DZ" : "fr-FR");
  const enrRows =
    s.enrollments.length === 0
      ? `<tr><td colspan="3">${esc(t("no_group"))}</td></tr>`
      : s.enrollments.map((e) => `<tr><td><strong>${esc(e.group_code)}</strong></td><td>${esc(e.program_name || e.group_name)}</td><td>${esc(e.teacher_name)}</td></tr>`).join("");

  openModal(
    t("modal_attestation", { name: s.full_name }),
    `<div class="attestation-sheet" id="attestationSheetArea">
      <div class="attestation-header">
        <div><strong>${esc(st.name_fr || "Institut El-Amel")}</strong><br><small>${esc(st.address || "")} • ${esc(st.phone || "")}</small></div>
        <div dir="rtl" style="text-align:end;"><strong>${esc(st.name_ar || "معهد الأمل")}</strong><br><small>RC: ${esc(st.rc_number || "")} | Agr: ${esc(st.agrement_number || "")}</small></div>
      </div>
      <div class="attestation-title">${esc(t("att_doc_title"))}</div>
      <p>${esc(t("att_certify"))}</p>
      <p><strong>${esc(s.full_name)}</strong> ${s.full_name_ar ? `(${esc(s.full_name_ar)})` : ""}</p>
      <p>${esc(t("att_matricule"))} <strong>${esc(s.matricule)}</strong> | ${esc(t("att_track"))} <strong>${esc(trackLabel(s.school_track))}</strong></p>
      <p>${esc(t("att_level"))} <strong>${esc(s.academic_level)} — ${esc(s.placement_level)}</strong></p>
      <p>${esc(t("att_wilaya"))} <strong>${esc(s.wilaya)} ${s.commune ? `/ ${esc(s.commune)}` : ""}</strong></p>
      <p style="margin-top:12px;">${esc(t("att_enrolled_in"))}</p>
      <table class="data-table"><thead><tr><th>${esc(t("col_code"))}</th><th>${esc(t("col_program"))}</th><th>${esc(t("col_teacher"))}</th></tr></thead><tbody>${enrRows}</tbody></table>
      <div style="display:flex;justify-content:space-between;margin-top:22px;padding-top:12px;border-top:1px solid var(--border);">
        <span>${esc(t("att_delivered"))}<br><small>${esc(st.commune || "Alger")}, ${esc(todayStr)}</small></span>
        <strong style="color:var(--primary);">${esc(t("att_stamp"))}</strong>
      </div>
    </div>
    <div class="form-actions" style="margin-top:16px;">
      <button class="btn btn-primary" onclick="printHtmlElement('attestationSheetArea')">${esc(t("btn_print_attestation"))}</button>
    </div>`
  );
};

window.printPaymentReceipt = function (p) {
  const s = state.settings || {};
  const html = `
    <div class="thermal-receipt" id="receiptPrintBox">
      <center>
        <h4>${esc(s.name_fr || "Institut El-Amel")}</h4>
        <p>${esc(s.name_ar || "")}</p>
        <p>${esc(s.address || "")} • ${esc(s.phone || "")}</p>
        <p>RC: ${esc(s.rc_number || "")} | NIF: ${esc(s.nif_number || "")}</p>
      </center>
      <div class="thermal-divider"></div>
      <p><strong>${esc(t("receipt_no_lbl"))}</strong> ${esc(p.receipt_number)}</p>
      <p><strong>${esc(t("receipt_date_lbl"))}</strong> ${esc((p.paid_at || "").slice(0, 16).replace("T", " "))}</p>
      <p><strong>${esc(t("receipt_student_lbl"))}</strong> ${esc(p.student_name)} (${esc(p.matricule || "")})</p>
      <p><strong>${esc(t("receipt_obj_lbl"))}</strong> ${esc(p.period_label || p.group_code)}</p>
      <p><strong>${esc(t("receipt_mode_lbl"))}</strong> ${esc(methodLabel(p.method))} ${p.reference ? `(${esc(p.reference)})` : ""}</p>
      <div class="thermal-divider"></div>
      <p style="font-size:15px;"><strong>${esc(t("receipt_paid_lbl"))} ${esc(fmtDZD(p.amount_dzd))}</strong></p>
      ${p.remaining_dzd !== undefined ? `<p>${esc(t("receipt_rem_lbl"))} ${esc(fmtDZD(p.remaining_dzd))}</p>` : ""}
      <div class="thermal-divider"></div>
      <center><p>${esc(t("receipt_thanks"))}</p></center>
    </div>`;
  openModal(
    t("modal_receipt", { receipt: p.receipt_number }),
    `${html}<div class="form-actions" style="margin-top:14px;"><button class="btn btn-primary" onclick="printHtmlElement('receiptPrintBox')">${esc(t("btn_print_receipt"))}</button></div>`
  );
};

window.openNewStudentModal = function () {
  const wilOptions = state.wilayas.map((w) => `<option value="${esc(w)}" ${w.startsWith("16") ? "selected" : ""}>${esc(w)}</option>`).join("");
  openModal(
    t("modal_new_student"),
    `<form id="newStudentForm" class="form-grid">
      <div class="form-field"><label>${esc(t("lbl_fullname_fr"))}</label><input name="full_name" class="input" required /></div>
      <div class="form-field"><label>${esc(t("lbl_fullname_ar"))}</label><input name="full_name_ar" class="input" dir="rtl" /></div>
      <div class="form-field"><label>${esc(t("lbl_track"))}</label>
        <select name="school_track" class="input">
          <option value="langues">${esc(t("opt_track_langues"))}</option>
          <option value="soutien">${esc(t("opt_track_soutien"))}</option>
          <option value="both">${esc(t("opt_track_both"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("lbl_school_level"))}</label><input name="academic_level" class="input" value="3AS / Lycée" /></div>
      <div class="form-field"><label>${esc(t("lbl_cefr_level"))}</label><input name="placement_level" class="input" value="A évaluer" /></div>
      <div class="form-field"><label>${esc(t("lbl_student_phone"))}</label><input name="phone" class="input" placeholder="0550..." /></div>
      <div class="form-field"><label>${esc(t("lbl_parent_name"))}</label><input name="parent_name" class="input" /></div>
      <div class="form-field"><label>${esc(t("lbl_parent_phone"))}</label><input name="parent_phone" class="input" placeholder="0550..." /></div>
      <div class="form-field"><label>${esc(t("lbl_wilaya"))}</label><select name="wilaya" class="input">${wilOptions}</select></div>
      <div class="form-field"><label>${esc(t("lbl_commune"))}</label><input name="commune" class="input" /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_create_student_qr"))}</button></div>
    </form>`
  );
  document.getElementById("newStudentForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    try {
      const created = await api("/api/students", { method: "POST", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_student_created", { matricule: created.matricule }));
      await refreshCurrentView();
    } catch (err) {
      showToast(err.message, true);
    }
  };
};

window.openEnrollModal = async function (studentId) {
  if (!state.groups.length) state.groups = await api("/api/groups");
  const opts = state.groups.map((g) => `<option value="${g.id}">${esc(g.code)} — ${esc(g.name)} (${esc(fmtDZD(g.price_dzd))})</option>`).join("");
  openModal(
    t("modal_enroll"),
    `<form id="enrollForm" class="form-grid">
      <input type="hidden" name="student_id" value="${studentId}" />
      <div class="form-field full-span"><label>${esc(t("lbl_group_req"))}</label><select name="group_id" class="input">${opts}</select></div>
      <div class="form-field"><label>${esc(t("lbl_discount"))}</label><input type="number" name="discount_dzd" class="input" value="0" min="0" /></div>
      <div class="form-field"><label>${esc(t("lbl_discount_reason"))}</label><input type="text" name="discount_reason" class="input" placeholder="${esc(t("ph_discount_reason"))}" /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_validate_enroll"))}</button></div>
    </form>`
  );
  document.getElementById("enrollForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.student_id = Number(fd.student_id);
    fd.group_id = Number(fd.group_id);
    fd.discount_dzd = Number(fd.discount_dzd || 0);
    try {
      await api("/api/enrollments", { method: "POST", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_enroll_saved"));
      if (state.view === "student-profile") await openStudentProfile(fd.student_id);
      else await refreshCurrentView();
    } catch (err) {
      showToast(err.message, true);
    }
  };
};

window.selectPaymentMethod = function (method, btn) {
  document.getElementById("payMethodHidden").value = method;
  btn.parentElement.querySelectorAll(".method-pill").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
};

window.openPaymentModal = function (studentId, enrollmentId, suggestedAmount = 3500) {
  const roleObj = ROLES.find((r) => r.id === state.role) || ROLES[0];
  openModal(
    t("modal_payment"),
    `<form id="paymentForm" class="form-grid">
      <input type="hidden" name="student_id" value="${studentId}" />
      <input type="hidden" name="enrollment_id" value="${enrollmentId || ""}" />
      <input type="hidden" name="received_by" value="${esc(roleObj.nameFr)}" />
      <input type="hidden" name="method" id="payMethodHidden" value="cash" />
      <div class="form-field"><label>${esc(t("lbl_pay_type"))}</label>
        <select name="payment_type" class="input">
          <option value="tuition">${esc(t("opt_pay_tuition"))}</option>
          <option value="registration">${esc(t("opt_pay_reg"))}</option>
          <option value="book">${esc(t("opt_pay_book"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("lbl_amount_req"))}</label><input type="number" name="amount_dzd" class="input" value="${suggestedAmount}" min="1" required /></div>
      <div class="form-field full-span"><label>${esc(t("lbl_pay_method"))}</label>
        <div class="method-pills">
          <button type="button" class="method-pill active" onclick="selectPaymentMethod('cash', this)">${esc(t("method_cash_full"))}</button>
          <button type="button" class="method-pill" onclick="selectPaymentMethod('baridimob', this)">${esc(t("method_baridimob"))}</button>
          <button type="button" class="method-pill" onclick="selectPaymentMethod('cib', this)">${esc(t("method_cib"))}</button>
          <button type="button" class="method-pill" onclick="selectPaymentMethod('ccp', this)">${esc(t("method_ccp"))}</button>
        </div>
      </div>
      <div class="form-field"><label>${esc(t("lbl_pay_ref"))}</label><input type="text" name="reference" class="input" /></div>
      <div class="form-field"><label>${esc(t("lbl_pay_period"))}</label><input type="text" name="period_label" class="input" value="${esc(t("val_default_period"))}" required /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_collect_receipt"))}</button></div>
    </form>`
  );
  document.getElementById("paymentForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.student_id = Number(fd.student_id);
    fd.enrollment_id = fd.enrollment_id ? Number(fd.enrollment_id) : null;
    fd.amount_dzd = Number(fd.amount_dzd);
    try {
      const receipt = await api("/api/payments", { method: "POST", body: JSON.stringify(fd) });
      showToast(t("toast_receipt_paid", { receipt: receipt.receipt_number }));
      printPaymentReceipt(receipt);
      if (state.view === "student-profile") await openStudentProfile(fd.student_id);
      else await refreshCurrentView();
    } catch (err) {
      showToast(err.message, true);
    }
  };
};

window.openTeacherPayoutModal = function (teacherId, name, suggested) {
  openModal(
    t("modal_payout", { name }),
    `<form id="payoutForm" class="form-grid">
      <input type="hidden" name="teacher_id" value="${teacherId}" />
      <div class="form-field full-span"><label>${esc(t("lbl_period"))}</label><input name="period_label" class="input" value="${esc(t("val_default_payout_period"))}" required /></div>
      <div class="form-field"><label>${esc(t("lbl_amount_paid"))}</label><input type="number" name="paid_amount_dzd" class="input" value="${suggested}" min="1" required /></div>
      <div class="form-field"><label>${esc(t("col_method"))}</label>
        <select name="method" class="input">
          <option value="cash">${esc(t("method_cash"))}</option>
          <option value="baridimob">${esc(t("method_baridimob"))}</option>
          <option value="ccp">${esc(t("method_ccp"))}</option>
        </select>
      </div>
      <div class="form-field full-span"><label>${esc(t("lbl_notes"))}</label><input name="notes" class="input" /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_confirm_payout"))}</button></div>
    </form>`
  );
  document.getElementById("payoutForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.teacher_id = Number(fd.teacher_id);
    fd.paid_amount_dzd = Number(fd.paid_amount_dzd);
    try {
      await api("/api/teacher-payouts", { method: "POST", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_payout_saved"));
      if (state.view === "teacher-profile") await openTeacherProfile(fd.teacher_id);
      else await refreshCurrentView();
    } catch (err) {
      showToast(err.message, true);
    }
  };
};

window.openLeadTestModal = function (leadId) {
  openModal(
    t("modal_lead_test"),
    `<form id="leadTestForm" class="form-grid">
      <div class="form-field"><label>${esc(t("col_status"))}</label>
        <select name="status" class="input">
          <option value="test_scheduled">${esc(t("lead_status_test_scheduled"))}</option>
          <option value="trial_done">${esc(t("lead_status_trial_done"))}</option>
          <option value="lost">${esc(t("lead_status_lost"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("lbl_test_score"))}</label><input name="test_score" class="input" placeholder="15/20" /></div>
      <div class="form-field full-span"><label>${esc(t("lbl_rec_level"))}</label><input name="recommended_level" class="input" placeholder="CEFR B1 / Maths 3AS" /></div>
      <div class="form-field full-span"><label>${esc(t("lbl_notes"))}</label><input name="notes" class="input" /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_update"))}</button></div>
    </form>`
  );
  document.getElementById("leadTestForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    try {
      await api(`/api/leads/${leadId}`, { method: "PATCH", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_lead_updated"));
      await loadLeads();
    } catch (err) {
      showToast(err.message, true);
    }
  };
};

window.convertLead = async function (leadId) {
  try {
    const student = await api(`/api/leads/${leadId}/convert`, { method: "POST" });
    showToast(t("toast_lead_converted", { matricule: student.matricule }));
    await loadLeads();
  } catch (err) {
    showToast(err.message, true);
  }
};

function openTeacherModal() {
  openModal(
    t("modal_new_teacher"),
    `<form id="newTeacherForm" class="form-grid">
      <div class="form-field"><label>${esc(t("lbl_fullname"))}</label><input name="full_name" class="input" required /></div>
      <div class="form-field"><label>${esc(t("col_telephone"))}</label><input name="phone" class="input" required /></div>
      <div class="form-field full-span"><label>${esc(t("col_specialty"))}</label><input name="specialty" class="input" placeholder="Anglais / Maths BAC" required /></div>
      <div class="form-field"><label>${esc(t("lbl_payout_model"))}</label>
        <select name="payout_model" class="input">
          <option value="percentage">${esc(t("opt_model_pct"))}</option>
          <option value="per_session">${esc(t("opt_model_session"))}</option>
          <option value="hourly">${esc(t("opt_model_hour"))}</option>
          <option value="fixed_monthly">${esc(t("opt_model_fixed"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("lbl_rate"))}</label><input name="payout_rate" type="number" step="0.5" class="input" value="50" required /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_add_teacher"))}</button></div>
    </form>`
  );
  document.getElementById("newTeacherForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.payout_rate = Number(fd.payout_rate);
    try {
      await api("/api/teachers", { method: "POST", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_teacher_added"));
      await refreshCurrentView();
    } catch (err) {
      showToast(err.message, true);
    }
  };
}

// ---------- Global Search & Topbar Popovers ----------

async function runGlobalSearch(query) {
  const box = document.getElementById("globalSearchResults");
  const q = query.trim().toLowerCase();
  if (!q) {
    box.classList.add("hidden");
    return;
  }
  if (!state.students.length) state.students = await api("/api/students").catch(() => []);
  if (!state.teachers.length) state.teachers = await api("/api/teachers").catch(() => []);
  if (!state.groups.length) state.groups = await api("/api/groups").catch(() => []);

  const matches = [];
  state.students
    .filter((s) => s.full_name.toLowerCase().includes(q) || s.matricule.toLowerCase().includes(q))
    .slice(0, 4)
    .forEach((s) => matches.push({ title: s.full_name, sub: s.matricule, badge: t("nav_students"), act: () => openStudentProfile(s.id) }));
  state.teachers
    .filter((tr) => tr.full_name.toLowerCase().includes(q) || tr.specialty.toLowerCase().includes(q))
    .slice(0, 3)
    .forEach((tr) => matches.push({ title: tr.full_name, sub: tr.specialty, badge: t("nav_teachers"), act: () => openTeacherProfile(tr.id) }));
  state.groups
    .filter((g) => g.code.toLowerCase().includes(q) || g.name.toLowerCase().includes(q))
    .slice(0, 3)
    .forEach((g) => matches.push({ title: `${g.code} — ${g.name}`, sub: g.room_name, badge: t("col_group"), act: () => switchView("groups") }));

  window._searchActions = matches.map((m) => m.act);
  box.innerHTML =
    matches.length === 0
      ? `<div class="empty-cell">${esc(t("empty_search"))}</div>`
      : matches
          .map(
            (m, i) => `<button type="button" class="popover-item" onclick="window._searchActions[${i}]();document.getElementById('globalSearchResults').classList.add('hidden');">
              <div><strong>${esc(m.title)}</strong><br><small style="color:var(--text-muted)">${esc(m.sub)}</small></div>
              <span class="badge badge-slate">${esc(m.badge)}</span>
            </button>`
          )
          .join("");
  box.classList.remove("hidden");
}

function renderUserPopover() {
  document.getElementById("userPopover").innerHTML = `
    <div style="padding:6px 10px;font-size:11.5px;font-weight:700;color:var(--text-muted);">${esc(t("switch_role_head"))}</div>
    ${ROLES.map(
      (r) => `<button type="button" class="popover-item" onclick="state.role='${r.id}';applyRoleUI();document.getElementById('userPopover').classList.add('hidden');">
        <span><strong>${esc(state.lang === "ar" ? r.nameAr : r.nameFr)}</strong><br><small style="color:var(--text-muted)">${esc(t(r.roleKey))}</small></span>
        ${state.role === r.id ? `<span class="badge badge-green">✓</span>` : ""}
      </button>`
    ).join("")}`;
}

// ---------- Event Bindings ----------

document.querySelectorAll(".nav-item").forEach((btn) => {
  btn.addEventListener("click", () => switchView(btn.dataset.view));
});

document.getElementById("sidebarCollapseBtn").addEventListener("click", () => {
  document.getElementById("appShell").classList.toggle("sidebar-collapsed");
});

document.getElementById("mobileMenuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
  document.getElementById("sidebarBackdrop").classList.toggle("hidden");
});

document.getElementById("sidebarBackdrop").addEventListener("click", () => {
  document.getElementById("sidebar").classList.remove("open");
  document.getElementById("sidebarBackdrop").classList.add("hidden");
});

document.getElementById("langToggleBtn").addEventListener("click", () => {
  state.lang = state.lang === "fr" ? "ar" : "fr";
  applyLanguage();
  renderActiveViewFromCache();
});

document.getElementById("globalSearchInput").addEventListener("input", (e) => runGlobalSearch(e.target.value));
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) {
    e.preventDefault();
    document.getElementById("globalSearchInput").focus();
  }
});

document.getElementById("notifBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  document.getElementById("userPopover").classList.add("hidden");
  document.getElementById("notifPopover").classList.toggle("hidden");
});

document.getElementById("userMenuBtn").addEventListener("click", (e) => {
  e.stopPropagation();
  document.getElementById("notifPopover").classList.add("hidden");
  renderUserPopover();
  document.getElementById("userPopover").classList.toggle("hidden");
});

document.addEventListener("click", (e) => {
  if (!e.target.closest(".popover-anchor") && !e.target.closest(".global-search-wrap")) {
    document.getElementById("notifPopover").classList.add("hidden");
    document.getElementById("userPopover").classList.add("hidden");
    document.getElementById("globalSearchResults").classList.add("hidden");
  }
});

document.getElementById("modalCloseBtn").addEventListener("click", closeModal);
document.getElementById("modalBackdrop").addEventListener("click", (e) => {
  if (e.target.id === "modalBackdrop") closeModal();
});

document.getElementById("quickNewStudentBtn").addEventListener("click", openNewStudentModal);
document.getElementById("openStudentModalBtn").addEventListener("click", openNewStudentModal);
document.getElementById("studentSearchInput").addEventListener("input", () => loadStudents());
document.getElementById("studentTrackFilter").addEventListener("change", () => { state.studentPage = 1; renderStudentsTable(); });
document.getElementById("studentBalanceFilter").addEventListener("change", () => { state.studentPage = 1; renderStudentsTable(); });
document.getElementById("studentSortSelect").addEventListener("change", () => renderStudentsTable());
document.getElementById("groupsCategoryFilter").addEventListener("change", () => renderGroupsView());
document.getElementById("rollcallGroupSelect").addEventListener("change", () => loadRollcallRoster());
document.getElementById("attStatusFilter").addEventListener("change", () => renderCheckinView());
document.getElementById("teacherSearchInput").addEventListener("input", () => renderTeachersDirectory());

document.querySelectorAll("#programCategoryTabs .seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#programCategoryTabs .seg-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    state.programFilterCat = btn.dataset.cat;
    renderProgramsTable();
  });
});

document.querySelectorAll("#financeSubTabs .seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#financeSubTabs .seg-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".ftab-pane").forEach((p) => p.classList.remove("active"));
    document.getElementById(`ftab-${btn.dataset.ftab}`).classList.add("active");
  });
});

document.querySelectorAll("#settingsSubTabs .seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#settingsSubTabs .seg-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".stab-pane").forEach((p) => p.classList.remove("active"));
    document.getElementById(`stab-${btn.dataset.stab}`).classList.add("active");
  });
});

document.getElementById("checkinForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const q = document.getElementById("checkinQueryInput").value.trim();
  const gid = document.getElementById("checkinGroupSelect").value;
  try {
    const res = await api("/api/checkin", {
      method: "POST",
      body: JSON.stringify({ matricule_or_query: q, group_id: gid ? Number(gid) : null, checked_in_via: "qr" }),
    });
    const box = document.getElementById("checkinResultBox");
    box.className = `checkin-result ${res.alert_level}`;
    const waText = encodeURIComponent(t("wa_checkin_msg", { name: res.student.full_name, group: res.enrollment.group_code }));
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;">
        <div>
          <strong style="font-size:16px;">${esc(res.student.full_name)}</strong> <small>(${esc(res.student.matricule)})</small>
          <div style="margin-top:4px;font-weight:600;">${esc(res.alert_message)}</div>
          <div style="font-size:13px;margin-top:4px;">
            ${esc(res.enrollment.group_code)} • ${esc(res.enrollment.room_name)} • ${esc(res.enrollment.teacher_name)}<br>
            ${esc(t("checkin_sessions_left"))} <strong>${res.enrollment.sessions_remaining}</strong>
          </div>
        </div>
        <div class="btn-row">
          ${res.enrollment.remaining_dzd > 0 ? `<button class="btn btn-primary btn-sm" onclick="openPaymentModal(${res.student.id}, ${res.enrollment.id}, ${res.enrollment.remaining_dzd})">${esc(t("btn_collect_amount", { amount: fmtDZD(res.enrollment.remaining_dzd) }))}</button>` : ""}
          ${res.student.whatsapp_number ? `<a class="btn btn-whatsapp btn-sm" target="_blank" rel="noopener noreferrer" href="https://wa.me/${esc(res.student.whatsapp_number)}?text=${waText}">${esc(t("checkin_notify_wa"))}</a>` : ""}
        </div>
      </div>`;
    showToast(res.already_checked_in ? t("toast_already_checked") : t("toast_checkin_saved"));
    await loadCheckinView();
  } catch (err) {
    showToast(err.message, true);
  }
});

document.getElementById("openGroupModalBtn").addEventListener("click", () => {
  openModal(
    t("modal_new_group"),
    `<form id="newGroupForm" class="form-grid">
      <div class="form-field"><label>${esc(t("lbl_group_code"))}</label><input name="code" class="input" placeholder="ESP-A1-G01" required /></div>
      <div class="form-field"><label>${esc(t("lbl_group_name"))}</label><input name="name" class="input" placeholder="Espagnol A1 — Soir" required /></div>
      <div class="form-field"><label>${esc(t("col_program"))}</label><select name="program_id" class="input">${state.programs.map((p) => `<option value="${p.id}">${esc(state.lang === "ar" && p.name_ar ? p.name_ar : p.name_fr)}</option>`).join("")}</select></div>
      <div class="form-field"><label>${esc(t("col_teacher"))}</label><select name="teacher_id" class="input">${state.teachers.map((tr) => `<option value="${tr.id}">${esc(tr.full_name)}</option>`).join("")}</select></div>
      <div class="form-field"><label>${esc(t("col_room"))}</label><select name="room_id" class="input">${state.rooms.map((r) => `<option value="${r.id}">${esc(r.name)}</option>`).join("")}</select></div>
      <div class="form-field"><label>${esc(t("lbl_days"))}</label><input name="schedule_days" class="input" value="Sam / Mar" required /></div>
      <div class="form-field"><label>${esc(t("lbl_start_time"))}</label><input name="start_time" type="time" class="input" value="17:30" required /></div>
      <div class="form-field"><label>${esc(t("lbl_end_time"))}</label><input name="end_time" type="time" class="input" value="19:30" required /></div>
      <div class="form-field"><label>${esc(t("lbl_max_cap"))}</label><input name="max_students" type="number" class="input" value="18" min="1" /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_create_group"))}</button></div>
    </form>`
  );
  document.getElementById("newGroupForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.program_id = Number(fd.program_id);
    fd.teacher_id = Number(fd.teacher_id);
    fd.room_id = Number(fd.room_id);
    fd.max_students = Number(fd.max_students);
    try {
      await api("/api/groups", { method: "POST", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_group_created"));
      await loadGroupsView();
    } catch (err) {
      showToast(err.message, true);
    }
  };
});

document.getElementById("openProgramModalBtn").addEventListener("click", () => {
  openModal(
    t("modal_new_program"),
    `<form id="newProgramForm" class="form-grid">
      <div class="form-field"><label>${esc(t("col_category"))}</label>
        <select name="category" class="input">
          <option value="langues">${esc(t("opt_track_langues"))}</option>
          <option value="soutien">${esc(t("opt_track_soutien"))}</option>
          <option value="formation">${esc(t("opt_cat_formation"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("lbl_level_track"))}</label><input name="level_label" class="input" placeholder="CEFR A2 / 3AS BAC" required /></div>
      <div class="form-field full-span"><label>${esc(t("lbl_prog_name_fr"))}</label><input name="name_fr" class="input" required /></div>
      <div class="form-field full-span"><label>${esc(t("lbl_prog_name_ar"))}</label><input name="name_ar" class="input" dir="rtl" /></div>
      <div class="form-field"><label>${esc(t("lbl_default_price"))}</label><input name="default_price_dzd" type="number" class="input" value="4000" required /></div>
      <div class="form-field"><label>${esc(t("lbl_sessions_cycle"))}</label><input name="sessions_per_cycle" type="number" class="input" value="4" required /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_save_program"))}</button></div>
    </form>`
  );
  document.getElementById("newProgramForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.default_price_dzd = Number(fd.default_price_dzd);
    fd.sessions_per_cycle = Number(fd.sessions_per_cycle);
    try {
      await api("/api/programs", { method: "POST", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_program_added"));
      await loadProgramsView();
    } catch (err) {
      showToast(err.message, true);
    }
  };
});

document.getElementById("openRoomModalBtn").addEventListener("click", () => {
  openModal(
    t("modal_new_room"),
    `<form id="newRoomForm" class="form-grid">
      <div class="form-field"><label>${esc(t("lbl_room_name"))}</label><input name="name" class="input" required /></div>
      <div class="form-field"><label>${esc(t("lbl_capacity"))}</label><input name="capacity" type="number" class="input" value="20" required /></div>
      <div class="form-field full-span"><label>${esc(t("lbl_equipment"))}</label><input name="equipment" class="input" value="${esc(t("val_default_equipment"))}" /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_add_room"))}</button></div>
    </form>`
  );
  document.getElementById("newRoomForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.capacity = Number(fd.capacity);
    try {
      await api("/api/rooms", { method: "POST", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_room_added"));
      await loadGroupsView();
    } catch (err) {
      showToast(err.message, true);
    }
  };
});

document.getElementById("openTeacherModalBtn").addEventListener("click", openTeacherModal);
document.getElementById("openTeacherModalBtn2").addEventListener("click", openTeacherModal);

document.getElementById("openExpenseModalBtn").addEventListener("click", () => {
  openModal(
    t("modal_new_expense"),
    `<form id="newExpenseForm" class="form-grid">
      <div class="form-field full-span"><label>${esc(t("col_label"))}</label><input name="title" class="input" required /></div>
      <div class="form-field"><label>${esc(t("col_category"))}</label>
        <select name="category" class="input">
          <option value="fournitures">${esc(t("opt_exp_supplies"))}</option>
          <option value="loyer">${esc(t("opt_exp_rent"))}</option>
          <option value="factures">${esc(t("opt_exp_bills"))}</option>
          <option value="marketing">${esc(t("opt_exp_ads"))}</option>
          <option value="autre">${esc(t("opt_exp_other"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("col_amount"))}</label><input name="amount_dzd" type="number" class="input" min="1" required /></div>
      <div class="form-field full-span"><label>${esc(t("lbl_notes"))}</label><input name="notes" class="input" /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_save_expense"))}</button></div>
    </form>`
  );
  document.getElementById("newExpenseForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.amount_dzd = Number(fd.amount_dzd);
    try {
      await api("/api/expenses", { method: "POST", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_expense_saved"));
      await loadFinance();
    } catch (err) {
      showToast(err.message, true);
    }
  };
});

document.getElementById("openLeadModalBtn").addEventListener("click", () => {
  openModal(
    t("modal_new_lead"),
    `<form id="newLeadForm" class="form-grid">
      <div class="form-field"><label>${esc(t("lbl_fullname"))}</label><input name="full_name" class="input" required /></div>
      <div class="form-field"><label>${esc(t("col_telephone"))}</label><input name="phone" class="input" required /></div>
      <div class="form-field"><label>${esc(t("col_source"))}</label>
        <select name="source" class="input">
          <option value="Facebook">Facebook</option>
          <option value="Instagram">Instagram</option>
          <option value="WhatsApp">WhatsApp</option>
          <option value="Passage">${esc(t("opt_src_visit"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("col_category"))}</label>
        <select name="category" class="input">
          <option value="langues">${esc(t("track_langues"))}</option>
          <option value="soutien">${esc(t("track_soutien"))}</option>
          <option value="formation">${esc(t("opt_cat_formation"))}</option>
        </select>
      </div>
      <div class="form-field full-span"><label>${esc(t("lbl_interested_in"))}</label><input name="interested_in" class="input" placeholder="Anglais B1 / Maths 3AS..." required /></div>
      <div class="form-field full-span"><label>${esc(t("lbl_notes"))}</label><input name="notes" class="input" /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_add_lead"))}</button></div>
    </form>`
  );
  document.getElementById("newLeadForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    try {
      await api("/api/leads", { method: "POST", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_lead_added"));
      await loadLeads();
    } catch (err) {
      showToast(err.message, true);
    }
  };
});

document.getElementById("settingsForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  const fd = Object.fromEntries(new FormData(e.target));
  fd.default_registration_fee_dzd = Number(fd.default_registration_fee_dzd);
  try {
    state.settings = await api("/api/settings", { method: "PUT", body: JSON.stringify(fd) });
    document.getElementById("sidebarWilaya").textContent = state.settings.wilaya;
    applyLanguage();
    showToast(t("toast_settings_saved"));
  } catch (err) {
    showToast(err.message, true);
  }
});

(async function init() {
  await loadBootstrap();
  applyLanguage();
  await loadDashboard();
})();
