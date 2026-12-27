const I18N = {
  fr: {
    brand_sub: "Langues & Soutien Scolaire",
    currency_tag: "Devise : DZD (DA)",
    toggle_sidebar: "Réduire / Agrandir le menu",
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

    // New features: Teacher Portal, Class Reports, Minor/Parent, Documents, Group Cycle Types, Outcomes, Official FR Paper, Auth
    nav_teacher_portal: "Espace Enseignant",
    nav_reports: "Rapports de Séance",
    toggle_lang_title: "Changer de langue (FR / EN / العربية)",
    role_teacher: "Enseignant",
    role_teacher_short: "Professeur",
    role_teacher_scope: "Mes groupes, liste de mes élèves, pointage des présences, évaluation & rapports de séance",
    tp_title: "Espace Enseignant — Mes Groupes & Élèves",
    tp_subtitle: "Gérez vos groupes, vos élèves, les présences et envoyez le rapport de séance à l'administration",
    tp_select_teacher: "Enseignant :",
    tp_my_groups: "Mes Groupes Assignés",
    tp_my_students: "Mes Élèves",
    tp_send_report: "Envoyer Rapport de Séance",
    tp_report_history: "Mes Rapports Envoyés",
    tp_topic_lbl: "Contenu / Chapitre traité *",
    tp_topic_ph: "Ex: Grammaire B1 — Passé composé & exercices oraux",
    tp_homework_lbl: "Devoirs / Travail à faire",
    tp_homework_ph: "Ex: Exercices p.42 + préparation exposé",
    tp_obs_lbl: "Observations (absences, discipline, niveau)",
    tp_obs_ph: "Remarques pédagogiques pour l'administration...",
    btn_submit_report: "Envoyer à l'Administration",
    toast_report_sent: "Rapport de séance envoyé à l'administration !",
    reports_title: "Rapports de Séance des Enseignants",
    reports_sub: "Suivi pédagogique quotidien envoyé par chaque professeur après son cours",
    col_topic: "Contenu du cours",
    col_homework: "Devoirs",
    col_observations: "Observations",
    status_submitted: "Envoyé",
    status_reviewed: "Lu & Validé",
    btn_mark_reviewed: "Valider lecture",
    toast_report_reviewed: "Rapport marqué comme lu & validé",
    empty_reports: "Aucun rapport de séance pour le moment.",

    lbl_birth_date: "Date de naissance",
    lbl_minor_flag: "Élève mineur (-18 ans) : Tél parent obligatoire",
    lbl_parent_relation: "Lien de parenté",
    rel_father: "Père",
    rel_mother: "Mère",
    rel_guardian: "Tuteur légal",
    lbl_parent_email: "Email Parent",
    badge_minor: "Mineur (-18)",
    badge_adult: "Majeur (+18)",
    parent_card_title: "Informations Parent / Tuteur Légal",
    err_minor_parent_req: "Élève mineur (-18 ans) : le nom et le téléphone du parent sont obligatoires.",
    btn_edit_student: "Modifier Profil",
    toast_student_updated: "Fiche élève mise à jour !",

    tab_documents: "Documents & Dossier",
    doc_upload_title: "Ajouter une pièce au dossier (Dynamique)",
    doc_type_lbl: "Type de document",
    doc_type_cni: "Carte d'identité (CNI / Passeport)",
    doc_type_birth: "Extrait de naissance (N° 12)",
    doc_type_photo: "Photo d'identité",
    doc_type_parent_auth: "Autorisation parentale (-18 ans)",
    doc_type_diploma: "Certificat scolaire / Diplôme",
    doc_type_other: "Autre document",
    doc_title_lbl: "Libellé personnalisé",
    doc_title_ph: "Ex: CNI Père / Fiche médicale...",
    doc_file_lbl: "Fichier (PDF, JPG, PNG...)",
    btn_upload_doc: "Téléverser Pièce",
    btn_download: "Ouvrir / Télécharger",
    btn_delete: "Supprimer",
    toast_doc_uploaded: "Document ajouté au dossier !",
    toast_doc_deleted: "Document supprimé",
    empty_documents: "Aucune pièce justificative téléversée.",

    lbl_duration_type: "Type de cycle / durée",
    dur_sessions: "Nombre de séances / Cycle",
    dur_months: "Par Mois",
    dur_level: "Par Niveau complet",
    lbl_cycle_count: "Quantité (Séances / Mois / Niveaux)",
    lbl_sessions_per_week: "Séances / Semaine",
    sessions_per_week_badge: "{count} séance(s)/sem.",
    lbl_sessions_per_cycle: "Séances calculées / Cycle",
    lbl_price_override: "Tarif personnalisé (DA, optionnel)",

    outcome_in_progress: "En cours",
    outcome_graduated: "Admis / Diplômé",
    outcome_failed: "Ajourné (Non validé)",
    btn_evaluate: "Évaluer (Réussi / Échoué)",
    modal_evaluate: "Décision Pédagogique — {name}",
    lbl_academic_result: "Décision de niveau",
    lbl_final_score: "Note / Score final",
    lbl_eval_notes: "Appréciation / Motif",
    btn_save_outcome: "Enregistrer Résultat",
    toast_outcome_saved: "Décision pédagogique enregistrée !",
    btn_print_diploma: "Certificat Réussite",

    paper_tab_fr: "Justificatif Officiel (Français — A4)",
    paper_tab_80: "Ticket Thermique 80mm",
    btn_print_paper_fr: "Imprimer Justificatif (FR)",
    paper_fr_title: "ATTESTATION & REÇU DE PAIEMENT OFFICIEL",
    paper_fr_subtitle: "Document administratif justifiant le règlement des frais de formation / soutien scolaire",

    lbl_teacher_login: "Identifiant connexion prof (optionnel)",
    lbl_teacher_pass: "Mot de passe initial",
    users_accounts_title: "Comptes Enseignants & Staff",
    btn_create_account: "+ Créer Compte",
    col_username: "Identifiant",
    modal_login: "Connexion Compte (Admin / Enseignant)",
    lbl_username: "Nom d'utilisateur *",
    lbl_password: "Mot de passe *",
    btn_login: "Se connecter",
    btn_logout: "Déconnexion",
    toast_login_ok: "Connecté : {name}",
    toast_user_created: "Compte utilisateur créé !",
    reports_admin_title: "Rapports de Séances Enseignants",
    reports_admin_sub: "Comptes-rendus pédagogiques et présences envoyés par les enseignants après chaque séance",
    btn_refresh: "Actualiser",
    col_att_summary: "Présences",
    dash_exec_sub: "Pilotage financier, trésorerie DZD & suivi pédagogique en temps réel",
    qa_finance: "Caisse & Impayés",
    qa_qr: "Pointage QR",
    total_volume_lbl: "Total",
    logo_title: "Logo & Identité Visuelle de l'Institut",
    logo_sub: "Affiché dans le menu, la carte QR, les reçus officiels (FR), attestations et diplômes.",
    btn_upload_logo: "Importer un logo (PNG / SVG / JPG)",
    btn_reset_logo: "Logo par défaut",
    logo_presets_lbl: "Modèles intégrés :",
    toast_logo_saved: "Logo de l'institut mis à jour",
    toast_logo_reset: "Logo par défaut restauré",
    lbl_comp_mode: "Régime Contrat & Salaire",
    lbl_agreement_type: "Type de convention",
    opt_comp_contract: "Contrat (Partage % / Séance / Heure)",
    opt_comp_salary: "Salaire Fixe Mensuel",
    lbl_contract_subtype: "Nature du contrat",
    ct_share: "Contrat Partage %",
    ct_vacataire: "Contrat Vacataire / Séance",
    ct_cdd: "Contrat à Durée Déterminée (CDD)",
    ct_cdi: "Contrat Salarié Mensuel (CDI)",
    lbl_monthly_salary: "Salaire Mensuel Fixe (DA)",
    lbl_contract_start: "Date début",
    lbl_contract_end: "Date fin",
    lbl_contract_ref: "Référence Contrat",
    lbl_contract_terms: "Clauses & Conditions",
    ph_contract_terms: "Engagements horaires, répartition %, primes éventuelles...",
    lbl_auto_account_hint: "Compte Enseignant (créé automatiquement si laissé vide)",
    ph_auto_gen: "Généré auto si vide",
    modal_teacher_creds: "Compte Enseignant — {name}",
    creds_created_desc: "Communiquez ces identifiants à l'enseignant. Il pourra modifier son nom d'utilisateur et son mot de passe à tout moment.",
    creds_reset_desc: "Nouveaux identifiants temporaires générés pour cet enseignant :",
    creds_change_later_note: "L'enseignant peut modifier son identifiant et son mot de passe plus tard depuis son espace.",
    btn_copy: "Copier",
    toast_copied: "Copié dans le presse-papiers",
    btn_change_creds: "Identifiant & Mot de passe",
    lbl_current_pass: "Mot de passe actuel *",
    lbl_new_username: "Nouveau nom d'utilisateur",
    lbl_new_pass: "Nouveau mot de passe (optionnel)",
    btn_save_creds: "Mettre à jour",
    toast_creds_updated: "Identifiants mis à jour !",
    badge_salary_short: "Salaire Fixe",
    badge_contract_short: "Contrat",
    btn_edit_contract: "Modifier Contrat / Salaire",
    btn_contract_short: "Contrat",
    btn_print_contract: "Imprimer Contrat",
    btn_print_payslip: "Bulletin de Paie (DZ)",
    dz_payroll_title: "Paie Légale Algérienne (Code du Travail • CNAS 9% • IRG Art. 104)",
    lbl_base_salary: "Salaire de base (DA) — SNMG 24 000 DA",
    lbl_iep: "IEP / Expérience Prof. (DA)",
    lbl_perf_bonus: "Prime de rendement PRI/PRC (DA)",
    lbl_panier: "Indemnité de panier (DA — non cotisable)",
    lbl_transport: "Indemnité de transport (DA — non cotisable)",
    lbl_extra_fixed: "Autre montant fixe / Prime (DA)",
    lbl_extra_pct: "Pourcentage additionnel (% encaissements)",
    lbl_cnas_number: "N° Assuré Social (CNAS)",
    lbl_family_situation: "Situation familiale",
    opt_fam_single: "Célibataire",
    opt_fam_married: "Marié(e)",
    opt_fam_married_kids: "Marié(e) avec enfants",
    lbl_cnas_apply: "Appliquer CNAS Salarié (9%) + Barème IRG Algérie 2026",
    lbl_gross_salary: "Salaire Brut",
    lbl_cnas_emp: "Retenue CNAS (9%)",
    lbl_irg_tax: "Retenue IRG",
    lbl_net_salary: "Net à Payer",
    lbl_cnas_employer: "Part Patronale CNAS (26%)",
    lbl_hybrid_bonus_box: "Compléments optionnels (% ou autre montant fixe)",
    modal_edit_contract: "Contrat & Salaire — {name}",
    btn_save_contract: "Enregistrer le contrat",
    toast_contract_saved: "Contrat et régime de salaire enregistrés !",
    doc_contract_title: "Contrat d'Enseignement",
    doc_salary_title: "Fiche Salaire Mensuel",
    tab_t_contract: "Contrat & Salaire",
    lbl_teacher_account_box: "Accès Espace Enseignant",
    btn_reset_teacher_pass: "Réinitialiser mot de passe",
    lbl_payout_category: "Nature du versement",
    tp_scoped_members_sub: "Seuls les membres inscrits dans vos classes assignées apparaissent ici",
    tp_all_my_classes: "Toutes mes classes",
    btn_mark_all_present: "Tout marquer Présent",
    toast_all_present: "Tous les élèves de {code} marqués Présents",
    btn_submit_att_and_report: "Enregistrer les présences & Envoyer à l'Administration",
    btn_print_decharge: "Décharge / Signer",
    teacher_payouts_history_title: "Historique des Paiements Enseignants (Décharges à signer)",
    col_decharge_no: "N° Décharge",
    modal_decharge: "Décharge de Paiement Enseignant — {receipt}",
    btn_print_signed_paper: "Imprimer Décharge à Signer",
    btn_receipt_paper: "Reçu / Papier",
    set_wa_pay_mode: "WhatsApp Remerciement Paiement (Parent)",
    set_wa_abs_mode: "WhatsApp Avis d'Absence (Parent)",
    opt_wa_manual: "Manuel (Bouton WhatsApp)",
    opt_wa_auto: "Automatique (Envoi dès paiement)",
    opt_wa_abs_auto: "Automatique (Dès qu'il est absent)",
    wa_mode_manual_short: "Manuel",
    wa_mode_auto_short: "Auto au paiement",
    wa_mode_abs_auto_short: "Auto à l'absence",
    chk_send_wa_pay_thanks: "Ouvrir automatiquement le merci WhatsApp au parent",
    btn_wa_pay_thanks: "WhatsApp Merci Parent",
    btn_wa_short: "WhatsApp",
    btn_wa_absent: "WhatsApp Parent",
    btn_wa_absent_count: "WhatsApp Absents ({count})",
    modal_report_absents: "Élèves Absents — {group} ({date})",
    desc_report_absents: "Cliquez sur WhatsApp pour informer chaque parent que l'élève n'est pas venu aujourd'hui :",
    toast_no_parent_phone: "Aucun numéro de téléphone parent enregistré pour cet élève",
    toast_wa_opened: "Message WhatsApp préparé pour le parent",
    toast_wa_auto_opened: "Notification WhatsApp automatique ouverte pour le parent",
    toast_wa_mode_saved: "Mode WhatsApp mis à jour",
  },
  ar: {
    brand_sub: "اللغات والدعم المدرسي",
    currency_tag: "العملة: دج",
    toggle_sidebar: "طي / توسيع القائمة",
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

    nav_teacher_portal: "فضاء الأستاذ",
    nav_reports: "تقارير الحصص",
    toggle_lang_title: "تغيير اللغة (FR / EN / العربية)",
    role_teacher: "الأستاذ",
    role_teacher_short: "أستاذ",
    role_teacher_scope: "أفواجي، قائمة تلاميذي، تسجيل الحضور، التقييم وإرسال تقارير الحصص",
    tp_title: "فضاء الأستاذ — أفواجي وتلاميذي",
    tp_subtitle: "تسيير الأفواج والتلاميذ، تسجيل الحضور وإرسال تقرير الحصة للإدارة",
    tp_select_teacher: "الأستاذ:",
    tp_my_groups: "الأفواج المسندة إليّ",
    tp_my_students: "تلاميذي",
    tp_send_report: "إرسال تقرير الحصة للإدارة",
    tp_report_history: "سجل تقاريري المرسلة",
    tp_topic_lbl: "محتوى الحصة / الدرس المنجز *",
    tp_topic_ph: "مثال: قواعد B1 — الماضي المركب وتمارين شفهية",
    tp_homework_lbl: "الواجبات المنزلية",
    tp_homework_ph: "مثال: تمارين ص 42 + تحضير عرض",
    tp_obs_lbl: "ملاحظات (الغياب، الانضباط، المستوى)",
    tp_obs_ph: "ملاحظات بيداغوجية موجهة للإدارة...",
    btn_submit_report: "إرسال التقرير للإدارة",
    toast_report_sent: "تم إرسال تقرير الحصة إلى الإدارة!",
    reports_title: "تقارير الحصص المرسلة من الأساتذة",
    reports_sub: "المتابعة البيداغوجية اليومية المرسلة بعد كل حصة دراسية",
    col_topic: "محتوى الدرس",
    col_homework: "الواجبات",
    col_observations: "الملاحظات",
    status_submitted: "مُرسل",
    status_reviewed: "تم الاطلاع",
    btn_mark_reviewed: "تأكيد الاطلاع",
    toast_report_reviewed: "تم تأكيد الاطلاع على التقرير",
    empty_reports: "لا توجد تقارير حصص مسجلة حالياً.",

    lbl_birth_date: "تاريخ الميلاد",
    lbl_minor_flag: "تلميذ قاصر (أقل من 18 سنة): هاتف الولي إجباري",
    lbl_parent_relation: "صلة القرابة",
    rel_father: "الأب",
    rel_mother: "الأم",
    rel_guardian: "الولي الشرعي",
    lbl_parent_email: "بريد الولي",
    badge_minor: "قاصر (-18)",
    badge_adult: "بالغ (+18)",
    parent_card_title: "معلومات الولي / الوصي الشرعي",
    err_minor_parent_req: "التلميذ أقل من 18 سنة: اسم ورقم هاتف الولي إجباريان.",
    btn_edit_student: "تعديل الملف",
    toast_student_updated: "تم تحديث ملف التلميذ!",

    tab_documents: "الوثائق والملف الإداري",
    doc_upload_title: "إضافة وثيقة إلى الملف (ديناميكي)",
    doc_type_lbl: "نوع الوثيقة",
    doc_type_cni: "بطاقة التعريف / جواز السفر",
    doc_type_birth: "شهادة الميلاد",
    doc_type_photo: "صورة شمسية",
    doc_type_parent_auth: "ترخيص أبوي (-18 سنة)",
    doc_type_diploma: "شهادة مدرسية / دبلوم",
    doc_type_other: "وثيقة أخرى",
    doc_title_lbl: "تسمية مخصصة",
    doc_title_ph: "مثال: بطاقة تعريف الأب / شهادة طبية...",
    doc_file_lbl: "الملف (PDF, JPG, PNG...)",
    btn_upload_doc: "رفع الوثيقة",
    btn_download: "معاينة / تحميل",
    btn_delete: "حذف",
    toast_doc_uploaded: "تمت إضافة الوثيقة للملف!",
    toast_doc_deleted: "تم حذف الوثيقة",
    empty_documents: "لا توجد وثائق مرفوعة في هذا الملف.",

    lbl_duration_type: "نوع المدة / الدورة",
    dur_sessions: "عدد الحصص / الدورة",
    dur_months: "بالأشهر",
    dur_level: "بالمستوى الكامل",
    lbl_cycle_count: "الكمية (حصص / أشهر / مستويات)",
    lbl_sessions_per_week: "عدد الحصص / الأسبوع",
    sessions_per_week_badge: "{count} حصة/أسبوع",
    lbl_sessions_per_cycle: "الحصص المحسوبة / الدورة",
    lbl_price_override: "تسعيرة مخصصة (دج، اختياري)",

    outcome_in_progress: "يدرس حالياً",
    outcome_graduated: "ناجح / متخرج",
    outcome_failed: "راسب / مؤجل",
    btn_evaluate: "تقييم (ناجح / راسب)",
    modal_evaluate: "القرار البيداغوجي — {name}",
    lbl_academic_result: "نتيجة المستوى",
    lbl_final_score: "العلامة / المعدل النهائي",
    lbl_eval_notes: "التقدير / الملاحظات",
    btn_save_outcome: "حفظ النتيجة",
    toast_outcome_saved: "تم حفظ القرار البيداغوجي!",
    btn_print_diploma: "شهادة النجاح",

    paper_tab_fr: "وثيقة الدفع الرسمية (بالفرنسية — A4)",
    paper_tab_80: "وصل حراري 80 مم",
    btn_print_paper_fr: "طباعة الوثيقة الرسمية (FR)",
    paper_fr_title: "ATTESTATION & REÇU DE PAIEMENT OFFICIEL",
    paper_fr_subtitle: "وثيقة رسمية بالفرنسية تثبت تسديد مستحقات التسجيل والدراسة",

    lbl_teacher_login: "اسم مستخدم الأستاذ (اختياري)",
    lbl_teacher_pass: "كلمة المرور الأولية",
    users_accounts_title: "حسابات الأساتذة والطاقم",
    btn_create_account: "+ إنشاء حساب",
    col_username: "اسم المستخدم",
    modal_login: "تسجيل الدخول (الإدارة / الأستاذ)",
    lbl_username: "اسم المستخدم *",
    lbl_password: "كلمة المرور *",
    btn_login: "دخول",
    btn_logout: "تسجيل الخروج",
    toast_login_ok: "تم الدخول: {name}",
    toast_user_created: "تم إنشاء الحساب بنجاح!",
    reports_admin_title: "تقارير الحصص المرسلة من الأساتذة",
    reports_admin_sub: "التقارير البيداغوجية اليومية وحصيلة الحضور المرسلة بعد كل حصة",
    btn_refresh: "تحديث",
    col_att_summary: "الحضور",
    dash_exec_sub: "متابعة الخزينة بالدينار، التحصيل الدراسي والنشاط البيداغوجي الفوري",
    qa_finance: "الصندوق والديون",
    qa_qr: "تسجيل الحضور QR",
    total_volume_lbl: "الإجمالي",
    logo_title: "شعار المؤسسة والهوية البصرية",
    logo_sub: "يظهر في القائمة الجانبية، بطاقة QR، الوصولات الرسمية (FR)، الشهادات والدبلومات.",
    btn_upload_logo: "رفع شعار خاص (PNG / SVG / JPG)",
    btn_reset_logo: "استعادة الشعار الافتراضي",
    logo_presets_lbl: "نماذج جاهزة:",
    toast_logo_saved: "تم تحديث شعار المؤسسة بنجاح",
    toast_logo_reset: "تمت استعادة الشعار الافتراضي",
    lbl_comp_mode: "صيغة العقد والراتب",
    lbl_agreement_type: "نوع الاتفاق",
    opt_comp_contract: "عقد (نسبة % / بالحصة / بالساعة)",
    opt_comp_salary: "راتب شهري ثابت",
    lbl_contract_subtype: "طبيعة العقد",
    ct_share: "عقد شراكة بنسبة مئوية %",
    ct_vacataire: "أستاذ متعاقد بالحصة / الساعة",
    ct_cdd: "عقد محدد المدة (CDD)",
    ct_cdi: "عقد دائم / أجر شهري (CDI)",
    lbl_monthly_salary: "الراتب الشهري الثابت (دج)",
    lbl_contract_start: "تاريخ البداية",
    lbl_contract_end: "تاريخ الانتهاء",
    lbl_contract_ref: "مرجع العقد",
    lbl_contract_terms: "بنود وشروط العقد",
    ph_contract_terms: "الالتزامات الأسبوعية، نسبة الاقتسام، شروط إضافية...",
    lbl_auto_account_hint: "حساب الأستاذ (يُنشأ تلقائياً إذا تُرك فارغاً)",
    ph_auto_gen: "توليد تلقائي عند تركه فارغاً",
    modal_teacher_creds: "بيانات دخول الأستاذ — {name}",
    creds_created_desc: "سلم هذه البيانات للأستاذ للدخول. يمكنه تغيير اسم المستخدم وكلمة المرور لاحقاً.",
    creds_reset_desc: "تم إنشاء كلمة مرور مؤقتة جديدة للأستاذ:",
    creds_change_later_note: "يمكن للأستاذ تعديل اسم المستخدم وكلمة المرور في أي وقت من فضائه الخاص.",
    btn_copy: "نسخ",
    toast_copied: "تم النسخ إلى الحافظة",
    btn_change_creds: "اسم المستخدم وكلمة المرور",
    lbl_current_pass: "كلمة المرور الحالية *",
    lbl_new_username: "اسم المستخدم الجديد",
    lbl_new_pass: "كلمة المرور الجديدة (اختياري)",
    btn_save_creds: "تحديث الحساب",
    toast_creds_updated: "تم تحديث بيانات الدخول بنجاح!",
    badge_salary_short: "راتب ثابت",
    badge_contract_short: "عقد",
    btn_edit_contract: "تعديل العقد / الراتب",
    btn_contract_short: "العقد",
    btn_print_contract: "طباعة العقد",
    btn_print_payslip: "كشف الراتب (القانون الجزائري)",
    dz_payroll_title: "تفاصيل الأجر وفق قانون العمل الجزائري (CNAS 9% • IRG)",
    lbl_base_salary: "الأجر القاعدي (دج) — SNMG 24 000 دج",
    lbl_iep: "منحة الخبرة المهنية IEP (دج)",
    lbl_perf_bonus: "منحة المردودية (PRI/PRC، دج)",
    lbl_panier: "منحة القفة (دج — غير خاضعة للضمان)",
    lbl_transport: "منحة النقل (دج — غير خاضعة للضمان)",
    lbl_extra_fixed: "مبلغ ثابت إضافي / منحة (دج)",
    lbl_extra_pct: "نسبة مئوية إضافية (% من المداخيل)",
    lbl_cnas_number: "رقم الضمان الاجتماعي (CNAS)",
    lbl_family_situation: "الحالة العائلية",
    opt_fam_single: "أعزب / عزباء",
    opt_fam_married: "متزوج(ة)",
    opt_fam_married_kids: "متزوج(ة) مع أطفال",
    lbl_cnas_apply: "تطبيق اقتطاع CNAS (9%) وجدول ضريبة IRG الجزائر 2026",
    lbl_gross_salary: "الأجر الخام (Brut)",
    lbl_cnas_emp: "اقتطاع الضمان (9%)",
    lbl_irg_tax: "ضريبة الدخل IRG",
    lbl_net_salary: "الصافي للدفع (Net)",
    lbl_cnas_employer: "اشتراك رب العمل CNAS (26%)",
    lbl_hybrid_bonus_box: "إضافات اختيارية (نسبة % أو مبلغ ثابت آخر)",
    modal_edit_contract: "العقد والراتب — {name}",
    btn_save_contract: "حفظ العقد",
    toast_contract_saved: "تم تحديث العقد والراتب بنجاح!",
    doc_contract_title: "عقد الأستاذ",
    doc_salary_title: "كشف راتب الأستاذ",
    tab_t_contract: "العقد والراتب",
    lbl_teacher_account_box: "حساب الدخول لفضاء الأستاذ",
    btn_reset_teacher_pass: "إعادة تعيين كلمة المرور",
    lbl_payout_category: "نوع المستحقات",
    tp_scoped_members_sub: "يظهر هنا فقط تلاميذ الأفواج المسندة إليك",
    tp_all_my_classes: "كل أقسامي",
    btn_mark_all_present: "تحديد الجميع حاضر",
    toast_all_present: "تم تحديد جميع تلاميذ {code} حاضرين",
    btn_submit_att_and_report: "حفظ الحضور وإرسال التقرير للإدارة",
    btn_print_decharge: "وصل استلام / توقيع",
    teacher_payouts_history_title: "سجل مستحقات الأساتذة (وصولات التوقيع)",
    col_decharge_no: "رقم الوصل",
    modal_decharge: "وصل استلام مستحقات الأستاذ — {receipt}",
    btn_print_signed_paper: "طباعة وصل التوقيع",
    btn_receipt_paper: "وصل الدفع / الورقة",
    set_wa_pay_mode: "واتساب شكر الدفع (للولي)",
    set_wa_abs_mode: "واتساب إشعار الغياب (للولي)",
    opt_wa_manual: "يدوي (زر واتساب)",
    opt_wa_auto: "تلقائي (يُفتح فور الدفع)",
    opt_wa_abs_auto: "تلقائي (يُفتح فور الغياب)",
    wa_mode_manual_short: "يدوي",
    wa_mode_auto_short: "تلقائي عند الدفع",
    wa_mode_abs_auto_short: "تلقائي عند الغياب",
    chk_send_wa_pay_thanks: "فتح رسالة شكر واتساب للولي تلقائياً بعد الدفع",
    btn_wa_pay_thanks: "واتساب شكر للولي",
    btn_wa_short: "واتساب",
    btn_wa_absent: "واتساب للولي (غياب)",
    btn_wa_absent_count: "إشعار الغائبين ({count})",
    modal_report_absents: "التلاميذ الغائبون — {group} ({date})",
    desc_report_absents: "اضغط على واتساب لإخبار الولي بأن التلميذ لم يحضر اليوم:",
    toast_no_parent_phone: "لا يوجد رقم هاتف للولي مسجل لهذا التلميذ",
    toast_wa_opened: "تم تحضير رسالة واتساب للولي",
    toast_wa_auto_opened: "تم فتح إشعار واتساب التلقائي للولي",
    toast_wa_mode_saved: "تم تحديث وضع واتساب",
  },
  en: {
    brand_sub: "Languages & Academic Support",
    currency_tag: "Currency: DZD (DA)",
    toggle_sidebar: "Collapse / Expand sidebar",
    toggle_lang_title: "Switch language (FR / EN / العربية)",
    notifications_title: "Notifications",
    global_search_placeholder: "Search student, teacher, group... (/)",
    nav_grp_overview: "Overview",
    nav_grp_academic: "Academics & Classes",
    nav_grp_finance: "Finance & Admissions",
    nav_grp_admin: "Administration",
    nav_dashboard: "Dashboard",
    nav_students: "Students & Enrollments",
    nav_groups: "Groups & Timetable",
    nav_checkin: "Attendance & QR Scan",
    nav_teachers: "Teachers",
    nav_programs: "Levels & Programs",
    nav_finance: "Finance & Cashbox",
    nav_leads: "Leads & Level Tests",
    nav_settings: "Institute Settings",
    nav_teacher_portal: "Teacher Portal",
    nav_reports: "Class Reports",
    btn_new_student: "+ New Student",
    btn_view_all: "View all",
    btn_manage_schedule: "Manage schedule",
    btn_back: "Back",

    role_director: "General Management",
    role_director_short: "Admin",
    role_reception: "Front Desk & Admissions",
    role_reception_short: "Reception",
    role_accounting: "Accounting",
    role_accounting_short: "Accounting",
    role_teacher: "Teacher",
    role_teacher_short: "Teacher",
    role_director_scope: "Full access: Cashbox, Payroll, Settings, Students, Groups, Reports",
    role_reception_scope: "Enrollments, QR Check-in, Installments, Receipts, Leads",
    role_accounting_scope: "Net Cashbox, Expenses, Unpaid Balances, Teacher Settlements",
    role_teacher_scope: "My classes, my students, daily attendance, grades & session reports",
    switch_role_head: "Switch Account / Role",

    kpi_net_cashbox: "Current Cashbox Balance",
    kpi_net_sub: "Net available balance",
    kpi_total_rev: "Total Revenue",
    kpi_today_sub: "Today: {today} • Month: {month}",
    kpi_expenses: "Total Expenses",
    kpi_expenses_sub: "This month: {month}",
    kpi_unpaid: "Outstanding Receivables",
    kpi_unpaid_sub: "{count} pending installment(s)",
    kpi_teacher_due: "Teacher Payables",
    kpi_teachers_sub: "{count} active teachers",
    kpi_students_groups: "Students & Enrollments",
    kpi_students_val: "{total} students • {enr} enrolls",
    kpi_students_sub: "{groups} groups • Attendance {att}%",
    kpi_attendance_rate: "Attendance Rate",
    kpi_att_sub: "{total} check-ins recorded",
    dash_chart_title: "Cash Flow & Financial Analytics (7 days)",
    dash_chart_sub: "Monthly revenue, expenses and daily net cash flow in DZD",
    chart_revenue: "Revenue",
    chart_expenses: "Expenses",
    fin_net_month: "Monthly Net Flow",
    dash_methods_title: "Payment Method Breakdown",
    dash_payroll_debt_head: "Payroll & Collection Indicators",
    fin_payroll_ratio: "Teacher payroll settled",
    fin_collection_ratio: "Student collection rate",
    dash_tx_title: "Recent Financial Transactions",
    dash_tx_sub: "Student receipts, teacher payouts, and cashbox expenses",
    dash_unpaid_title: "Unpaid Installments",
    dash_recent_payments: "Latest Collected Receipts",
    dash_schedule_title: "Active Groups & Timetable",
    col_tx_id: "Tx ID",
    col_tx_party: "Student / Teacher",
    col_tx_type: "Type",
    col_installment_info: "Installment",
    tx_tuition: "Tuition",
    tx_registration: "Registration",
    tx_book: "Book",
    tx_teacher_payout: "Teacher Pay",
    tx_expense: "Expense",
    tx_completed: "Completed",
    tx_pending: "Pending",
    btn_receipt_short: "Receipt",

    students_title: "Student Directory (Languages & Tutoring)",
    students_count_sub: "{count} student(s) shown",
    students_search_placeholder: "Search name, ID, phone...",
    filter_all_tracks: "All tracks",
    filter_all_balances: "All balances",
    filter_unpaid_only: "Unpaid only",
    filter_paid_only: "Settled",
    sort_recent: "Most recent",
    sort_name: "Name (A-Z)",
    sort_debt: "Balance due",
    btn_profile: "Profile",
    btn_qr_badge: "QR Badge",
    btn_attestation: "Certificate",
    btn_add_group: "+ Group",
    btn_pay: "Pay",
    status_uptodate: "Paid",
    remaining_prefix: "Due {amount}",
    no_group: "No group",
    sessions_count_short: "{count} sessions",
    tab_overview: "Overview & Parent",
    tab_enrollments: "Enrollments & Results",
    tab_payments: "Payments & Receipts",
    tab_attendance: "Attendance History",
    tab_documents: "Documents & Files",
    page_info: "Page {page} / {total}",
    btn_prev: "Previous",
    btn_next: "Next",

    timetable_title: "Weekly Timetable (Saturday → Friday)",
    timetable_subtitle: "Algerian school week — rooms, teachers & occupancy",
    timetable_empty_day: "No classes",
    groups_title: "Groups & Schedules",
    btn_new_group: "+ New Group",
    rooms_title: "Classrooms",
    btn_new_room: "+ Room",
    room_seats: "{count} seats",

    checkin_title: "Access Control & QR Check-In",
    checkin_help: "Scan student QR card or enter student ID / name (e.g. DZ-2026-0001).",
    checkin_placeholder: "DZ-2026-0001 or name...",
    checkin_auto_group: "Auto group (active enrollment)",
    btn_checkin: "Record Check-In",
    checkin_recent: "Recent Check-Ins",
    rollcall_title: "Quick Roll-Call by Group",
    rollcall_sub: "Present, Absent, Late or Excused in 1 click",
    att_history_title: "Attendance Log",
    filter_all_statuses: "All statuses",
    att_present: "Present",
    att_absent: "Absent",
    att_late: "Late",
    att_excused: "Excused",
    checkin_sessions_left: "Sessions left:",
    checkin_notify_wa: "Notify Parent (WhatsApp)",
    toast_already_checked: "Already checked in today",
    toast_checkin_saved: "Check-in saved!",
    toast_att_marked: "Attendance status updated",

    teachers_dir_title: "Teaching Staff & Payroll",
    teachers_dir_sub: "Click a teacher to view schedule, students, and payment history",
    teachers_search_placeholder: "Search teacher or subject...",
    btn_new_teacher: "+ New Teacher",
    btn_settle: "Settle",
    payout_pct: "{rate}% of tuition",
    payout_session: "{amount} / session",
    payout_hour: "{amount} / hour",
    payout_fixed: "Fixed {amount}",
    tab_t_groups: "Groups & Schedule",
    tab_t_sessions: "Completed Sessions",
    tab_t_payouts: "Payout History",

    programs_page_title: "Levels, Languages & Programs",
    programs_page_sub: "CEFR Languages, Academic Tutoring (BEM / BAC) and Training",
    btn_new_program: "+ Program",
    bm_monthly: "Monthly (4 sessions)",
    bm_package: "Session Pack",
    bm_module: "Full Level / Module",

    ftab_payroll: "Teacher Payroll",
    ftab_transactions: "Receipts & Income",
    ftab_unpaid: "Unpaid & Reminders",
    ftab_expenses: "Expenses",
    btn_new_expense: "+ Expense",
    btn_receipt_80: "Payment Paper",
    fin_monthly_rev: "Monthly Revenue",
    fin_monthly_exp: "Monthly Expenses",

    leads_title: "Leads CRM & Placement Tests",
    leads_sub: "Track inquiries (Facebook, Instagram, WhatsApp) through enrollment",
    btn_new_lead: "+ New Lead",
    btn_level_test: "Level Test",
    btn_convert_student: "Convert Student",
    lead_converted: "Converted",
    lead_status_new: "New",
    lead_status_test_scheduled: "Test Scheduled",
    lead_status_trial_done: "Trial Done",
    lead_status_converted: "Converted",
    lead_status_lost: "Lost",

    settings_title: "Institute Settings (Algeria)",
    stab_institute: "Institute & Legal Info",
    stab_academic: "Language & Billing",
    stab_roles: "Users & Teacher Accounts",
    set_name_fr: "Institute Name (FR)",
    set_name_ar: "Institute Name (AR)",
    set_wilaya: "Wilaya (58 Wilayas)",
    set_commune: "Commune",
    set_address: "Street Address",
    set_phone: "Phone",
    set_email: "Email",
    set_reg_fee: "Default Registration Fee (DA)",
    set_rc: "Commercial Register (RC)",
    set_nif: "Tax ID (NIF)",
    set_agrement: "License / Agrément N°",
    btn_save_settings: "Save Settings",
    set_lang_pref_title: "Interface Language",
    set_lang_pref_desc: "Switch instantly between French (LTR), English (LTR), and Arabic (RTL) across the whole app.",
    btn_switch_lang_now: "Switch Language (FR / EN / العربية)",
    set_currency_title: "Currency & DZ Billing",
    set_currency_desc: "Official currency: Algerian Dinar (DZD / DA). Supported methods: Cash, BaridiMob, CIB/Edahabia & CCP.",

    col_code: "Code",
    col_matricule: "Student ID",
    col_student: "Student",
    col_group: "Group",
    col_groups: "Active Groups",
    col_program: "Program",
    col_category: "Category",
    col_level: "Level",
    col_billing_mode: "Billing Mode",
    col_teacher: "Teacher",
    col_room: "Room",
    col_room_capacity: "Capacity",
    col_equipment: "Equipment",
    col_schedule: "Schedule",
    col_capacity: "Enrolled",
    col_price: "Price (DA)",
    col_remaining: "Due (DA)",
    col_paid: "Paid (DA)",
    col_balance: "Balance (DA)",
    col_track: "Track / Level",
    col_phone: "Parent / Phone",
    col_specialty: "Specialty",
    col_payout_model: "Pay Model",
    col_group_revenue: "Group Revenue",
    col_sessions: "Sessions",
    col_earned: "Earned",
    col_already_paid: "Paid Out",
    col_balance_due: "Balance Due",
    col_receipt_no: "Receipt N°",
    col_amount: "Amount (DA)",
    col_method: "Method",
    col_label: "Label",
    col_date: "Date",
    col_name: "Name",
    col_telephone: "Phone",
    col_source: "Source",
    col_interest: "Interest",
    col_status: "Status",
    col_score_level: "Score / Level",
    col_actions: "Actions",
    col_role: "Role",
    col_scope: "Access Scope",
    status_active: "Active",

    track_langues: "Languages",
    track_soutien: "Tutoring",
    track_both: "Languages + Tutoring",
    track_formation: "Training",

    method_cash: "Cash",
    method_cash_full: "Cash (Desk)",
    method_baridimob: "BaridiMob",
    method_cib: "CIB / Edahabia",
    method_ccp: "CCP / Transfer",

    btn_collect: "Collect",
    btn_collect_amount: "Collect {amount}",
    btn_whatsapp: "WhatsApp",
    empty_unpaid: "No pending balances.",
    empty_payments: "No payments recorded.",
    empty_groups: "No groups configured.",
    empty_students: "No students found.",
    empty_attendance: "No attendance records.",
    empty_teachers: "No teachers found.",
    empty_programs: "No programs found.",
    empty_rooms: "No rooms configured.",
    empty_expenses: "No expenses recorded.",
    empty_leads: "No leads found.",
    empty_search: "No results.",
    wa_reminder_msg: "Hello {name}, reminder from {school}: {amount} remaining for group {group}. Thank you.",
    wa_checkin_msg: "Hello, {name} checked in for class ({group}) today.",

    modal_new_student: "New Student (Languages & Tutoring)",
    modal_enroll: "Enroll Student in Group",
    modal_payment: "Collect Payment / Installment (DZD)",
    modal_qr_badge: "QR Student Card — {name}",
    modal_attestation: "Enrollment Certificate — {name}",
    modal_receipt: "Payment Receipt & Paper — {receipt}",
    modal_payout: "Settle Teacher Pay — {name}",
    modal_lead_test: "Record Placement Test",
    modal_new_group: "Create Group (Conflict Check)",
    modal_new_program: "New Program",
    modal_new_room: "New Room",
    modal_new_teacher: "New Teacher",
    modal_new_expense: "Record Expense",
    modal_new_lead: "New Lead",
    lbl_fullname_fr: "Full Name (Latin) *",
    lbl_fullname_ar: "Full Name (Arabic)",
    lbl_track: "Track",
    opt_track_langues: "Language School",
    opt_track_soutien: "Academic Tutoring",
    opt_track_both: "Languages + Tutoring",
    opt_cat_formation: "Pro Training",
    lbl_school_level: "School Level / Status",
    lbl_cefr_level: "Language Level (CEFR)",
    lbl_student_phone: "Student Phone",
    lbl_parent_name: "Parent / Guardian Name",
    lbl_parent_phone: "Parent Phone (WhatsApp)",
    lbl_wilaya: "Wilaya",
    lbl_commune: "Commune",
    btn_create_student_qr: "Create Student + QR ID",
    lbl_group_req: "Group *",
    lbl_discount: "Discount / Sibling (DA)",
    lbl_discount_reason: "Discount reason",
    ph_discount_reason: "Sibling discount, bundle...",
    btn_validate_enroll: "Confirm Enrollment",
    lbl_pay_type: "Type",
    opt_pay_tuition: "Tuition / Installment",
    opt_pay_reg: "Registration Fee",
    opt_pay_book: "Book / Materials",
    lbl_amount_req: "Amount (DA) *",
    lbl_pay_method: "Payment Method",
    lbl_pay_ref: "Reference (BaridiMob/CIB)",
    lbl_pay_period: "Description / Period",
    val_default_period: "Monthly / Installment",
    btn_collect_receipt: "Collect & Generate Paper",
    lbl_period: "Period",
    val_default_payout_period: "December 2026 Settlement",
    lbl_amount_paid: "Amount Paid (DA)",
    lbl_notes: "Notes",
    btn_confirm_payout: "Confirm Teacher Payout",
    lbl_test_score: "Test Score",
    lbl_rec_level: "Recommended Level",
    btn_update: "Update",
    lbl_group_code: "Group Code *",
    lbl_group_name: "Group Name *",
    lbl_days: "Days",
    lbl_start_time: "Start",
    lbl_end_time: "End",
    lbl_max_cap: "Max Capacity",
    btn_create_group: "Create Group",
    lbl_level_track: "Level / Track",
    lbl_prog_name_fr: "Program Name (FR/EN)",
    lbl_prog_name_ar: "Program Name (AR)",
    lbl_default_price: "Default Price (DA)",
    lbl_sessions_cycle: "Sessions / Cycle",
    btn_save_program: "Save Program",
    lbl_room_name: "Room Name",
    lbl_capacity: "Capacity",
    lbl_equipment: "Equipment",
    val_default_equipment: "Whiteboard, AC",
    btn_add_room: "Add Room",
    lbl_fullname: "Full Name",
    lbl_payout_model: "Pay Model",
    opt_model_pct: "Revenue Percentage (%)",
    opt_model_session: "Per Session (DA)",
    opt_model_hour: "Per Hour (DA)",
    opt_model_fixed: "Fixed Monthly Salary (DA)",
    lbl_rate: "Rate (% or DA)",
    btn_add_teacher: "Add Teacher",
    opt_exp_supplies: "Supplies / Printing",
    opt_exp_rent: "Rent",
    opt_exp_bills: "Utilities / Internet",
    opt_exp_ads: "Social Media Ads",
    opt_exp_other: "Other",
    btn_save_expense: "Save Expense",
    opt_src_visit: "Walk-in",
    lbl_interested_in: "Interested in",
    btn_add_lead: "Add Lead",
    btn_print_card: "Print Student Card",
    btn_print_receipt: "Print 80mm Ticket",
    btn_print_attestation: "Print Certificate",
    receipt_no_lbl: "RECEIPT N°:",
    receipt_date_lbl: "Date:",
    receipt_student_lbl: "Student:",
    receipt_obj_lbl: "Item:",
    receipt_mode_lbl: "Method:",
    receipt_paid_lbl: "AMOUNT PAID:",
    receipt_rem_lbl: "Balance due:",
    receipt_thanks: "Thank you for your trust — Merci pour votre confiance",
    att_doc_title: "ENROLLMENT & LEVEL CERTIFICATE — ATTESTATION",
    att_certify: "The administration certifies that the learner:",
    att_matricule: "Student ID:",
    att_track: "Track:",
    att_level: "Academic / Language Level:",
    att_wilaya: "Wilaya / Commune:",
    att_enrolled_in: "Is officially enrolled in the following group(s):",
    att_delivered: "Issued for administrative purposes.",
    att_stamp: "Administration Signature & Stamp",
    notif_unpaid: "{count} unpaid installment(s) ({amount})",
    notif_teachers: "Teacher payables remaining: {amount}",
    notif_leads: "{count} lead(s) awaiting placement/enrollment",
    notif_none: "No urgent alerts.",
    toast_student_created: "Student created: {matricule}",
    toast_enroll_saved: "Enrollment saved!",
    toast_receipt_paid: "Receipt {receipt} collected",
    toast_payout_saved: "Teacher payout recorded",
    toast_lead_updated: "Lead updated",
    toast_lead_converted: "Converted to student: {matricule}",
    toast_group_created: "Group created with no conflicts!",
    toast_program_added: "Program added",
    toast_room_added: "Room added",
    toast_teacher_added: "Teacher added",
    toast_expense_saved: "Expense saved",
    toast_lead_added: "Lead added",
    toast_settings_saved: "Settings saved!",

    tp_title: "Teacher Portal — My Groups & Students",
    tp_subtitle: "Manage your classes, view enrolled students, take attendance & send class reports to administration",
    tp_select_teacher: "Teacher:",
    tp_my_groups: "My Assigned Classes",
    tp_my_students: "My Students",
    tp_send_report: "Send Class Report",
    tp_report_history: "Submitted Reports",
    tp_topic_lbl: "Lesson Topic / Chapter Covered *",
    tp_topic_ph: "e.g., B1 Grammar — Past tense & oral practice",
    tp_homework_lbl: "Homework / Assignment",
    tp_homework_ph: "e.g., Workbook p.42 + presentation prep",
    tp_obs_lbl: "Observations (attendance, discipline, progress)",
    tp_obs_ph: "Pedagogical notes for administration...",
    btn_submit_report: "Send Report to Admin",
    toast_report_sent: "Class report sent to administration!",
    reports_title: "Teacher Class Reports",
    reports_sub: "Daily class summaries sent by teachers after each session",
    col_topic: "Topic Covered",
    col_homework: "Homework",
    col_observations: "Observations",
    status_submitted: "Submitted",
    status_reviewed: "Reviewed",
    btn_mark_reviewed: "Mark Reviewed",
    toast_report_reviewed: "Report marked as reviewed",
    empty_reports: "No class reports submitted yet.",

    lbl_birth_date: "Date of Birth",
    lbl_minor_flag: "Minor student (-18 yrs): Parent phone required",
    lbl_parent_relation: "Relationship",
    rel_father: "Father",
    rel_mother: "Mother",
    rel_guardian: "Legal Guardian",
    lbl_parent_email: "Parent Email",
    badge_minor: "Minor (-18)",
    badge_adult: "Adult (18+)",
    parent_card_title: "Parent / Legal Guardian Info",
    err_minor_parent_req: "Student is under 18: Parent name and phone number are required.",
    btn_edit_student: "Edit Profile",
    toast_student_updated: "Student profile updated!",

    doc_upload_title: "Upload Document to Student File (Dynamic)",
    doc_type_lbl: "Document Type",
    doc_type_cni: "ID Card (CNI / Passport)",
    doc_type_birth: "Birth Certificate",
    doc_type_photo: "Passport Photo",
    doc_type_parent_auth: "Parental Authorization (-18)",
    doc_type_diploma: "School Certificate / Diploma",
    doc_type_other: "Other Paper",
    doc_title_lbl: "Custom Label",
    doc_title_ph: "e.g., Father ID / Medical note...",
    doc_file_lbl: "File (PDF, JPG, PNG...)",
    btn_upload_doc: "Upload Document",
    btn_download: "Open / Download",
    btn_delete: "Delete",
    toast_doc_uploaded: "Document uploaded!",
    toast_doc_deleted: "Document deleted",
    empty_documents: "No documents uploaded yet.",

    lbl_duration_type: "Cycle / Duration Format",
    dur_sessions: "Number of Séances / Cycle",
    dur_months: "By Months",
    dur_level: "By Full Level",
    lbl_cycle_count: "Quantity (Séances / Months / Levels)",
    lbl_sessions_per_week: "Sessions / Week",
    sessions_per_week_badge: "{count} session(s)/wk",
    lbl_sessions_per_cycle: "Calculated Sessions / Cycle",
    lbl_price_override: "Custom Price (DA, optional)",

    outcome_in_progress: "In Progress",
    outcome_graduated: "Passed / Graduated",
    outcome_failed: "Failed / Repeat",
    btn_evaluate: "Evaluate (Pass / Fail)",
    modal_evaluate: "Academic Result — {name}",
    lbl_academic_result: "Level Outcome",
    lbl_final_score: "Final Grade / Score",
    lbl_eval_notes: "Evaluation Notes",
    btn_save_outcome: "Save Result",
    toast_outcome_saved: "Academic result saved!",
    btn_print_diploma: "Success Certificate",

    paper_tab_fr: "Official Paper (French — A4)",
    paper_tab_80: "80mm Thermal Ticket",
    btn_print_paper_fr: "Print French Official Paper",
    paper_fr_title: "ATTESTATION & REÇU DE PAIEMENT OFFICIEL",
    paper_fr_subtitle: "Official French payment certificate for school & language tuition fees",

    lbl_teacher_login: "Teacher Login Username (optional)",
    lbl_teacher_pass: "Initial Password",
    users_accounts_title: "Teacher & Staff User Accounts",
    btn_create_account: "+ Create Account",
    col_username: "Username",
    modal_login: "Account Sign In (Admin / Teacher)",
    lbl_username: "Username *",
    lbl_password: "Password *",
    btn_login: "Sign In",
    btn_logout: "Log Out",
    toast_login_ok: "Signed in as {name}",
    toast_user_created: "User account created!",
    reports_admin_title: "Teacher Class Reports",
    reports_admin_sub: "Daily class summaries & attendance reports sent by teachers after each session",
    btn_refresh: "Refresh",
    col_att_summary: "Attendance",
    dash_exec_sub: "Real-time DZD treasury, tuition collection & academic operations",
    qa_finance: "Cashbox & Debts",
    qa_qr: "QR Check-In",
    total_volume_lbl: "Total",
    logo_title: "Institute Logo & Visual Identity",
    logo_sub: "Shown in the sidebar, QR card, official receipts (FR), attestations, and diplomas.",
    btn_upload_logo: "Upload Logo (PNG / SVG / JPG)",
    btn_reset_logo: "Default Logo",
    logo_presets_lbl: "Built-in presets:",
    toast_logo_saved: "Institute logo updated",
    toast_logo_reset: "Default logo restored",
    lbl_comp_mode: "Contract & Salary Agreement",
    lbl_agreement_type: "Agreement Type",
    opt_comp_contract: "Contract / Commission / Per Session",
    opt_comp_salary: "Fixed Monthly Salary",
    lbl_contract_subtype: "Contract Category",
    ct_share: "Revenue Share % Contract",
    ct_vacataire: "Per-Session / Hourly Contractor",
    ct_cdd: "Fixed-Term Contract (CDD)",
    ct_cdi: "Permanent / Salaried (CDI)",
    lbl_monthly_salary: "Monthly Fixed Salary (DA)",
    lbl_contract_start: "Start Date",
    lbl_contract_end: "End Date",
    lbl_contract_ref: "Contract Ref",
    lbl_contract_terms: "Contract Terms / Notes",
    ph_contract_terms: "Schedule commitments, percentage split, bonus clauses...",
    lbl_auto_account_hint: "Teacher Account (auto-generated if left blank)",
    ph_auto_gen: "Auto-generated if empty",
    modal_teacher_creds: "Teacher Account — {name}",
    creds_created_desc: "Share these credentials with the teacher. They can change their username and password anytime.",
    creds_reset_desc: "New temporary login credentials generated for this teacher:",
    creds_change_later_note: "The teacher can update their username and password later from their portal.",
    btn_copy: "Copy",
    toast_copied: "Copied to clipboard",
    btn_change_creds: "Username & Password",
    lbl_current_pass: "Current Password *",
    lbl_new_username: "New Username",
    lbl_new_pass: "New Password (optional)",
    btn_save_creds: "Update Account",
    toast_creds_updated: "Credentials updated!",
    badge_salary_short: "Fixed Salary",
    badge_contract_short: "Contract",
    btn_edit_contract: "Edit Contract / Salary",
    btn_contract_short: "Contract",
    btn_print_contract: "Print Contract",
    btn_print_payslip: "Print Payslip (DZ Law)",
    dz_payroll_title: "Algerian Statutory Payroll (Labor Law • CNAS 9% • IRG Art. 104)",
    lbl_base_salary: "Base Salary (DA) — SNMG 24,000 DA",
    lbl_iep: "Seniority Bonus / IEP (DA)",
    lbl_perf_bonus: "Performance Bonus PRI/PRC (DA)",
    lbl_panier: "Meal Allowance / Panier (DA — CNAS exempt)",
    lbl_transport: "Transport Allowance (DA — CNAS exempt)",
    lbl_extra_fixed: "Other Fixed Amount / Bonus (DA)",
    lbl_extra_pct: "Additional Percentage (% of tuition revenue)",
    lbl_cnas_number: "Social Security N° (CNAS)",
    lbl_family_situation: "Family Status",
    opt_fam_single: "Single",
    opt_fam_married: "Married",
    opt_fam_married_kids: "Married with children",
    lbl_cnas_apply: "Apply Algerian CNAS (9%) & Progressive IRG Tax 2026",
    lbl_gross_salary: "Gross Salary",
    lbl_cnas_emp: "CNAS Deduction (9%)",
    lbl_irg_tax: "IRG Income Tax",
    lbl_net_salary: "Net Payable Salary",
    lbl_cnas_employer: "Employer CNAS (26%)",
    lbl_hybrid_bonus_box: "Optional Add-ons (% share or other fixed amount)",
    modal_edit_contract: "Contract & Salary — {name}",
    btn_save_contract: "Save Contract",
    toast_contract_saved: "Contract & salary settings updated!",
    doc_contract_title: "Teacher Contract",
    doc_salary_title: "Teacher Salary Sheet",
    tab_t_contract: "Contract & Salary",
    lbl_teacher_account_box: "Teacher Portal Access",
    btn_reset_teacher_pass: "Generate New Password",
    lbl_payout_category: "Payment Nature",
    tp_scoped_members_sub: "Only students enrolled in your assigned classes appear here",
    tp_all_my_classes: "All my classes",
    btn_mark_all_present: "Mark All Present",
    toast_all_present: "All members of {code} marked Present",
    btn_submit_att_and_report: "Save Attendance & Send to Administration",
    btn_print_decharge: "Signed Voucher",
    teacher_payouts_history_title: "Teacher Payment History (Vouchers to Sign)",
    col_decharge_no: "Voucher No.",
    modal_decharge: "Signed Payment Voucher — {receipt}",
    btn_print_signed_paper: "Print Voucher to Sign",
    btn_receipt_paper: "Receipt / Paper",
    set_wa_pay_mode: "WhatsApp Payment Thank-You (Parent)",
    set_wa_abs_mode: "WhatsApp Absence Alert (Parent)",
    opt_wa_manual: "Manual (WhatsApp Button)",
    opt_wa_auto: "Automatic (Open on payment)",
    opt_wa_abs_auto: "Automatic (Open when absent)",
    wa_mode_manual_short: "Manual",
    wa_mode_auto_short: "Auto on Payment",
    wa_mode_abs_auto_short: "Auto on Absence",
    chk_send_wa_pay_thanks: "Automatically open WhatsApp Thank-You to parent",
    btn_wa_pay_thanks: "WhatsApp Thank-You Parent",
    btn_wa_short: "WhatsApp",
    btn_wa_absent: "WhatsApp Parent",
    btn_wa_absent_count: "WhatsApp Absents ({count})",
    modal_report_absents: "Absent Students — {group} ({date})",
    desc_report_absents: "Click WhatsApp to inform each parent that their child did not attend today:",
    toast_no_parent_phone: "No parent phone number saved for this student",
    toast_wa_opened: "WhatsApp message prepared for parent",
    toast_wa_auto_opened: "Auto WhatsApp notification opened for parent",
    toast_wa_mode_saved: "WhatsApp mode updated",
  },
};

const WEEK_DAYS = [
  { key: "sam", fr: "Samedi", en: "Saturday", ar: "السبت", tokens: ["sam", "samedi", "sat", "saturday", "السبت"] },
  { key: "dim", fr: "Dimanche", en: "Sunday", ar: "الأحد", tokens: ["dim", "dimanche", "sun", "sunday", "الأحد"] },
  { key: "lun", fr: "Lundi", en: "Monday", ar: "الإثنين", tokens: ["lun", "lundi", "mon", "monday", "الإثنين"] },
  { key: "mar", fr: "Mardi", en: "Tuesday", ar: "الثلاثاء", tokens: ["mar", "mardi", "tue", "tuesday", "الثلاثاء"] },
  { key: "mer", fr: "Mercredi", en: "Wednesday", ar: "الأربعاء", tokens: ["mer", "mercredi", "wed", "wednesday", "الأربعاء"] },
  { key: "jeu", fr: "Jeudi", en: "Thursday", ar: "الخميس", tokens: ["jeu", "jeudi", "thu", "thursday", "الخميس"] },
  { key: "ven", fr: "Vendredi", en: "Friday", ar: "الجمعة", tokens: ["ven", "vendredi", "fri", "friday", "الجمعة"] },
];

const ROLES = [
  { id: "director", initials: "DR", nameFr: "Direction", nameEn: "Management", nameAr: "الإدارة", labelKey: "role_director_short", roleKey: "role_director" },
  { id: "reception", initials: "RC", nameFr: "Samira (Accueil)", nameEn: "Samira (Front Desk)", nameAr: "سميرة (الاستقبال)", labelKey: "role_reception_short", roleKey: "role_reception" },
  { id: "accounting", initials: "CP", nameFr: "Comptabilité", nameEn: "Accounting", nameAr: "المحاسبة", labelKey: "role_accounting_short", roleKey: "role_accounting" },
  { id: "teacher", initials: "PR", nameFr: "Espace Enseignant", nameEn: "Teacher Portal", nameAr: "فضاء الأستاذ", labelKey: "role_teacher_short", roleKey: "role_teacher" },
];

const state = {
  lang: "fr",
  view: "dashboard",
  role: "director",
  authToken: localStorage.getItem("madrassati_token") || "",
  authUser: null,
  settings: null,
  dashboardData: null,
  wilayas: [],
  groups: [],
  programs: [],
  rooms: [],
  teachers: [],
  students: [],
  payments: [],
  teacherPayouts: [],
  expenses: [],
  leads: [],
  reports: [],
  users: [],
  teacherWorkspace: null,
  selectedTeacherId: null,
  tpSelectedGroupId: "",
  tpRollcallDraft: {},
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

function jsonAttr(val) {
  return esc(JSON.stringify(val));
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
  const icon = isError
    ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`
    : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34D399" stroke-width="2.4" stroke-linecap="round"><path d="M20 6L9 17l-5-5"/></svg>`;
  el.innerHTML = `${icon}<span>${esc(msg)}</span>`;
  el.className = `toast ${isError ? "error" : ""}`;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add("hidden"), 3500);
}

function tablePersonHtml(primaryHtml, subHtml = "", rawName = "", tone = "") {
  const toneCls = tone ? ` tone-${tone}` : "";
  return `
    <div class="table-person">
      <div class="table-avatar${toneCls}">${esc(initials(rawName || "AL"))}</div>
      <div style="min-width:0;">
        <div>${primaryHtml}</div>
        ${subHtml ? `<small style="color:var(--text-muted)">${subHtml}</small>` : ""}
      </div>
    </div>`;
}

async function api(path, opts = {}) {
  const headers = { ...(opts.headers || {}) };
  const isFormData = typeof FormData !== "undefined" && opts.body instanceof FormData;
  if (opts.body && !isFormData && !headers["Content-Type"]) {
    headers["Content-Type"] = "application/json";
  }
  if (state.authToken && !headers["Authorization"]) {
    headers["Authorization"] = `Bearer ${state.authToken}`;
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
  const user = state.authUser;
  if (user) {
    state.role = user.role === "admin" ? "director" : user.role;
    if (user.teacher_id) state.selectedTeacherId = user.teacher_id;
  }
  const r = ROLES.find((x) => x.id === state.role) || ROLES[0];
  const displayName = user
    ? user.display_name
    : state.lang === "ar"
      ? r.nameAr
      : state.lang === "en"
        ? r.nameEn
        : r.nameFr;
  const init = initials(displayName) || r.initials;
  document.getElementById("sidebarUserAvatar").textContent = init;
  document.getElementById("sidebarUserName").textContent = displayName;
  document.getElementById("sidebarUserRole").textContent = t(r.roleKey);
  document.getElementById("topUserAvatar").textContent = init;
  document.getElementById("topUserRoleLabel").textContent = user ? user.display_name.split(" ")[0] : t(r.labelKey);

  const isTeacherOnly = state.role === "teacher";
  const teacherAllowed = new Set(["teacher-portal", "groups"]);
  document.querySelectorAll(".nav-item[data-view]").forEach((btn) => {
    btn.style.display = isTeacherOnly && !teacherAllowed.has(btn.dataset.view) ? "none" : "";
  });
  ["quickNewStudentBtn", "openGroupModalBtn", "openRoomModalBtn"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.style.display = isTeacherOnly ? "none" : "";
  });
}

window.switchLanguage = function (lang) {
  if (!["fr", "en", "ar"].includes(lang)) return;
  state.lang = lang;
  applyLanguage();
  renderActiveViewFromCache();
};

window.cycleLanguage = function () {
  const order = ["fr", "en", "ar"];
  const next = order[(order.indexOf(state.lang) + 1) % order.length];
  switchLanguage(next);
};

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll(".lang-seg-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === state.lang);
  });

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
    const execTitle = document.getElementById("dashExecTitle");
    if (execTitle) execTitle.textContent = `${schoolTitle} — ${state.settings.wilaya || ""}`;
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
  if (state.view === "teacher-portal" && state.teacherWorkspace) return renderTeacherPortal();
  if (state.view === "reports" && state.reports) return renderReportsView();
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
    if (state.view === "teacher-portal") await loadTeacherPortal();
    if (state.view === "reports") await loadReportsView();
    if (state.view === "programs") await loadProgramsView();
    if (state.view === "finance") await loadFinance();
    if (state.view === "leads") await loadLeads();
    if (state.view === "settings") await loadSettings();
  } catch (err) {
    showToast(err.message, true);
  }
}

function getActiveLogoSrc() {
  const custom = state.settings && state.settings.logo_data;
  return custom ? custom : "/static/logo.svg";
}

function applyLogoUI() {
  const src = getActiveLogoSrc();
  const sidebarImg = document.getElementById("sidebarBrandLogo");
  if (sidebarImg) sidebarImg.src = src;
  const previewImg = document.getElementById("settingsLogoPreview");
  if (previewImg) previewImg.src = src;
  const favicon = document.getElementById("appFavicon");
  if (favicon) favicon.href = src;
  document.querySelectorAll("#logoPresetGrid .logo-preset-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.preset === src);
  });
}

async function loadBootstrap() {
  const [settings, wilayas] = await Promise.all([api("/api/settings"), api("/api/wilayas")]);
  state.settings = settings;
  state.wilayas = wilayas;
  document.getElementById("sidebarWilaya").textContent = settings.wilaya;
  applyLogoUI();
  if (state.authToken) {
    try {
      const me = await api("/api/auth/me");
      if (me && me.username) {
        state.authUser = me;
        state.role = me.role === "admin" ? "director" : me.role;
        if (me.teacher_id) state.selectedTeacherId = me.teacher_id;
      } else {
        state.authToken = "";
        localStorage.removeItem("madrassati_token");
      }
    } catch (_) {
      state.authToken = "";
      localStorage.removeItem("madrassati_token");
    }
  }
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
  const w = 560;
  const h = 215;
  const padL = 46;
  const padR = 14;
  const padT = 16;
  const padB = 30;
  const innerW = w - padL - padR;
  const innerH = h - padT - padB;
  const maxVal = Math.max(1000, ...series.flatMap((d) => [d.revenue_dzd, d.expenses_dzd]));
  const slotW = innerW / series.length;
  const barW = Math.min(20, slotW * 0.34);

  const defs = `
    <defs>
      <linearGradient id="revBarGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#10B981" />
        <stop offset="100%" stop-color="#087F70" />
      </linearGradient>
      <linearGradient id="expBarGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F87171" />
        <stop offset="100%" stop-color="#DC2626" />
      </linearGradient>
    </defs>`;

  const gridLines = [0, 0.5, 1]
    .map((f) => {
      const y = padT + innerH * (1 - f);
      const val = Math.round(maxVal * f);
      const shortVal = val >= 1000 ? `${Math.round(val / 1000)}k` : `${val}`;
      return `
        <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${f === 0 ? "rgba(15,23,42,0.14)" : "rgba(15,23,42,0.07)"}" ${f > 0 ? 'stroke-dasharray="3 3"' : ""} />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" font-size="10.5" fill="#64748B">${shortVal}</text>`;
    })
    .join("");

  const bars = series
    .map((d, idx) => {
      const cx = padL + idx * slotW + slotW / 2;
      const revH = Math.max(4, (d.revenue_dzd / maxVal) * innerH);
      const expH = Math.max(d.expenses_dzd > 0 ? 4 : 0, (d.expenses_dzd / maxVal) * innerH);
      return `
        <g style="cursor:pointer;" onmousemove="showChartTooltip(event, ${jsonAttr(d.label)}, ${d.revenue_dzd}, ${d.expenses_dzd})" onmouseleave="hideChartTooltip()">
          <rect x="${padL + idx * slotW + 2}" y="${padT}" width="${slotW - 4}" height="${innerH}" rx="6" fill="transparent" />
          <rect x="${cx - barW - 2}" y="${padT + innerH - revH}" width="${barW}" height="${revH}" rx="5" fill="url(#revBarGrad)" />
          <rect x="${cx + 2}" y="${padT + innerH - expH}" width="${barW}" height="${expH}" rx="5" fill="url(#expBarGrad)" />
          <text x="${cx}" y="${h - 8}" text-anchor="middle" font-size="11" font-weight="600" fill="#64748B">${esc(d.label)}</text>
        </g>`;
    })
    .join("");

  box.innerHTML = `<svg viewBox="0 0 ${w} ${h}" width="100%" height="${h}" role="img" aria-label="Cash flow chart">${defs}${gridLines}${bars}</svg>`;
}

function renderMethodDonutChart(methods, totalRev) {
  const box = document.getElementById("methodDonutBox");
  if (!box) return;
  const colorMap = { cash: "#087F70", baridimob: "#D97706", cib: "#2563EB", ccp: "#64748B" };
  const r = 50;
  const c = 2 * Math.PI * r;
  let offset = 0;
  const entries = Object.entries(methods || {}).filter(([, val]) => val > 0);
  const segs = entries.length === 0
    ? `<circle cx="68" cy="68" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="14" />`
    : entries
        .map(([k, val]) => {
          const frac = val / Math.max(1, totalRev);
          const dash = Math.max(2, frac * c);
          const seg = `<circle cx="68" cy="68" r="${r}" fill="none" stroke="${colorMap[k] || "#087F70"}" stroke-width="14" stroke-dasharray="${dash} ${c}" stroke-dashoffset="${-offset}" transform="rotate(-90 68 68)" />`;
          offset += dash;
          return seg;
        })
        .join("");

  const compactTotal = totalRev >= 1000 ? `${(totalRev / 1000).toFixed(totalRev % 1000 === 0 ? 0 : 1)}k` : `${totalRev}`;
  box.innerHTML = `
    <svg width="136" height="136" viewBox="0 0 136 136" role="img" aria-label="Payment methods distribution">
      <circle cx="68" cy="68" r="${r}" fill="none" stroke="#F1F5F9" stroke-width="14" />
      ${segs}
    </svg>
    <div class="donut-center-text">
      <div class="donut-center-lbl">${esc(t("total_volume_lbl"))}</div>
      <div class="donut-center-val amt">${esc(compactTotal)} ${state.lang === "ar" ? "دج" : "DA"}</div>
    </div>`;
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

  const methods = data.revenue_by_method || {};
  const totalRev = Math.max(1, Object.values(methods).reduce((a, b) => a + b, 0));
  const rawTotalRev = Object.values(methods).reduce((a, b) => a + b, 0);
  renderMethodDonutChart(methods, rawTotalRev);
  const methodColors = { cash: "#087F70", baridimob: "#D97706", cib: "#2563EB", ccp: "#64748B" };
  document.getElementById("methodBars").innerHTML = Object.entries(methods)
    .map(([key, val]) => {
      const pct = Math.round((val / totalRev) * 100);
      const col = methodColors[key] || "#087F70";
      return `
      <div class="method-row">
        <div class="method-row-top">
          <span style="display:inline-flex;align-items:center;gap:6px;"><span class="legend-dot" style="background:${col};"></span>${esc(methodLabel(key, true))}</span>
          <span>${fmtAmtHtml(val)} <small style="color:var(--text-muted)">(${pct}%)</small></span>
        </div>
        <div class="bar-track"><div class="bar-fill" style="width:${pct}%;background:${col};"></div></div>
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
        <div class="bar-track"><div class="bar-fill" style="width:${payrollPct}%;background:#2563EB;"></div></div>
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
              ? `<div class="btn-row"><button class="btn btn-secondary btn-xs" onclick="printPaymentReceipt(${jsonAttr(tx.receipt_payload)})">${esc(t("btn_receipt_paper"))}</button><button class="btn btn-whatsapp btn-xs" onclick="sendWhatsAppPaymentThanks(${jsonAttr(tx.receipt_payload)})">${esc(t("btn_wa_short"))}</button></div>`
              : tx.teacher_payout_payload
              ? `<button class="btn btn-secondary btn-xs" onclick="printTeacherPayoutReceipt(${jsonAttr(tx.teacher_payout_payload)})">${esc(t("btn_print_decharge"))}</button>`
              : tx.party_type === "teacher"
              ? `<button class="btn btn-secondary btn-xs" onclick="openTeacherProfile(${tx.party_id})">${esc(t("btn_profile"))}</button>`
              : `<span style="color:var(--text-muted)">—</span>`;
            const tone = tx.direction === "out" ? "amber" : tx.party_type === "teacher" ? "cobalt" : "";
            return `
            <tr>
              <td><strong>${ltr(tx.tx_id)}</strong></td>
              <td>${tablePersonHtml(`<strong>${esc(partyDisplay)}</strong>`, ltr(tx.party_sub), partyDisplay, tone)}</td>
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
              <td>${tablePersonHtml(`<a href="#" onclick="openStudentProfile(${u.student_id});return false;" style="color:inherit;text-decoration:none;"><strong>${esc(u.student_name)}</strong></a>`, ltr(u.matricule), u.student_name, "amber")}</td>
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
            <td><small>${esc(g.schedule_days)}</small><br>${ltr(`${g.start_time}-${g.end_time}`)} <span class="badge badge-slate" style="margin-inline-start:4px;">${esc(t("sessions_per_week_badge", { count: g.sessions_per_week || 1 }))}</span></td>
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
                    .map((e) => {
                      const out = e.academic_result && e.academic_result !== "in_progress"
                        ? ` <span class="badge ${e.academic_result === "graduated" ? "badge-green" : "badge-red"}">${esc(t(`outcome_${e.academic_result}`))}</span>`
                        : "";
                      return `<div><strong>${ltr(e.group_code)}</strong> <small>(${esc(t("sessions_count_short", { count: e.sessions_remaining }))})</small>${out}</div>`;
                    })
                    .join("");
            const balBadge =
              s.total_remaining_dzd > 0
                ? `<span class="badge badge-amber">${esc(t("remaining_prefix", { amount: fmtDZD(s.total_remaining_dzd) }))}</span>`
                : `<span class="badge badge-green">${esc(t("status_uptodate"))}</span>`;
            const minorTag = s.is_minor
              ? `<span class="badge badge-amber" style="margin-inline-start:6px;">${esc(t("badge_minor"))}</span>`
              : "";
            const firstEnrId = s.enrollments[0]?.id || "";
            const mainName = state.lang === "ar" && s.full_name_ar ? s.full_name_ar : s.full_name;
            const subName = state.lang === "ar" ? s.full_name : (s.full_name_ar || "");
            const tone = s.school_track === "langues" ? "cobalt" : s.school_track === "both" ? "amber" : "";
            return `
            <tr>
              <td><strong>${ltr(s.matricule)}</strong></td>
              <td>${tablePersonHtml(`<a href="#" onclick="openStudentProfile(${s.id});return false;" style="color:inherit;text-decoration:none;"><strong>${esc(mainName)}</strong></a>${minorTag}`, esc(subName), s.full_name, tone)}</td>
              <td>
                <span class="badge ${s.school_track === "langues" ? "badge-blue" : s.school_track === "both" ? "badge-amber" : "badge-green"}">${esc(trackLabel(s.school_track))}</span><br>
                <small>${esc(s.academic_level)} • ${ltr(s.placement_level)}</small>
              </td>
              <td>${esc(s.parent_name || "-")}${s.parent_relation ? ` <small style="color:var(--text-muted)">(${esc(relationLabel(s.parent_relation))})</small>` : ""}<br><small>${ltr(s.parent_phone || s.phone)}</small></td>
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

function normalizeParentRelation(rel) {
  const v = String(rel || "").trim().toLowerCase();
  if (v === "father" || v === "père" || v === "pere") return "father";
  if (v === "mother" || v === "mère" || v === "mere") return "mother";
  if (v === "guardian" || v === "tuteur") return "guardian";
  return rel || "";
}

function relationLabel(rel) {
  const norm = normalizeParentRelation(rel);
  const map = { father: "rel_father", mother: "rel_mother", guardian: "rel_guardian" };
  return map[norm] ? t(map[norm]) : (rel || "-");
}

function docTypeLabel(dt) {
  const map = {
    cni: "doc_type_cni",
    birth_cert: "doc_type_birth",
    photo: "doc_type_photo",
    parent_auth: "doc_type_parent_auth",
    diploma: "doc_type_diploma",
    other: "doc_type_other",
  };
  return map[dt] ? t(map[dt]) : (dt || "-");
}

function outcomeBadge(result) {
  const r = result || "in_progress";
  const cls = r === "graduated" ? "badge-green" : r === "failed" ? "badge-red" : "badge-blue";
  return `<span class="badge ${cls}">${esc(t(`outcome_${r}`))}</span>`;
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
  const docs = s.documents || [];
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
            <span class="badge ${s.is_minor ? "badge-amber" : "badge-slate"}">${esc(s.is_minor ? t("badge_minor") : t("badge_adult"))}${s.age !== null && s.age !== undefined ? ` (${s.age})` : ""}</span>
            <span>${esc(s.academic_level)} • ${esc(s.placement_level)}</span>
            <span>• ${esc(s.wilaya)}</span>
          </div>
        </div>
      </div>
      <div class="btn-row">
        <button class="btn btn-secondary btn-sm" onclick="openEditStudentModal(${s.id})">${esc(t("btn_edit_student"))}</button>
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
      <div class="kpi-card"><div class="kpi-label">${esc(t("tab_documents"))}</div><div class="kpi-value">${docs.length}</div></div>
    </div>

    <div class="panel" style="margin-top:14px;">
      <div class="panel-header wrap-header">
        <div class="segmented-tabs" id="spTabs">
          <button type="button" class="seg-btn active" onclick="switchSubTab('sp','overview',this)">${esc(t("tab_overview"))}</button>
          <button type="button" class="seg-btn" onclick="switchSubTab('sp','enrollments',this)">${esc(t("tab_enrollments"))}</button>
          <button type="button" class="seg-btn" onclick="switchSubTab('sp','payments',this)">${esc(t("tab_payments"))}</button>
          <button type="button" class="seg-btn" onclick="switchSubTab('sp','attendance',this)">${esc(t("tab_attendance"))}</button>
          <button type="button" class="seg-btn" onclick="switchSubTab('sp','documents',this)">${esc(t("tab_documents"))} (${docs.length})</button>
        </div>
      </div>

      <div class="ptab-pane active" id="sp-overview">
        <div class="form-grid">
          <div class="mini-card">
            <strong>${esc(t("parent_card_title"))}</strong>
            <p style="margin:6px 0 2px;"><strong>${esc(s.parent_name || "-")}</strong> (${esc(relationLabel(s.parent_relation))})</p>
            <p style="margin:0;color:var(--text-muted);">${ltr(s.parent_phone || "-")}${s.parent_email ? ` • ${esc(s.parent_email)}` : ""}</p>
          </div>
          <div class="mini-card">
            <strong>${esc(t("lbl_student_phone"))} &amp; ${esc(t("lbl_birth_date"))}</strong>
            <p style="margin:6px 0 2px;">${ltr(s.phone || "-")}</p>
            <p style="margin:0;color:var(--text-muted);">${esc(s.birth_date || "-")} • ${esc(s.is_minor ? t("badge_minor") : t("badge_adult"))}</p>
          </div>
          <div class="mini-card"><strong>${esc(t("lbl_wilaya"))}</strong><p>${esc(s.wilaya)} — ${esc(s.commune || "-")}</p></div>
          <div class="mini-card"><strong>${esc(t("lbl_notes"))}</strong><p>${esc(s.notes || "-")}</p></div>
        </div>
      </div>

      <div class="ptab-pane" id="sp-enrollments">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>${esc(t("col_code"))}</th><th>${esc(t("col_group"))}</th><th>${esc(t("col_teacher"))}</th><th>${esc(t("col_paid"))}</th><th>${esc(t("col_remaining"))}</th><th>${esc(t("col_sessions"))}</th><th>${esc(t("lbl_academic_result"))}</th><th>${esc(t("col_actions"))}</th></tr></thead>
            <tbody>
              ${s.enrollments.length === 0 ? `<tr><td colspan="8" class="empty-cell">${esc(t("no_group"))}</td></tr>` : s.enrollments.map((e) => `
                <tr>
                  <td><strong>${esc(e.group_code)}</strong></td>
                  <td>${esc(e.group_name)}</td>
                  <td>${esc(e.teacher_name)}</td>
                  <td>${esc(fmtDZD(e.paid_dzd))}</td>
                  <td><span class="badge ${e.remaining_dzd > 0 ? "badge-amber" : "badge-green"}">${esc(fmtDZD(e.remaining_dzd))}</span></td>
                  <td>${e.sessions_remaining}</td>
                  <td>
                    ${outcomeBadge(e.academic_result)}
                    ${e.final_score ? `<div><small>${esc(e.final_score)}</small></div>` : ""}
                  </td>
                  <td class="actions-cell"><div class="btn-row">
                    <button class="btn btn-secondary btn-xs" onclick="openOutcomeModal(${s.id}, ${e.id}, ${jsonAttr(e.academic_result || "in_progress")}, ${jsonAttr(e.final_score || "")}, ${jsonAttr(e.evaluation_notes || "")})">${esc(t("btn_evaluate"))}</button>
                    ${e.academic_result === "graduated" ? `<button class="btn btn-primary btn-xs" onclick="openCertificateModal(${s.id}, ${e.id})">${esc(t("btn_print_diploma"))}</button>` : ""}
                  </div></td>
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
                  <td><div class="btn-row">
                    <button class="btn btn-secondary btn-xs" onclick="printPaymentReceipt(${jsonAttr(p)})">${esc(t("btn_receipt_paper"))}</button>
                    <button class="btn btn-whatsapp btn-xs" onclick="sendWhatsAppPaymentThanks(${jsonAttr(p)})">${esc(t("btn_wa_short"))}</button>
                  </div></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ptab-pane" id="sp-attendance">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>${esc(t("col_date"))}</th><th>${esc(t("col_group"))}</th><th>${esc(t("col_label"))}</th><th>${esc(t("col_status"))}</th><th>${esc(t("col_actions"))}</th></tr></thead>
            <tbody>
              ${s.attendances.length === 0 ? `<tr><td colspan="5" class="empty-cell">${esc(t("empty_attendance"))}</td></tr>` : s.attendances.map((a) => `
                <tr>
                  <td>${esc(a.session_date)}</td>
                  <td><strong>${esc(a.group_code)}</strong></td>
                  <td>${esc(a.topic)}</td>
                  <td>${attBadge(a.status)}</td>
                  <td>${a.status === "absent" ? `<button type="button" class="btn btn-whatsapp btn-xs" onclick="sendWhatsAppAbsenceNotice(${jsonAttr(a)})">${esc(t("btn_wa_absent"))}</button>` : `<span style="color:var(--text-muted)">—</span>`}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="ptab-pane" id="sp-documents">
        <form id="studentDocUploadForm" class="doc-upload-bar" onsubmit="uploadStudentDoc(event, ${s.id})">
          <div class="form-field">
            <label>${esc(t("doc_type_lbl"))}</label>
            <select name="doc_type" class="input" required>
              <option value="cni">${esc(t("doc_type_cni"))}</option>
              <option value="birth_cert">${esc(t("doc_type_birth"))}</option>
              <option value="photo">${esc(t("doc_type_photo"))}</option>
              <option value="parent_auth">${esc(t("doc_type_parent_auth"))}</option>
              <option value="diploma">${esc(t("doc_type_diploma"))}</option>
              <option value="other">${esc(t("doc_type_other"))}</option>
            </select>
          </div>
          <div class="form-field">
            <label>${esc(t("doc_title_lbl"))}</label>
            <input name="title" class="input" placeholder="${esc(t("doc_title_ph"))}" />
          </div>
          <div class="form-field">
            <label>${esc(t("doc_file_lbl"))}</label>
            <input name="file" type="file" class="input" accept=".pdf,.png,.jpg,.jpeg,.webp,.doc,.docx" required />
          </div>
          <div class="form-field" style="justify-content:flex-end;">
            <button type="submit" class="btn btn-primary">${esc(t("btn_upload_doc"))}</button>
          </div>
        </form>
        <div class="table-wrap" style="margin-top:12px;">
          <table class="data-table">
            <thead><tr><th>${esc(t("doc_type_lbl"))}</th><th>${esc(t("doc_title_lbl"))}</th><th>${esc(t("col_date"))}</th><th>${esc(t("col_actions"))}</th></tr></thead>
            <tbody>
              ${docs.length === 0 ? `<tr><td colspan="4" class="empty-cell">${esc(t("empty_documents"))}</td></tr>` : docs.map((d) => `
                <tr>
                  <td><span class="badge badge-blue">${esc(docTypeLabel(d.doc_type))}</span></td>
                  <td><strong>${esc(d.title || d.original_filename)}</strong><br><small style="color:var(--text-muted)">${esc(d.original_filename)} (${Math.max(1, Math.round((d.file_size || d.size_bytes || 0) / 1024))} KB)</small></td>
                  <td>${esc((d.uploaded_at || "").slice(0, 10))}</td>
                  <td class="actions-cell"><div class="btn-row">
                    <a class="btn btn-secondary btn-xs" href="/api/students/${s.id}/documents/${d.id}/file" target="_blank" rel="noopener noreferrer">${esc(t("btn_download"))}</a>
                    <button type="button" class="btn btn-secondary btn-xs" style="color:var(--danger);" onclick="deleteStudentDoc(${s.id}, ${d.id})">${esc(t("btn_delete"))}</button>
                  </div></td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    </div>`;
}

window.uploadStudentDoc = async function (e, studentId) {
  e.preventDefault();
  const form = e.target;
  const fd = new FormData(form);
  try {
    await api(`/api/students/${studentId}/documents`, { method: "POST", body: fd });
    showToast(t("toast_doc_uploaded"));
    await openStudentProfile(studentId);
    const docBtn = document.querySelector('#spTabs .seg-btn:nth-child(5)');
    if (docBtn) switchSubTab("sp", "documents", docBtn);
  } catch (err) {
    showToast(err.message, true);
  }
};

window.deleteStudentDoc = async function (studentId, docId) {
  try {
    await api(`/api/students/${studentId}/documents/${docId}`, { method: "DELETE" });
    showToast(t("toast_doc_deleted"));
    await openStudentProfile(studentId);
    const docBtn = document.querySelector('#spTabs .seg-btn:nth-child(5)');
    if (docBtn) switchSubTab("sp", "documents", docBtn);
  } catch (err) {
    showToast(err.message, true);
  }
};

window.openOutcomeModal = function (studentId, enrollmentId, curResult, curScore, curNotes) {
  let s = (state.activeStudentProfile && state.activeStudentProfile.id === studentId ? state.activeStudentProfile : null)
    || state.students.find((x) => x.id === studentId);
  if (!s && state.teacherWorkspace) {
    for (const g of state.teacherWorkspace.groups || []) {
      const found = (g.students || []).find((st) => st.student_id === studentId);
      if (found) { s = found; break; }
    }
  }
  s = s || { full_name: "" };
  openModal(
    t("modal_evaluate", { name: s.full_name }),
    `<form id="outcomeForm" class="form-grid">
      <div class="form-field"><label>${esc(t("lbl_academic_result"))}</label>
        <select name="academic_result" class="input">
          <option value="in_progress" ${curResult === "in_progress" ? "selected" : ""}>${esc(t("outcome_in_progress"))}</option>
          <option value="graduated" ${curResult === "graduated" ? "selected" : ""}>${esc(t("outcome_graduated"))}</option>
          <option value="failed" ${curResult === "failed" ? "selected" : ""}>${esc(t("outcome_failed"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("lbl_final_score"))}</label><input name="final_score" class="input" value="${esc(curScore)}" placeholder="16.5/20 — B2" /></div>
      <div class="form-field full-span"><label>${esc(t("lbl_eval_notes"))}</label><textarea name="evaluation_notes" class="input" rows="2">${esc(curNotes)}</textarea></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_save_outcome"))}</button></div>
    </form>`
  );
  document.getElementById("outcomeForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    try {
      await api(`/api/enrollments/${enrollmentId}/outcome`, { method: "PATCH", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_outcome_saved"));
      if (state.view === "teacher-portal") await loadTeacherPortal();
      else await openStudentProfile(studentId);
    } catch (err) {
      showToast(err.message, true);
    }
  };
};

window.openCertificateModal = function (studentId, enrollmentId) {
  const s = state.students.find((x) => x.id === studentId) || state.activeStudentProfile;
  if (!s) return;
  const enr = (s.enrollments || []).find((x) => x.id === enrollmentId) || {};
  const st = state.settings || {};
  const todayStr = new Date().toLocaleDateString("fr-FR");
  openModal(
    t("btn_print_diploma"),
    `<div class="official-paper" id="diplomaPaperArea">
      <div class="official-paper-head">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${esc(getActiveLogoSrc())}" class="doc-logo-sm" alt="Logo" />
          <div>
            <strong style="font-size:15px;">${esc(st.name_fr || "Institut El-Amel")}</strong><br>
            <small>${esc(st.address || "")} • ${esc(st.phone || "")}</small><br>
            <small>Agrément : ${esc(st.agrement_number || "")}</small>
          </div>
        </div>
        <div dir="rtl" style="text-align:end;">
          <strong style="font-size:15px;">${esc(st.name_ar || "معهد الأمل")}</strong><br>
          <small>${esc(st.wilaya || "")}</small>
        </div>
      </div>
      <div class="official-paper-title">CERTIFICAT DE RÉUSSITE &amp; DE FIN DE NIVEAU</div>
      <p style="text-align:center;color:#475569;margin-top:-6px;">شهادة نجاح وإتمام المستوى</p>
      <p style="margin-top:16px;">La Direction de l'établissement certifie que l'apprenant(e) :</p>
      <h2 style="margin:6px 0;color:#087F70;">${esc(s.full_name)} ${s.full_name_ar ? `(${esc(s.full_name_ar)})` : ""}</h2>
      <div class="official-paper-grid">
        <div><small>Matricule :</small><strong>${esc(s.matricule)}</strong></div>
        <div><small>Date de naissance :</small><strong>${esc(s.birth_date || "-")}</strong></div>
        <div><small>Formation / Groupe :</small><strong>${esc(enr.program_name || enr.group_name || "-")}</strong></div>
        <div><small>Résultat &amp; Note :</small><strong>ADMIS(E) ${enr.final_score ? `— ${esc(enr.final_score)}` : ""}</strong></div>
      </div>
      ${enr.evaluation_notes ? `<p style="margin-top:10px;"><em>Appréciation : ${esc(enr.evaluation_notes)}</em></p>` : ""}
      <div style="display:flex;justify-content:space-between;margin-top:24px;padding-top:12px;border-top:1px solid #cbd5e1;">
        <span>Fait à ${esc(st.commune || "Alger")}, le ${esc(todayStr)}</span>
        <strong>Signature &amp; Cachet de la Direction</strong>
      </div>
    </div>
    <div class="form-actions" style="margin-top:14px;">
      <button class="btn btn-primary" onclick="printHtmlElement('diplomaPaperArea')">${esc(t("btn_print_attestation"))}</button>
    </div>`
  );
};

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

function groupDurationBadge(g) {
  const dt = g.duration_type || "sessions";
  const count = g.cycle_count || g.sessions_per_cycle || 4;
  const spc = g.sessions_per_cycle || 4;
  if (dt === "months") return `${count} ${state.lang === "ar" ? "أشهر" : state.lang === "en" ? "mo." : "mois"} (${spc} ${state.lang === "ar" ? "حصة" : "s."})`;
  if (dt === "level") return `${count} ${state.lang === "ar" ? "مستوى" : state.lang === "en" ? "lvl" : "niv."} (${spc} ${state.lang === "ar" ? "حصة" : "s."})`;
  return `${spc} ${state.lang === "ar" ? "حصة" : state.lang === "en" ? "sessions" : "séances"}`;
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
            <td>${esc(g.name)}<br><span class="badge badge-slate" style="margin-top:2px;">${esc(groupDurationBadge(g))}</span></td>
            <td>${esc(state.lang === "ar" && g.program_name_ar ? g.program_name_ar : g.program_name)}</td>
            <td>${esc(g.teacher_name)}</td>
            <td>${esc(g.room_name)}</td>
            <td>${esc(g.schedule_days)} (${esc(g.start_time)}-${esc(g.end_time)})<br><span class="badge badge-blue" style="margin-top:2px;">${esc(t("sessions_per_week_badge", { count: g.sessions_per_week || 1 }))}</span></td>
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
    const dayLabel = state.lang === "ar" ? day.ar : state.lang === "en" ? day.en : day.fr;
    return `
      <div class="tt-day-col">
        <div class="tt-day-head">
          <span>${esc(dayLabel)}</span>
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
    .map((s) => `<button type="button" class="chip" onclick="quickFillCheckin(${jsonAttr(s.matricule)})">${esc(s.matricule)} • ${esc(s.full_name)}</button>`)
    .join("");

  const checkinSection = document.getElementById("view-checkin");
  if (checkinSection) {
    let waAbsBar = document.getElementById("waAbsModeBar");
    if (!waAbsBar) {
      waAbsBar = document.createElement("div");
      waAbsBar.id = "waAbsModeBar";
      waAbsBar.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;border-radius:12px;background:var(--primary-soft);border:1px solid var(--border);";
      const strip = document.getElementById("attendanceStatsStrip");
      if (strip && strip.parentNode) strip.parentNode.insertBefore(waAbsBar, strip.nextSibling);
    }
    const absMode = state.settings?.whatsapp_absence_mode || "manual";
    waAbsBar.innerHTML = `
      <div style="font-size:12.5px;font-weight:600;color:var(--navy);">${esc(t("set_wa_abs_mode"))}</div>
      <div class="btn-row">
        <button type="button" class="btn btn-xs ${absMode === "manual" ? "btn-primary" : "btn-secondary"}" onclick="toggleWhatsAppSettingQuick('whatsapp_absence_mode','manual')">${esc(t("wa_mode_manual_short"))}</button>
        <button type="button" class="btn btn-xs ${absMode === "auto" ? "btn-whatsapp" : "btn-secondary"}" onclick="toggleWhatsAppSettingQuick('whatsapp_absence_mode','auto')">${esc(t("wa_mode_abs_auto_short"))}</button>
      </div>`;
  }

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
            <div class="btn-row">
              ${attBadge(r.status)}
              ${r.status === "absent" ? `<button type="button" class="btn btn-whatsapp btn-xs" onclick="sendWhatsAppAbsenceNotice(${jsonAttr(r)})">${esc(t("btn_wa_absent"))}</button>` : ""}
            </div>
          </div>`
          )
          .join("");

  const statusFilter = document.getElementById("attStatusFilter").value;
  const records = statusFilter ? d.records.filter((r) => r.status === statusFilter) : d.records;
  document.querySelector("#attendanceHistoryTable tbody").innerHTML =
    records.length === 0
      ? `<tr><td colspan="5" class="empty-cell">${esc(t("empty_attendance"))}</td></tr>`
      : records
          .slice(0, 20)
          .map(
            (r) => `
          <tr>
            <td>${esc(r.session_date)}</td>
            <td><strong>${esc(r.student_name)}</strong><br><small>${esc(r.matricule)}</small></td>
            <td>${esc(r.group_code)}</td>
            <td>${attBadge(r.status)}</td>
            <td>${r.status === "absent" ? `<button type="button" class="btn btn-whatsapp btn-xs" onclick="sendWhatsAppAbsenceNotice(${jsonAttr(r)})">${esc(t("btn_wa_absent"))}</button>` : `<span style="color:var(--text-muted)">—</span>`}</td>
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
  const grpObj = state.groups.find((g) => String(g.id) === String(gid)) || {};
  const roster = await api(`/api/groups/${gid}/students`);
  box.innerHTML =
    roster.length === 0
      ? `<div class="empty-cell">${esc(t("empty_students"))}</div>`
      : roster
          .map(
            (st) => {
              const absPayload = {
                student_id: st.student_id,
                student_name: st.full_name,
                student_name_ar: st.full_name_ar,
                parent_name: st.parent_name,
                parent_phone: st.parent_phone,
                whatsapp_number: st.whatsapp_number,
                group_code: grpObj.code || "",
                group_name: grpObj.name || "",
              };
              return `
          <div class="compact-item">
            <div>
              <strong>${esc(st.full_name)}</strong> <small>(${esc(st.matricule)})</small><br>
              <small>${esc(t("sessions_count_short", { count: st.sessions_remaining }))}</small>
            </div>
            <div class="btn-row">
              <button class="btn btn-primary btn-xs" onclick="markRollcall(${st.student_id}, ${gid}, 'present')">${esc(t("att_present"))}</button>
              <button class="btn btn-secondary btn-xs" onclick="markRollcall(${st.student_id}, ${gid}, 'late')">${esc(t("att_late"))}</button>
              <button class="btn btn-secondary btn-xs" onclick="markRollcall(${st.student_id}, ${gid}, 'absent')">${esc(t("att_absent"))}</button>
              <button class="btn btn-whatsapp btn-xs" onclick="sendWhatsAppAbsenceNotice(${jsonAttr(absPayload)})">${esc(t("btn_wa_absent"))}</button>
            </div>
          </div>`;
            }
          )
          .join("");
}

window.markRollcall = async function (studentId, groupId, status) {
  try {
    const res = await api("/api/attendance/mark", {
      method: "POST",
      body: JSON.stringify({ student_id: studentId, group_id: groupId, status }),
    });
    showToast(t("toast_att_marked"));
    if (res.status === "absent" && (state.settings?.whatsapp_absence_mode || "manual") === "auto") {
      sendWhatsAppAbsenceNotice(res, true);
    }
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

function compBadge(tr) {
  const isSal = tr.compensation_type === "salary" || tr.payout_model === "fixed_monthly";
  return `<span class="badge ${isSal ? "badge-green" : "badge-slate"}">${esc(t(isSal ? "badge_salary_short" : "badge_contract_short"))}</span>`;
}

function formatPayoutModel(tr) {
  let baseTxt = "";
  if (tr.payout_model === "percentage") baseTxt = t("payout_pct", { rate: tr.payout_rate });
  else if (tr.payout_model === "per_session") baseTxt = t("payout_session", { amount: fmtDZD(tr.payout_rate) });
  else if (tr.payout_model === "hourly") baseTxt = t("payout_hour", { amount: fmtDZD(tr.payout_rate) });
  else baseTxt = t("payout_fixed", { amount: fmtDZD((tr.payroll && tr.payroll.net_salary_dzd) || tr.base_salary_dzd || tr.payout_rate) });

  const addons = [];
  if (Number(tr.extra_percentage_rate || 0) > 0) addons.push(`+${tr.extra_percentage_rate}%`);
  if (Number(tr.extra_fixed_dzd || 0) > 0 && tr.payout_model !== "fixed_monthly") addons.push(`+${fmtDZD(tr.extra_fixed_dzd)}`);
  return addons.length ? `${baseTxt} (${addons.join(" ")})` : baseTxt;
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
                <div style="font-size:12px;color:var(--text-muted);">${esc(tr.specialty)}${tr.username ? ` • <span dir="ltr">@${esc(tr.username)}</span>` : ""}</div>
                <div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;">
                  ${compBadge(tr)}
                  <span class="badge badge-blue">${esc(formatPayoutModel(tr))}</span>
                </div>
              </div>
            </div>
            <div class="entity-stats-row">
              <div><small style="color:var(--text-muted);">${esc(t("col_groups"))}</small><div class="entity-stat-val">${tr.groups_count}</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("col_sessions"))}</small><div class="entity-stat-val">${tr.sessions_count} (${tr.total_hours}h)</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("col_balance_due"))}</small><div class="entity-stat-val" style="color:${tr.balance_due_dzd > 0 ? "var(--warning)" : "var(--primary)"};">${esc(fmtDZD(tr.balance_due_dzd))}</div></div>
            </div>
            <div class="btn-row">
              <button class="btn btn-secondary btn-sm" onclick="openTeacherProfile(${tr.id})">${esc(t("btn_profile"))}</button>
              <button class="btn btn-primary btn-sm" onclick="openTeacherPayoutModal(${tr.id}, ${jsonAttr(tr.full_name)}, ${tr.balance_due_dzd || 3000}, ${jsonAttr(tr.compensation_type || "contract")})">${esc(t("btn_settle"))}</button>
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
  const isSal = tr.compensation_type === "salary";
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
            ${compBadge(tr)}
            <span class="badge badge-blue">${esc(formatPayoutModel(tr))}</span>
            ${tr.username ? `<span class="badge badge-slate" dir="ltr">@${esc(tr.username)}</span>` : ""}
            <span>${esc(tr.specialty)}</span>
            <span>• ${esc(tr.phone)}</span>
          </div>
        </div>
      </div>
      <div class="btn-row">
        <button class="btn btn-secondary btn-sm" onclick="openEditTeacherContractModal(${tr.id})">${esc(t("btn_edit_contract"))}</button>
        <button class="btn btn-secondary btn-sm" onclick="printTeacherContractOrPayslip(${tr.id})">${esc(isSal ? t("btn_print_payslip") : t("btn_print_contract"))}</button>
        <button class="btn btn-primary btn-sm" onclick="openTeacherPayoutModal(${tr.id}, ${jsonAttr(tr.full_name)}, ${tr.balance_due_dzd || 3000}, ${jsonAttr(tr.compensation_type || "contract")})">${esc(t("btn_settle"))}</button>
      </div>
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
          <button type="button" class="seg-btn" onclick="switchSubTab('tp','contract',this)">${esc(t("tab_t_contract"))}</button>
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
      <div class="ptab-pane" id="tp-contract">
        <div class="form-grid">
          <div class="mini-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
              <strong>${esc(t("lbl_comp_mode"))}</strong>
              ${compBadge(tr)}
            </div>
            <p style="margin:4px 0;font-size:13px;"><strong>${esc(t("lbl_contract_ref"))}:</strong> <span dir="ltr">${esc(tr.contract_ref || "-")}</span></p>
            <p style="margin:4px 0;font-size:13px;"><strong>${esc(t("lbl_contract_subtype"))}:</strong> ${esc(tr.contract_type || "-")}</p>
            <p style="margin:4px 0;font-size:13px;"><strong>${esc(t("lbl_payout_model"))}:</strong> ${esc(formatPayoutModel(tr))}</p>
            <p style="margin:4px 0;font-size:13px;"><strong>${esc(t("lbl_contract_start"))}:</strong> ${esc(tr.contract_start || "-")} ${tr.contract_end ? `→ ${esc(tr.contract_end)}` : ""}</p>
            ${tr.cnas_number ? `<p style="margin:4px 0;font-size:13px;"><strong>${esc(t("lbl_cnas_number"))}:</strong> <span dir="ltr">${esc(tr.cnas_number)}</span> (${esc(tr.family_situation || "Célibataire")})</p>` : ""}
            ${tr.contract_terms ? `<p style="margin:8px 0 0;font-size:12.5px;color:var(--text-muted);">${esc(tr.contract_terms)}</p>` : ""}
            <div class="btn-row" style="margin-top:12px;">
              <button type="button" class="btn btn-primary btn-xs" onclick="openEditTeacherContractModal(${tr.id})">${esc(t("btn_edit_contract"))}</button>
              <button type="button" class="btn btn-secondary btn-xs" onclick="printTeacherContractOrPayslip(${tr.id})">${esc(isSal ? t("btn_print_payslip") : t("btn_print_contract"))}</button>
            </div>
          </div>
          <div class="mini-card">
            <strong>${esc(t("lbl_teacher_account_box"))}</strong>
            <p style="margin:8px 0 4px;font-size:13px;"><strong>${esc(t("col_username"))}:</strong> <span dir="ltr" style="font-family:monospace;font-weight:700;">${esc(tr.username || "-")}</span></p>
            <p style="margin:0 0 12px;font-size:12.5px;color:var(--text-muted);">${esc(t("creds_change_later_note"))}</p>
            <button type="button" class="btn btn-secondary btn-xs" onclick="resetTeacherCredentials(${tr.id}, ${jsonAttr(tr.full_name)})">↻ ${esc(t("btn_reset_teacher_pass"))}</button>
          </div>
          ${isSal && tr.payroll ? `
          <div class="mini-card full-span" style="background:var(--surface-subtle);">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
              <strong>${esc(t("dz_payroll_title"))}</strong>
              <span class="badge ${tr.payroll.cnas_enabled ? "badge-green" : "badge-slate"}">${tr.payroll.cnas_enabled ? "CNAS 9% + IRG" : "Exonéré"}</span>
            </div>
            <div class="form-grid" style="gap:8px;font-size:13px;">
              <div><small style="color:var(--text-muted);">${esc(t("lbl_base_salary"))}</small><div class="num-cell" style="text-align:start;font-weight:700;">${esc(fmtDZD(tr.payroll.base_salary_dzd))}</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("lbl_iep"))}</small><div class="num-cell" style="text-align:start;font-weight:600;">${esc(fmtDZD(tr.payroll.iep_dzd))}</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("lbl_perf_bonus"))}</small><div class="num-cell" style="text-align:start;font-weight:600;">${esc(fmtDZD(tr.payroll.performance_bonus_dzd))}</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("lbl_panier"))}</small><div class="num-cell" style="text-align:start;font-weight:600;">${esc(fmtDZD(tr.payroll.panier_dzd))}</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("lbl_transport"))}</small><div class="num-cell" style="text-align:start;font-weight:600;">${esc(fmtDZD(tr.payroll.transport_dzd))}</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("lbl_extra_fixed"))}</small><div class="num-cell" style="text-align:start;font-weight:600;">${esc(fmtDZD(tr.payroll.extra_fixed_dzd))}${Number(tr.extra_percentage_rate || 0) > 0 ? ` + ${tr.extra_percentage_rate}% (${fmtDZD(tr.payroll.pct_bonus_dzd)})` : ""}</div></div>
            </div>
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(140px,1fr));gap:8px;margin-top:10px;padding-top:10px;border-top:1px solid var(--border);font-size:13px;">
              <div><small style="color:var(--text-muted);">${esc(t("lbl_gross_salary"))}</small><div style="font-weight:700;">${esc(fmtDZD(tr.payroll.salaire_brut_dzd))}</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("lbl_cnas_emp"))}</small><div style="font-weight:700;color:var(--danger);">-${esc(fmtDZD(tr.payroll.cnas_employee_dzd))}</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("lbl_irg_tax"))}</small><div style="font-weight:700;color:var(--danger);">-${esc(fmtDZD(tr.payroll.irg_dzd))}</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("lbl_net_salary"))}</small><div style="font-weight:800;color:var(--primary);font-size:15px;">${esc(fmtDZD(tr.payroll.net_salary_dzd))}</div></div>
              <div><small style="color:var(--text-muted);">${esc(t("lbl_cnas_employer"))}</small><div style="font-weight:600;color:var(--text-secondary);">${esc(fmtDZD(tr.payroll.cnas_employer_dzd))}</div></div>
            </div>
          </div>` : ""}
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
            <thead><tr><th>${esc(t("lbl_period"))}</th><th>${esc(t("lbl_payout_category"))}</th><th>${esc(t("col_amount"))}</th><th>${esc(t("col_method"))}</th><th>${esc(t("lbl_notes"))}</th><th>${esc(t("col_actions"))}</th></tr></thead>
            <tbody>
              ${tr.payouts.length === 0 ? `<tr><td colspan="6" class="empty-cell">${esc(t("empty_payments"))}</td></tr>` : tr.payouts.map((p) => `<tr><td><strong>${esc(p.period_label)}</strong></td><td><span class="badge ${p.payout_category === "salary" ? "badge-green" : "badge-slate"}">${esc(t(p.payout_category === "salary" ? "badge_salary_short" : "badge_contract_short"))}</span></td><td class="num-cell">${esc(fmtDZD(p.paid_amount_dzd))}</td><td>${renderMethodBadge(p.method)}</td><td>${esc(p.notes || "-")}</td><td><button type="button" class="btn btn-secondary btn-xs" onclick="printTeacherPayoutReceipt(${jsonAttr(p)})">${esc(t("btn_print_decharge"))}</button></td></tr>`).join("")}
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
  const [teachers, payments, expenses, dash, teacherPayouts] = await Promise.all([
    api("/api/teachers"),
    api("/api/payments"),
    api("/api/expenses"),
    api("/api/dashboard"),
    api("/api/teacher-payouts").catch(() => []),
  ]);
  state.teachers = teachers;
  state.payments = payments;
  state.expenses = expenses;
  state.dashboardData = dash;
  state.teacherPayouts = teacherPayouts;
  renderFinanceView();
}

function renderFinanceView() {
  const k = state.dashboardData?.kpis || {};
  document.getElementById("financeSummaryKpis").innerHTML = [
    { label: t("kpi_net_cashbox"), val: fmtDZD(k.net_cashbox_dzd), cls: "kpi-hero", icon: "wallet" },
    { label: t("fin_monthly_rev"), val: fmtDZD(k.monthly_revenue_dzd), cls: "is-good", icon: "trend" },
    { label: t("fin_monthly_exp"), val: fmtDZD(k.monthly_expenses_dzd), cls: k.monthly_expenses_dzd > 0 ? "is-danger" : "", icon: "alert" },
    { label: t("kpi_teacher_due"), val: fmtDZD(k.total_teacher_due_dzd), cls: k.total_teacher_due_dzd > 0 ? "is-warn" : "", icon: "briefcase" },
  ]
    .map(
      (c) => `<div class="kpi-card ${c.cls}"><div class="kpi-head"><div class="kpi-label">${esc(c.label)}</div><div class="kpi-icon">${kpiIcon(c.icon)}</div></div><div class="kpi-value amt">${esc(c.val)}</div></div>`
    )
    .join("");

  document.querySelector("#teachersTable tbody").innerHTML =
    state.teachers.length === 0
      ? `<tr><td colspan="9" class="empty-cell">${esc(t("empty_teachers"))}</td></tr>`
      : state.teachers
          .map(
            (tr) => `
          <tr>
            <td>${tablePersonHtml(`<a href="#" onclick="openTeacherProfile(${tr.id});return false;" style="color:inherit;text-decoration:none;"><strong>${esc(tr.full_name)}</strong></a>`, `${ltr(tr.phone)}${tr.username ? ` • @${esc(tr.username)}` : ""}`, tr.full_name, "cobalt")}</td>
            <td>${esc(tr.specialty)}</td>
            <td>${compBadge(tr)} <span class="badge badge-blue">${esc(formatPayoutModel(tr))}</span></td>
            <td class="num-cell">${fmtAmtHtml(tr.collected_dzd)}</td>
            <td>${tr.sessions_count} (${tr.total_hours}h)</td>
            <td class="num-cell"><strong>${fmtAmtHtml(tr.earned_dzd)}</strong></td>
            <td class="num-cell">${fmtAmtHtml(tr.already_paid_dzd)}</td>
            <td class="num-cell"><span class="badge ${tr.balance_due_dzd > 0 ? "badge-amber" : "badge-green"}">${fmtAmtHtml(tr.balance_due_dzd)}</span></td>
            <td><div class="btn-row"><button class="btn btn-primary btn-xs" onclick="openTeacherPayoutModal(${tr.id}, ${jsonAttr(tr.full_name)}, ${tr.balance_due_dzd || 3000}, ${jsonAttr(tr.compensation_type || "contract")})">${esc(t("btn_settle"))}</button><button class="btn btn-secondary btn-xs" onclick="openEditTeacherContractModal(${tr.id})">${esc(t("btn_contract_short"))}</button></div></td>
          </tr>`
          )
          .join("");

  const payoutsTbody = document.querySelector("#teacherPayoutsHistoryTable tbody");
  if (payoutsTbody) {
    const tpRows = state.teacherPayouts || [];
    payoutsTbody.innerHTML =
      tpRows.length === 0
        ? `<tr><td colspan="6" class="empty-cell">${esc(t("empty_payments"))}</td></tr>`
        : tpRows
            .map(
              (tp) => `
            <tr>
              <td><strong>${ltr(tp.receipt_number || `DECH-${tp.id}`)}</strong></td>
              <td>${tablePersonHtml(`<strong>${esc(tp.teacher_name)}</strong>`, esc((tp.paid_at || "").slice(0, 10)), tp.teacher_name, "cobalt")}</td>
              <td>${esc(tp.period_label)} <span class="badge ${tp.payout_category === "salary" ? "badge-green" : "badge-slate"}">${esc(t(tp.payout_category === "salary" ? "badge_salary_short" : "badge_contract_short"))}</span></td>
              <td class="num-cell"><strong>${fmtAmtHtml(tp.paid_amount_dzd)}</strong></td>
              <td>${renderMethodBadge(tp.method)}</td>
              <td><button class="btn btn-secondary btn-xs" onclick="printTeacherPayoutReceipt(${jsonAttr(tp)})">${esc(t("btn_print_decharge"))}</button></td>
            </tr>`
            )
            .join("");
  }

  const ftabTx = document.getElementById("ftab-transactions");
  if (ftabTx) {
    let bar = document.getElementById("waPayModeBar");
    if (!bar) {
      bar = document.createElement("div");
      bar.id = "waPayModeBar";
      bar.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;padding:10px 14px;margin-bottom:12px;border-radius:12px;background:var(--primary-soft);border:1px solid var(--border);";
      ftabTx.prepend(bar);
    }
    const payMode = state.settings?.whatsapp_payment_mode || "manual";
    bar.innerHTML = `
      <div style="font-size:12.5px;font-weight:600;color:var(--navy);">${esc(t("set_wa_pay_mode"))}</div>
      <div class="btn-row">
        <button type="button" class="btn btn-xs ${payMode === "manual" ? "btn-primary" : "btn-secondary"}" onclick="toggleWhatsAppSettingQuick('whatsapp_payment_mode','manual')">${esc(t("wa_mode_manual_short"))}</button>
        <button type="button" class="btn btn-xs ${payMode === "auto" ? "btn-whatsapp" : "btn-secondary"}" onclick="toggleWhatsAppSettingQuick('whatsapp_payment_mode','auto')">${esc(t("wa_mode_auto_short"))}</button>
      </div>`;
  }

  document.querySelector("#paymentsTable tbody").innerHTML =
    state.payments.length === 0
      ? `<tr><td colspan="6" class="empty-cell">${esc(t("empty_payments"))}</td></tr>`
      : state.payments
          .map(
            (p) => `
          <tr>
            <td><strong>${ltr(p.receipt_number)}</strong></td>
            <td>${tablePersonHtml(`<strong>${esc(p.student_name)}</strong>`, ltr(p.group_code), p.student_name)}</td>
            <td>${esc(p.period_label)}</td>
            <td class="num-cell"><strong>${fmtAmtHtml(p.amount_dzd)}</strong></td>
            <td>${renderMethodBadge(p.method)}</td>
            <td><div class="btn-row">
              <button class="btn btn-secondary btn-xs" onclick="printPaymentReceipt(${jsonAttr(p)})">${esc(t("btn_receipt_paper"))}</button>
              <button class="btn btn-whatsapp btn-xs" onclick="sendWhatsAppPaymentThanks(${jsonAttr(p)})">${esc(t("btn_wa_short"))}</button>
            </div></td>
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
            <td>${tablePersonHtml(`<strong>${esc(u.student_name)}</strong>`, ltr(u.matricule), u.student_name, "amber")}</td>
            <td>${ltr(u.group_code)}</td>
            <td class="num-cell">${fmtAmtHtml(u.paid_dzd)}</td>
            <td class="num-cell"><span class="badge badge-amber">${fmtAmtHtml(u.remaining_dzd)}</span></td>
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
  const [s, users, teachers] = await Promise.all([
    api("/api/settings"),
    api("/api/users").catch(() => []),
    state.teachers.length ? Promise.resolve(state.teachers) : api("/api/teachers").catch(() => []),
  ]);
  state.settings = s;
  state.users = users;
  state.teachers = teachers;
  const wilSel = document.getElementById("settingsWilayaSelect");
  wilSel.innerHTML = state.wilayas.map((w) => `<option value="${esc(w)}">${esc(w)}</option>`).join("");
  const form = document.getElementById("settingsForm");
  Object.keys(s).forEach((k) => {
    if (form.elements[k]) form.elements[k].value = s[k];
  });
  applyLogoUI();
  renderUsersTable();
}

function renderUsersTable() {
  const tbody = document.querySelector("#usersAccountsTable tbody");
  if (!tbody) return;
  const users = state.users || [];
  tbody.innerHTML =
    users.length === 0
      ? `<tr><td colspan="5" class="empty-cell">-</td></tr>`
      : users
          .map(
            (u) => `
          <tr>
            <td><strong>${ltr(u.username)}</strong></td>
            <td>${esc(u.display_name)}</td>
            <td><span class="badge ${u.role === "admin" ? "badge-green" : u.role === "teacher" ? "badge-blue" : "badge-slate"}">${esc(u.role)}</span></td>
            <td>${esc(u.teacher_name || "-")}</td>
            <td><span class="badge badge-green">${esc(t("status_active"))}</span></td>
          </tr>`
          )
          .join("");
}

window.openCreateUserModal = async function () {
  if (!state.teachers.length) state.teachers = await api("/api/teachers").catch(() => []);
  const teacherOpts = `<option value="">—</option>` + state.teachers.map((tr) => `<option value="${tr.id}">${esc(tr.full_name)}</option>`).join("");
  openModal(
    t("btn_create_account"),
    `<form id="createUserForm" class="form-grid">
      <div class="form-field"><label>${esc(t("lbl_username"))}</label><input name="username" class="input" required /></div>
      <div class="form-field"><label>${esc(t("lbl_password"))}</label><input name="password" type="password" class="input" required minlength="4" /></div>
      <div class="form-field"><label>${esc(t("col_role"))}</label>
        <select name="role" class="input">
          <option value="teacher">${esc(t("role_teacher"))}</option>
          <option value="reception">${esc(t("role_reception"))}</option>
          <option value="accounting">${esc(t("role_accounting"))}</option>
          <option value="admin">${esc(t("role_director"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("col_name"))}</label><input name="display_name" class="input" required /></div>
      <div class="form-field full-span"><label>${esc(t("col_teacher"))}</label><select name="teacher_id" class="input">${teacherOpts}</select></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_create_account"))}</button></div>
    </form>`
  );
  document.getElementById("createUserForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.teacher_id = fd.teacher_id ? Number(fd.teacher_id) : null;
    try {
      await api("/api/users", { method: "POST", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_user_created"));
      await loadSettings();
    } catch (err) {
      showToast(err.message, true);
    }
  };
};

window.openLoginModal = function () {
  openModal(
    t("modal_login"),
    `<form id="loginForm" class="form-grid">
      <div class="form-field full-span">
        <div class="mini-card" style="background:var(--primary-soft);">
          <small style="color:var(--text-secondary);">
            Demo Accounts — Admin: <strong>admin / admin123</strong> • Reception: <strong>reception / rec123</strong> • Teachers: <strong>yacine / prof123</strong>, <strong>sarah / prof123</strong>
          </small>
        </div>
      </div>
      <div class="form-field"><label>${esc(t("lbl_username"))}</label><input name="username" class="input" placeholder="yacine" required /></div>
      <div class="form-field"><label>${esc(t("lbl_password"))}</label><input name="password" type="password" class="input" placeholder="prof123" required /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_login"))}</button></div>
    </form>`
  );
  document.getElementById("loginForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    try {
      const res = await api("/api/auth/login", { method: "POST", body: JSON.stringify(fd) });
      state.authToken = res.token;
      state.authUser = res.user;
      localStorage.setItem("madrassati_token", res.token);
      if (res.user.teacher_id) state.selectedTeacherId = res.user.teacher_id;
      closeModal();
      applyRoleUI();
      showToast(t("toast_login_ok", { name: res.user.display_name }));
      if (res.user.role === "teacher") {
        switchView("teacher-portal");
      } else {
        switchView("dashboard");
      }
    } catch (err) {
      showToast(err.message, true);
    }
  };
};

window.logoutAccount = function () {
  state.authToken = "";
  state.authUser = null;
  state.role = "director";
  localStorage.removeItem("madrassati_token");
  applyRoleUI();
  switchView("dashboard");
};

// ---------- E3. TEACHER PORTAL (MY GROUPS, MY STUDENTS, ATTENDANCE, SESSION REPORTS) ----------

async function loadTeacherPortal() {
  if (!state.teachers.length) {
    state.teachers = await api("/api/teachers").catch(() => []);
  }
  const tid =
    state.authUser?.role === "teacher" && state.authUser.teacher_id
      ? state.authUser.teacher_id
      : state.selectedTeacherId || state.teachers[0]?.id || "";
  const qs = tid ? `?teacher_id=${encodeURIComponent(tid)}` : "";
  const ws = await api(`/api/teacher-portal/workspace${qs}`);
  state.teacherWorkspace = ws;
  if (ws.teacher?.id) state.selectedTeacherId = ws.teacher.id;
  if (!state.tpRollcallDraft) state.tpRollcallDraft = {};
  (ws.groups || []).forEach((g) => {
    if (!state.tpRollcallDraft[g.id]) state.tpRollcallDraft[g.id] = {};
    (g.students || []).forEach((st) => {
      if (st.today_status) {
        state.tpRollcallDraft[g.id][st.student_id] = st.today_status;
      } else if (!state.tpRollcallDraft[g.id][st.student_id]) {
        state.tpRollcallDraft[g.id][st.student_id] = "present";
      }
    });
  });
  const validIds = new Set((ws.groups || []).map((g) => String(g.id)));
  if (state.tpSelectedGroupId && !validIds.has(String(state.tpSelectedGroupId))) {
    state.tpSelectedGroupId = "";
  }
  if (!state.tpSelectedGroupId && ws.groups && ws.groups.length === 1) {
    state.tpSelectedGroupId = String(ws.groups[0].id);
  }
  renderTeacherPortal();
}

function getTpRollStatus(groupId, studentId, fallbackStatus) {
  return (state.tpRollcallDraft && state.tpRollcallDraft[groupId] && state.tpRollcallDraft[groupId][studentId]) || fallbackStatus || "present";
}

window.setTpRollStatus = function (groupId, studentId, status) {
  if (!state.tpRollcallDraft) state.tpRollcallDraft = {};
  if (!state.tpRollcallDraft[groupId]) state.tpRollcallDraft[groupId] = {};
  state.tpRollcallDraft[groupId][studentId] = status;
  renderTeacherPortal();
};

window.markAllTpGroupPresent = function (groupId) {
  const ws = state.teacherWorkspace;
  if (!ws) return;
  const g = (ws.groups || []).find((x) => String(x.id) === String(groupId));
  if (!g) return;
  if (!state.tpRollcallDraft) state.tpRollcallDraft = {};
  if (!state.tpRollcallDraft[g.id]) state.tpRollcallDraft[g.id] = {};
  (g.students || []).forEach((st) => {
    state.tpRollcallDraft[g.id][st.student_id] = "present";
  });
  renderTeacherPortal();
  showToast(t("toast_all_present", { code: g.code }));
};

function renderTeacherPortal() {
  const ws = state.teacherWorkspace;
  const container = document.getElementById("teacherPortalContainer");
  if (!ws || !ws.teacher) {
    container.innerHTML = `<div class="panel"><div class="empty-cell">${esc(t("empty_teachers"))}</div></div>`;
    return;
  }
  const tr = ws.teacher;
  const groups = ws.groups || [];
  const reports = ws.reports || [];
  const isLockedTeacher = state.authUser?.role === "teacher";

  const teacherSwitcherHtml = isLockedTeacher
    ? `<button type="button" class="btn btn-secondary btn-sm" onclick="openChangeCredentialsModal()">⚙ ${esc(t("btn_change_creds"))}</button>`
    : `<div class="header-controls">
        ${state.authUser ? `<button type="button" class="btn btn-secondary btn-sm" onclick="openChangeCredentialsModal()">⚙ ${esc(t("btn_change_creds"))}</button>` : ""}
        <label style="font-size:12.5px;">${esc(t("tp_select_teacher"))}</label>
        <select class="input" style="min-width:210px;" onchange="state.selectedTeacherId=Number(this.value);state.tpSelectedGroupId='';loadTeacherPortal();">
          ${state.teachers.map((x) => `<option value="${x.id}" ${x.id === tr.id ? "selected" : ""}>${esc(x.full_name)} — ${esc(x.specialty)}</option>`).join("")}
        </select>
      </div>`;

  const visibleGroups = state.tpSelectedGroupId
    ? groups.filter((g) => String(g.id) === String(state.tpSelectedGroupId))
    : groups;

  const allStudents = [];
  visibleGroups.forEach((g) => {
    (g.students || []).forEach((st) => {
      allStudents.push({ ...st, group_id: g.id, group_code: g.code, group_name: g.name });
    });
  });

  const totalMembersCount = groups.reduce((acc, g) => acc + (g.students || []).length, 0);

  const groupsHtml =
    groups.length === 0
      ? `<div class="empty-cell">${esc(t("empty_groups"))}</div>`
      : `<div class="form-grid">
          ${groups
            .map(
              (g) => `
            <div class="mini-card" style="cursor:pointer;${String(state.tpSelectedGroupId) === String(g.id) ? "border-color:var(--primary);box-shadow:0 0 0 2px var(--primary-ring);" : ""}" onclick="state.tpSelectedGroupId='${String(state.tpSelectedGroupId) === String(g.id) ? "" : g.id}';renderTeacherPortal();">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                <strong>${ltr(g.code)} — ${esc(g.name)}</strong>
                <span class="badge badge-blue">${esc(groupDurationBadge(g))}</span>
              </div>
              <p style="margin:6px 0 4px;color:var(--text-muted);font-size:12.5px;">${esc(g.program_name)} • ${esc(g.room_name)}</p>
              <p style="margin:0;font-size:12.5px;">${esc(g.schedule_days)} (${ltr(`${g.start_time}-${g.end_time}`)}) • <strong>${esc(t("sessions_per_week_badge", { count: g.sessions_per_week || 1 }))}</strong> • <strong>${(g.students || []).length}</strong> ${esc(t("col_student"))}</p>
            </div>`
            )
            .join("")}
        </div>`;

  const studentsRows =
    allStudents.length === 0
      ? `<tr><td colspan="6" class="empty-cell">${esc(t("empty_students"))}</td></tr>`
      : allStudents
          .map(
            (st) => {
              const stName = state.lang === "ar" && st.full_name_ar ? st.full_name_ar : st.full_name;
              const minorPill = st.is_minor ? ` <span class="badge badge-amber">${esc(t("badge_minor"))}</span>` : "";
              const curAtt = getTpRollStatus(st.group_id, st.student_id, st.today_status);
              return `
          <tr>
            <td>${tablePersonHtml(`<strong>${esc(stName)}</strong>${minorPill}`, `${ltr(st.matricule)} • ${esc(st.academic_level || "")}`, st.full_name, st.is_minor ? "amber" : "")}</td>
            <td><strong>${ltr(st.group_code)}</strong><br><small style="color:var(--text-muted)">${esc(st.group_name)}</small></td>
            <td>
              ${esc(st.parent_name || "-")}<br>
              <small>${ltr(st.parent_phone || "-")}</small>
            </td>
            <td>${st.sessions_remaining}</td>
            <td>${outcomeBadge(st.academic_result)}${st.final_score ? ` <div><small>${esc(st.final_score)}</small></div>` : ""}</td>
            <td class="actions-cell"><div class="btn-row">
              <button type="button" class="btn btn-xs ${curAtt === "present" ? "btn-primary" : "btn-secondary"}" onclick="setTpRollStatus(${st.group_id}, ${st.student_id}, 'present')">${esc(t("att_present"))}</button>
              <button type="button" class="btn btn-xs ${curAtt === "late" ? "btn-amber" : "btn-secondary"}" onclick="setTpRollStatus(${st.group_id}, ${st.student_id}, 'late')">${esc(t("att_late"))}</button>
              <button type="button" class="btn btn-xs ${curAtt === "absent" ? "btn-danger" : "btn-secondary"}" onclick="setTpRollStatus(${st.group_id}, ${st.student_id}, 'absent')">${esc(t("att_absent"))}</button>
              <button type="button" class="btn btn-secondary btn-xs" onclick="openOutcomeModal(${st.student_id}, ${st.enrollment_id}, ${jsonAttr(st.academic_result || "in_progress")}, ${jsonAttr(st.final_score || "")}, ${jsonAttr(st.evaluation_notes || "")})">${esc(t("btn_evaluate"))}</button>
            </div></td>
          </tr>`;
            }
          )
          .join("");

  const activeReportGroupId = state.tpSelectedGroupId || (groups[0] ? String(groups[0].id) : "");
  const activeReportGroup = groups.find((g) => String(g.id) === String(activeReportGroupId)) || groups[0];
  let draftPresent = 0;
  let draftLate = 0;
  let draftAbsent = 0;
  if (activeReportGroup) {
    (activeReportGroup.students || []).forEach((st) => {
      const s = getTpRollStatus(activeReportGroup.id, st.student_id, st.today_status);
      if (s === "present") draftPresent += 1;
      else if (s === "late") draftLate += 1;
      else if (s === "absent") draftAbsent += 1;
    });
  }

  const reportsRows =
    reports.length === 0
      ? `<tr><td colspan="5" class="empty-cell">${esc(t("empty_reports"))}</td></tr>`
      : reports
          .map(
            (r) => `
          <tr>
            <td>${esc(r.report_date)}</td>
            <td><strong>${ltr(r.group_code)}</strong><br><small style="color:var(--text-muted)">${esc(r.group_name)}</small></td>
            <td><strong>${esc(r.topic)}</strong>${r.homework ? `<br><small style="color:var(--text-muted)">${esc(t("col_homework"))}: ${esc(r.homework)}</small>` : ""}${r.observations ? `<br><small style="color:var(--text-muted)">${esc(r.observations)}</small>` : ""}</td>
            <td><span class="badge badge-green">${r.present_count} P</span> <span class="badge badge-amber">${r.late_count} R</span> <span class="badge badge-red">${r.absent_count} A</span></td>
            <td><span class="badge ${r.status === "reviewed" ? "badge-green" : "badge-blue"}">${esc(t(r.status === "reviewed" ? "status_reviewed" : "status_submitted"))}</span>${r.admin_note ? `<br><small>${esc(r.admin_note)}</small>` : ""}</td>
          </tr>`
          )
          .join("");

  container.innerHTML = `
    <div class="profile-banner">
      <div class="profile-identity">
        <div class="profile-avatar-lg">${esc(initials(tr.full_name))}</div>
        <div>
          <h2 style="margin:0;">${esc(t("tp_title"))} — ${esc(tr.full_name)}</h2>
          <div class="profile-meta-line">
            ${compBadge(tr)}
            <span class="badge badge-blue">${esc(formatPayoutModel(tr))}</span>
            ${tr.username ? `<span class="badge badge-slate" dir="ltr">@${esc(tr.username)}</span>` : ""}
            <span>${esc(t("tp_subtitle"))}</span>
          </div>
        </div>
      </div>
      ${teacherSwitcherHtml}
    </div>

    <div class="kpi-grid kpi-grid-compact">
      <div class="kpi-card"><div class="kpi-label">${esc(t("tp_my_groups"))}</div><div class="kpi-value">${groups.length}</div></div>
      <div class="kpi-card is-good"><div class="kpi-label">${esc(t("tp_my_students"))}</div><div class="kpi-value">${totalMembersCount}</div></div>
      <div class="kpi-card"><div class="kpi-label">${esc(t("tp_report_history"))}</div><div class="kpi-value">${reports.length}</div></div>
    </div>

    <div class="panel">
      <div class="panel-header"><h3>${esc(t("tp_my_groups"))}</h3></div>
      ${groupsHtml}
    </div>

    <div class="panel">
      <div class="panel-header wrap-header">
        <div>
          <h3>${esc(t("tp_my_students"))}</h3>
          <p class="panel-subtitle">${esc(t("tp_scoped_members_sub"))}</p>
        </div>
        <div class="header-controls">
          <select class="input" onchange="state.tpSelectedGroupId=this.value;renderTeacherPortal();">
            <option value="">${esc(t("tp_all_my_classes"))}</option>
            ${groups.map((g) => `<option value="${g.id}" ${String(state.tpSelectedGroupId) === String(g.id) ? "selected" : ""}>${esc(g.code)} — ${esc(g.name)}</option>`).join("")}
          </select>
          ${activeReportGroup ? `<button type="button" class="btn btn-secondary btn-sm" onclick="markAllTpGroupPresent(${activeReportGroup.id})">✓ ${esc(t("btn_mark_all_present"))}</button>` : ""}
        </div>
      </div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>${esc(t("col_student"))}</th><th>${esc(t("col_group"))}</th><th>${esc(t("col_phone"))}</th><th>${esc(t("col_sessions"))}</th><th>${esc(t("lbl_academic_result"))}</th><th>${esc(t("col_actions"))}</th></tr></thead>
          <tbody>${studentsRows}</tbody>
        </table>
      </div>
    </div>

    <div class="panel">
      <div class="panel-header wrap-header">
        <div>
          <h3>${esc(t("tp_send_report"))}</h3>
          ${activeReportGroup ? `<p class="panel-subtitle">${esc(activeReportGroup.code)}: <span class="badge badge-green">${draftPresent} ${esc(t("att_present"))}</span> <span class="badge badge-amber">${draftLate} ${esc(t("att_late"))}</span> <span class="badge badge-red">${draftAbsent} ${esc(t("att_absent"))}</span></p>` : ""}
        </div>
      </div>
      <form id="teacherClassReportForm" class="form-grid" onsubmit="submitTeacherClassReport(event)">
        <div class="form-field">
          <label>${esc(t("col_group"))} *</label>
          <select name="group_id" class="input" onchange="state.tpSelectedGroupId=this.value;renderTeacherPortal();" required>
            ${groups.map((g) => `<option value="${g.id}" ${String(activeReportGroupId) === String(g.id) ? "selected" : ""}>${esc(g.code)} — ${esc(g.name)}</option>`).join("")}
          </select>
        </div>
        <div class="form-field">
          <label>${esc(t("col_date"))}</label>
          <input name="report_date" type="date" class="input" value="${new Date().toISOString().slice(0, 10)}" required />
        </div>
        <div class="form-field full-span">
          <label>${esc(t("tp_topic_lbl"))}</label>
          <input name="topic" class="input" placeholder="${esc(t("tp_topic_ph"))}" required />
        </div>
        <div class="form-field">
          <label>${esc(t("tp_homework_lbl"))}</label>
          <input name="homework" class="input" placeholder="${esc(t("tp_homework_ph"))}" />
        </div>
        <div class="form-field">
          <label>${esc(t("tp_obs_lbl"))}</label>
          <input name="observations" class="input" placeholder="${esc(t("tp_obs_ph"))}" />
        </div>
        <div class="form-actions full-span">
          <button type="submit" class="btn btn-primary">${esc(t("btn_submit_att_and_report"))}</button>
        </div>
      </form>
    </div>

    <div class="panel">
      <div class="panel-header"><h3>${esc(t("tp_report_history"))}</h3></div>
      <div class="table-wrap">
        <table class="data-table">
          <thead><tr><th>${esc(t("col_date"))}</th><th>${esc(t("col_group"))}</th><th>${esc(t("col_topic"))}</th><th>${esc(t("col_att_summary"))}</th><th>${esc(t("col_status"))}</th></tr></thead>
          <tbody>${reportsRows}</tbody>
        </table>
      </div>
    </div>`;
}

window.markTeacherRollcall = async function (studentId, groupId, status) {
  try {
    await api("/api/attendance/mark", {
      method: "POST",
      body: JSON.stringify({ student_id: studentId, group_id: groupId, status }),
    });
    showToast(t("toast_att_marked"));
    await loadTeacherPortal();
  } catch (err) {
    showToast(err.message, true);
  }
};

window.submitTeacherClassReport = async function (e) {
  e.preventDefault();
  const fd = Object.fromEntries(new FormData(e.target));
  fd.group_id = Number(fd.group_id);
  const ws = state.teacherWorkspace;
  const g = (ws?.groups || []).find((x) => x.id === fd.group_id);
  const entries = (g?.students || []).map((st) => ({
    student_id: st.student_id,
    status: getTpRollStatus(g.id, st.student_id, st.today_status),
  }));
  try {
    await api("/api/teacher-portal/submit-session", {
      method: "POST",
      body: JSON.stringify({ ...fd, entries }),
    });
    showToast(t("toast_report_sent"));
    await loadTeacherPortal();
  } catch (err) {
    showToast(err.message, true);
  }
};

// ---------- E4. ADMIN SESSION REPORTS ----------

window.loadReportsView = async function () {
  state.reports = await api("/api/reports");
  renderReportsView();
};

function renderReportsView() {
  const tbody = document.querySelector("#adminReportsTable tbody");
  if (!tbody) return;
  const rows = state.reports || [];
  tbody.innerHTML =
    rows.length === 0
      ? `<tr><td colspan="7" class="empty-cell">${esc(t("empty_reports"))}</td></tr>`
      : rows
          .map(
            (r) => `
          <tr>
            <td>${ltr(r.report_date)}</td>
            <td>${tablePersonHtml(`<strong>${esc(r.teacher_name)}</strong>`, "", r.teacher_name, "cobalt")}</td>
            <td><strong>${ltr(r.group_code)}</strong><br><small style="color:var(--text-muted)">${esc(r.group_name)}</small></td>
            <td>
              <strong>${esc(r.topic)}</strong>
              ${r.homework ? `<br><small style="color:var(--text-muted)">${esc(t("col_homework"))}: ${esc(r.homework)}</small>` : ""}
              ${r.observations ? `<br><small style="color:var(--text-muted)">${esc(r.observations)}</small>` : ""}
            </td>
            <td><span class="badge badge-green">${r.present_count} P</span> <span class="badge badge-amber">${r.late_count} R</span> <span class="badge badge-red">${r.absent_count} A</span></td>
            <td><span class="badge ${r.status === "reviewed" ? "badge-green" : "badge-blue"}">${esc(t(r.status === "reviewed" ? "status_reviewed" : "status_submitted"))}</span></td>
            <td class="actions-cell"><div class="btn-row">
              ${r.absent_count > 0 ? `<button type="button" class="btn btn-whatsapp btn-xs" onclick="openReportAbsentsWhatsAppModal(${r.id})">${esc(t("btn_wa_absent_count", { count: r.absent_count }))}</button>` : ""}
              ${r.status !== "reviewed" ? `<button class="btn btn-primary btn-xs" onclick="markReportReviewed(${r.id})">${esc(t("btn_mark_reviewed"))}</button>` : `<small>${esc(r.admin_note || "✓")}</small>`}
            </div></td>
          </tr>`
          )
          .join("");
}

window.markReportReviewed = async function (reportId) {
  try {
    await api(`/api/reports/${reportId}/review`, {
      method: "PATCH",
      body: JSON.stringify({ status: "reviewed", admin_note: "Validé par la direction" }),
    });
    showToast(t("toast_report_reviewed"));
    await loadReportsView();
  } catch (err) {
    showToast(err.message, true);
  }
};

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
      <div class="dz-id-head" style="display:flex;align-items:center;justify-content:center;gap:10px;text-align:start;">
        <img src="${esc(getActiveLogoSrc())}" style="width:36px;height:36px;border-radius:8px;background:#fff;padding:2px;object-fit:contain;flex-shrink:0;" alt="Logo" />
        <div>
          <div style="font-size:12px;font-weight:700;">${esc(schoolAr)}</div>
          <div style="font-size:11px;opacity:0.85;">${esc(schoolFr)}</div>
        </div>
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
        <div style="display:flex;align-items:center;gap:10px;">
          <img src="${esc(getActiveLogoSrc())}" class="doc-logo-sm" alt="Logo" />
          <div><strong>${esc(st.name_fr || "Institut El-Amel")}</strong><br><small>${esc(st.address || "")} • ${esc(st.phone || "")}</small></div>
        </div>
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

function numberToFrenchWords(num) {
  const n = Math.floor(Math.max(0, Number(num || 0)));
  if (n === 0) return "zéro";
  const u = ["", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
  const d = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante", "quatre-vingt", "quatre-vingt"];
  function below100(v) {
    if (v < 20) return u[v];
    const ten = Math.floor(v / 10);
    const rem = v % 10;
    if (ten === 7 || ten === 9) {
      return d[ten] + (rem === 1 && ten === 7 ? "-et-" : "-") + u[10 + rem];
    }
    if (rem === 0) return d[ten] + (ten === 8 ? "s" : "");
    if (rem === 1 && ten !== 8) return d[ten] + "-et-un";
    return d[ten] + "-" + u[rem];
  }
  function below1000(v) {
    const h = Math.floor(v / 100);
    const r = v % 100;
    let out = "";
    if (h === 1) out = "cent";
    else if (h > 1) out = u[h] + " cent" + (r === 0 ? "s" : "");
    if (r > 0) out += (out ? " " : "") + below100(r);
    return out;
  }
  const m = Math.floor(n / 1000000);
  const k = Math.floor((n % 1000000) / 1000);
  const rest = n % 1000;
  const parts = [];
  if (m > 0) parts.push((m === 1 ? "un million" : `${below1000(m)} millions`));
  if (k === 1) parts.push("mille");
  else if (k > 1) parts.push(`${below1000(k)} mille`);
  if (rest > 0) parts.push(below1000(rest));
  return parts.join(" ");
}

window.printPaymentReceipt = function (p) {
  const s = state.settings || {};
  const paidDate = (p.paid_at || new Date().toISOString()).slice(0, 10);
  const amountWordsFr = numberToFrenchWords(p.amount_dzd);
  const methodFrMap = {
    cash: "Espèces (Caisse)",
    baridimob: "BaridiMob",
    cib: "Carte CIB / Edahabia",
    ccp: "Virement CCP",
  };
  const typeFrMap = {
    tuition: "Frais de scolarité / Tranche de formation",
    registration: "Frais d'inscription annuelle",
    book: "Fournitures & Supports pédagogiques",
  };

  const frenchPaperHtml = `
    <div class="official-paper" id="frenchPaperPrintBox" dir="ltr" style="text-align:left;">
      <div class="official-paper-head">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${esc(getActiveLogoSrc())}" class="doc-logo-sm" alt="Logo" />
          <div>
            <strong style="font-size:15px;">${esc(s.name_fr || "Institut El-Amel")}</strong><br>
            <small>${esc(s.address || "")} — ${esc(s.wilaya || "")}</small><br>
            <small>Tél : ${esc(s.phone || "")} • Email : ${esc(s.email || "")}</small><br>
            <small>RC : ${esc(s.rc_number || "")} | NIF : ${esc(s.nif_number || "")} | Agrément : ${esc(s.agrement_number || "")}</small>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:700;color:#087F70;">REÇU N° ${esc(p.receipt_number)}</div>
          <small>Date : ${esc(paidDate)}</small><br>
          <small>Devise : Dinar Algérien (DZD)</small>
        </div>
      </div>
      <div class="official-paper-title">ATTESTATION &amp; REÇU DE PAIEMENT OFFICIEL</div>
      <p style="font-size:13px;color:#334155;margin-top:0;">
        La Direction de l'établissement <strong>${esc(s.name_fr || "Institut El-Amel")}</strong> certifie avoir <strong>reçu de l'apprenant(e)</strong> la somme détaillée ci-dessous :
      </p>
      <div class="official-paper-grid">
        <div><small>Apprenant(e) :</small><strong>${esc(p.student_name)}${p.student_name_ar ? ` (${esc(p.student_name_ar)})` : ""}</strong></div>
        <div><small>Matricule :</small><strong>${esc(p.matricule || "-")}</strong></div>
        <div><small>Nature du règlement :</small><strong>${esc(typeFrMap[p.payment_type] || p.payment_type || "Scolarité")}</strong></div>
        <div><small>Objet / Groupe :</small><strong>${esc(p.period_label || p.group_code || "-")}</strong></div>
        <div><small>Mode de paiement :</small><strong>${esc(methodFrMap[p.method] || p.method || "Espèces")}${p.reference ? ` (Réf: ${esc(p.reference)})` : ""}</strong></div>
        <div><small>Reste à payer sur cycle :</small><strong>${esc(Number(p.remaining_dzd || 0).toLocaleString("fr-FR"))} DA</strong></div>
      </div>
      <div class="official-amount-box">
        <div>
          <small style="color:#475569;">Montant net encaissé (en chiffres &amp; en lettres) :</small>
          <div style="font-size:18px;font-weight:800;color:#087F70;">${esc(Number(p.amount_dzd || 0).toLocaleString("fr-FR"))} DA</div>
          <div style="font-size:12.5px;font-style:italic;color:#1e293b;">Arrêté le présent reçu à la somme de : <strong>${esc(amountWordsFr)} dinars algériens</strong>.</div>
        </div>
        <span class="badge badge-green">PAYÉ / ACQUITTÉ</span>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:20px;padding-top:12px;border-top:1px solid #cbd5e1;font-size:12px;">
        <div style="border:1px dashed #cbd5e1;border-radius:10px;padding:10px 12px;min-height:74px;">
          <strong>Signature de l'Élève / Parent</strong><br>
          <small style="color:#64748B;">Fait à ${esc(s.commune || "Alger")}, le ${esc(paidDate)}</small>
        </div>
        <div style="border:1px dashed #cbd5e1;border-radius:10px;padding:10px 12px;min-height:74px;text-align:right;">
          <strong>Reçu par &amp; Cachet de la Direction</strong><br>
          <small style="color:#64748B;">Caisse : ${esc(p.received_by || "Administration")}</small>
        </div>
      </div>
    </div>`;

  const ticketHtml = `
    <div class="thermal-receipt" id="receiptPrintBox">
      <center>
        <img src="${esc(getActiveLogoSrc())}" class="doc-logo-sm" style="margin-bottom:4px;" alt="Logo" />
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

  const waUrl = buildWhatsAppPaymentUrl(p);
  const waBtnHtml = waUrl
    ? `<button type="button" class="btn btn-whatsapp" onclick="sendWhatsAppPaymentThanks(${jsonAttr(p)})">${esc(t("btn_wa_pay_thanks"))}</button>`
    : "";

  openModal(
    t("modal_receipt", { receipt: p.receipt_number }),
    `<div class="panel" style="padding:0;border:none;box-shadow:none;">
      <div class="segmented-tabs" style="margin-bottom:14px;">
        <button type="button" class="seg-btn active" onclick="switchSubTab('rp','frpaper',this)">${esc(t("paper_tab_fr"))}</button>
        <button type="button" class="seg-btn" onclick="switchSubTab('rp','ticket80',this)">${esc(t("paper_tab_80"))}</button>
      </div>
      <div class="ptab-pane active" id="rp-frpaper">
        ${frenchPaperHtml}
        <div class="form-actions" style="margin-top:14px;">
          ${waBtnHtml}
          <button class="btn btn-primary" onclick="printHtmlElement('frenchPaperPrintBox')">${esc(t("btn_print_paper_fr"))}</button>
        </div>
      </div>
      <div class="ptab-pane" id="rp-ticket80">
        ${ticketHtml}
        <div class="form-actions" style="margin-top:14px;">
          ${waBtnHtml}
          <button class="btn btn-primary" onclick="printHtmlElement('receiptPrintBox')">${esc(t("btn_print_receipt"))}</button>
        </div>
      </div>
    </div>`
  );
};

function formatDzWhatsAppClient(phone) {
  let digits = String(phone || "").replace(/\D+/g, "");
  if (!digits) return "";
  if (digits.startsWith("00213")) digits = digits.slice(2);
  if (digits.startsWith("2130") && digits.length >= 13) digits = "213" + digits.slice(4);
  else if (digits.startsWith("0") && (digits.length === 9 || digits.length === 10)) digits = "213" + digits.slice(1);
  else if (digits.length === 9 && "567".includes(digits[0])) digits = "213" + digits;
  return digits;
}

function buildPaymentThanksMessage(p) {
  const st = state.settings || {};
  const school = state.lang === "ar" ? (st.name_ar || "معهد الأمل") : (st.name_fr || "Institut El-Amel");
  const parent = p.parent_name || p.student_name || "";
  const student = state.lang === "ar" && p.student_name_ar ? p.student_name_ar : (p.student_name || "");
  const amt = fmtDZD(p.amount_dzd);
  const rem = fmtDZD(p.remaining_dzd || 0);
  const obj = p.period_label || p.group_code || "";
  if (state.lang === "ar") {
    return `السلام عليكم ${parent}،\nشكراً لتسديدكم مبلغ *${amt}* الخاص بـ *${student}* (${obj} — وصل رقم ${p.receipt_number}).\nالمبلغ المتبقي: ${rem}.\nمع تحيات ${school}.`;
  }
  if (state.lang === "en") {
    return `Hello ${parent},\nThank you for your payment of *${amt}* for *${student}* (${obj} — Receipt ${p.receipt_number}).\nRemaining balance: ${rem}.\nBest regards, ${school}.`;
  }
  return `Bonjour ${parent},\nMerci pour votre paiement de *${amt}* pour *${student}* (${obj} — Reçu N° ${p.receipt_number}).\nReste à payer : ${rem}.\nCordialement, ${school}.`;
}

function buildAbsenceNoticeMessage(r) {
  const st = state.settings || {};
  const school = state.lang === "ar" ? (st.name_ar || "معهد الأمل") : (st.name_fr || "Institut El-Amel");
  const parent = r.parent_name || r.student_name || "";
  const student = state.lang === "ar" && r.student_name_ar ? r.student_name_ar : (r.student_name || "");
  const grp = r.group_code || r.group_name || "";
  const dt = r.session_date || new Date().toISOString().slice(0, 10);
  if (state.lang === "ar") {
    return `السلام عليكم ${parent}،\nنحيطكم علماً أن التلميذ(ة) *${student}* تغيّب(ت) اليوم (${dt}) عن حصة الفوج *${grp}*.\nيرجى التواصل مع إدارة ${school} (${st.phone || ""}).`;
  }
  if (state.lang === "en") {
    return `Hello ${parent},\nPlease note that *${student}* did not attend today's class (${dt}) for group *${grp}*.\nPlease contact ${school} administration (${st.phone || ""}).`;
  }
  return `Bonjour ${parent},\nNous vous informons que l'apprenant(e) *${student}* ne s'est pas présenté(e) aujourd'hui (${dt}) au cours du groupe *${grp}*.\nMerci de contacter l'administration de ${school} (${st.phone || ""}).`;
}

function buildWhatsAppPaymentUrl(p) {
  const num = formatDzWhatsAppClient(p.whatsapp_number || p.parent_phone || p.phone || "");
  if (!num) return "";
  return `https://wa.me/${num}?text=${encodeURIComponent(buildPaymentThanksMessage(p))}`;
}

function buildWhatsAppAbsenceUrl(r) {
  const num = formatDzWhatsAppClient(r.whatsapp_number || r.parent_phone || r.phone || "");
  if (!num) return "";
  return `https://wa.me/${num}?text=${encodeURIComponent(buildAbsenceNoticeMessage(r))}`;
}

function openWhatsAppUrl(url, isAuto = false) {
  if (!url) {
    showToast(t("toast_no_parent_phone"), true);
    return;
  }
  const win = window.open(url, "_blank", "noopener,noreferrer");
  if (!win && !isAuto) {
    window.location.href = url;
  }
  showToast(t(isAuto ? "toast_wa_auto_opened" : "toast_wa_opened"));
}

window.sendWhatsAppPaymentThanks = function (p, isAuto = false) {
  openWhatsAppUrl(buildWhatsAppPaymentUrl(p), isAuto);
};

window.sendWhatsAppAbsenceNotice = function (r, isAuto = false) {
  openWhatsAppUrl(buildWhatsAppAbsenceUrl(r), isAuto);
};

window.toggleWhatsAppSettingQuick = async function (field, value) {
  if (!state.settings) return;
  const payload = { ...state.settings, [field]: value };
  delete payload.id;
  try {
    state.settings = await api("/api/settings", { method: "PUT", body: JSON.stringify(payload) });
    const form = document.getElementById("settingsForm");
    if (form && form.elements[field]) form.elements[field].value = value;
    showToast(t("toast_wa_mode_saved"));
    renderActiveViewFromCache();
  } catch (err) {
    showToast(err.message, true);
  }
};

window.openReportAbsentsWhatsAppModal = function (reportId) {
  const r = (state.reports || []).find((x) => x.id === reportId);
  if (!r) return;
  const list = r.absent_students || [];
  openModal(
    t("modal_report_absents", { group: r.group_code, date: r.report_date }),
    `<div style="display:flex;flex-direction:column;gap:10px;">
      <p style="margin:0;color:var(--text-secondary);font-size:13px;">${esc(t("desc_report_absents"))}</p>
      ${
        list.length === 0
          ? `<div class="empty-cell">${esc(t("empty_attendance"))}</div>`
          : list
              .map((st) => {
                const payload = {
                  ...st,
                  group_code: r.group_code,
                  group_name: r.group_name,
                  session_date: r.report_date,
                };
                return `<div class="compact-item">
                  <div>
                    <strong>${esc(st.student_name)}</strong> <small>(${esc(st.matricule || "")})</small><br>
                    <small>${esc(st.parent_name || "-")} • ${ltr(st.parent_phone || "-")}</small>
                  </div>
                  <button type="button" class="btn btn-whatsapp btn-xs" onclick="sendWhatsAppAbsenceNotice(${jsonAttr(payload)})">${esc(t("btn_wa_absent"))}</button>
                </div>`;
              })
              .join("")
      }
    </div>`
  );
};

window.printTeacherPayoutReceipt = function (p) {
  const s = state.settings || {};
  const paidDate = (p.paid_at || new Date().toISOString()).slice(0, 10);
  const receiptNo = p.receipt_number || `DECH-${paidDate.slice(0, 4)}-${String(p.id || 1).padStart(5, "0")}`;
  const amountWordsFr = numberToFrenchWords(p.paid_amount_dzd);
  const isSal = p.payout_category === "salary" || p.compensation_type === "salary";
  const methodFrMap = {
    cash: "Espèces (Caisse)",
    baridimob: "BaridiMob",
    cib: "Carte CIB / Edahabia",
    ccp: "Virement CCP",
  };

  openModal(
    t("modal_decharge", { receipt: receiptNo }),
    `<div class="official-paper" id="teacherPayoutPrintBox" dir="ltr" style="text-align:left;">
      <div class="official-paper-head">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${esc(getActiveLogoSrc())}" class="doc-logo-sm" alt="Logo" />
          <div>
            <strong style="font-size:15px;">${esc(s.name_fr || "Institut El-Amel")}</strong><br>
            <small>${esc(s.address || "")} — ${esc(s.wilaya || "")}</small><br>
            <small>Tél : ${esc(s.phone || "")} • RC : ${esc(s.rc_number || "")} | NIF : ${esc(s.nif_number || "")}</small>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:700;color:#087F70;">DÉCHARGE N° ${esc(receiptNo)}</div>
          <small>Date : ${esc(paidDate)}</small><br>
          <small>${isSal ? "Salaire Mensuel" : "Règlement Contrat"}</small>
        </div>
      </div>

      <div class="official-paper-title">DÉCHARGE &amp; REÇU DE PAIEMENT ENSEIGNANT</div>
      <p style="text-align:center;color:#475569;margin-top:-8px;font-size:13px;">وصل استلام مستحقات أو راتب الأستاذ(ة) — للتوقيع</p>

      <p style="font-size:13px;color:#1e293b;">
        Je soussigné(e) <strong>${esc(p.teacher_name)}</strong>${p.teacher_name_ar ? ` (${esc(p.teacher_name_ar)})` : ""}, reconnais avoir reçu ce jour de l'établissement <strong>${esc(s.name_fr || "Institut El-Amel")}</strong> la somme détaillée ci-dessous :
      </p>

      <div class="official-paper-grid">
        <div><small>Enseignant(e) :</small><strong>${esc(p.teacher_name)}</strong></div>
        <div><small>Spécialité / Tél :</small><strong>${esc(p.teacher_specialty || "-")} ${p.teacher_phone ? `• ${esc(p.teacher_phone)}` : ""}</strong></div>
        <div><small>Régime &amp; Réf :</small><strong>${isSal ? "Salaire Fixe Mensuel" : "Contrat / Prestation"} ${p.contract_ref ? `(${esc(p.contract_ref)})` : ""}</strong></div>
        <div><small>Période / Libellé :</small><strong>${esc(p.period_label || "-")}</strong></div>
        <div><small>Mode de versement :</small><strong>${esc(methodFrMap[p.method] || p.method || "Espèces")}</strong></div>
        <div><small>Reste dû après paiement :</small><strong>${esc(Number(p.balance_due_dzd || 0).toLocaleString("fr-FR"))} DA</strong></div>
      </div>

      <div class="official-amount-box">
        <div>
          <small style="color:#475569;">Montant net perçu par l'enseignant(e) :</small>
          <div style="font-size:18px;font-weight:800;color:#087F70;">${esc(Number(p.paid_amount_dzd || 0).toLocaleString("fr-FR"))} DA</div>
          <div style="font-size:12.5px;font-style:italic;color:#1e293b;">Arrêté le présent reçu à la somme de : <strong>${esc(amountWordsFr)} dinars algériens</strong>.</div>
        </div>
        <span class="badge badge-green">BON POUR ACQUIT</span>
      </div>

      ${p.notes ? `<p style="font-size:12.5px;color:#475569;"><strong>Notes :</strong> ${esc(p.notes)}</p>` : ""}

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-top:22px;padding-top:12px;border-top:1px solid #cbd5e1;font-size:12px;">
        <div style="border:1px dashed #94A3B8;border-radius:10px;padding:10px 12px;min-height:86px;">
          <strong>Signature de l'Enseignant(e)</strong><br>
          <small style="color:#64748B;">Mention « Lu et approuvé — Reçu la somme »</small><br><br>
          <small style="color:#64748B;">Le : ____ / ____ / 20____</small>
        </div>
        <div style="border:1px dashed #94A3B8;border-radius:10px;padding:10px 12px;min-height:86px;text-align:right;">
          <strong>Cachet &amp; Signature de la Direction</strong><br>
          <small style="color:#64748B;">Fait à ${esc(s.commune || "Alger")}, le ${esc(paidDate)}</small>
        </div>
      </div>
    </div>
    <div class="form-actions" style="margin-top:14px;">
      <button type="button" class="btn btn-primary" onclick="printHtmlElement('teacherPayoutPrintBox')">${esc(t("btn_print_signed_paper"))}</button>
    </div>`
  );
};

function computeAgeFromDateStr(dateStr) {
  if (!dateStr) return null;
  const bd = new Date(dateStr);
  if (Number.isNaN(bd.getTime())) return null;
  const today = new Date();
  let age = today.getFullYear() - bd.getFullYear();
  const m = today.getMonth() - bd.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < bd.getDate())) age--;
  return age;
}

function attachMinorParentValidation(formEl) {
  const bdInput = formEl.elements["birth_date"];
  const chkInput = formEl.elements["is_minor_declared"];
  const pName = formEl.elements["parent_name"];
  const pPhone = formEl.elements["parent_phone"];
  const banner = formEl.querySelector("#minorAlertBanner");

  function syncMinorReq() {
    const age = computeAgeFromDateStr(bdInput.value);
    const isMinor = chkInput.checked || (age !== null && age < 18);
    pName.required = isMinor;
    pPhone.required = isMinor;
    if (banner) {
      banner.style.display = isMinor ? "block" : "none";
    }
  }
  bdInput.addEventListener("change", syncMinorReq);
  chkInput.addEventListener("change", syncMinorReq);
  syncMinorReq();
}

function renderStudentFormFields(s = {}) {
  const wilOptions = state.wilayas
    .map((w) => `<option value="${esc(w)}" ${(s.wilaya ? w === s.wilaya : w.startsWith("16")) ? "selected" : ""}>${esc(w)}</option>`)
    .join("");
  return `
      <div class="form-field"><label>${esc(t("lbl_fullname_fr"))}</label><input name="full_name" class="input" value="${esc(s.full_name || "")}" required /></div>
      <div class="form-field"><label>${esc(t("lbl_fullname_ar"))}</label><input name="full_name_ar" class="input" dir="rtl" value="${esc(s.full_name_ar || "")}" /></div>
      <div class="form-field"><label>${esc(t("lbl_birth_date"))}</label><input name="birth_date" type="date" class="input" value="${esc(s.birth_date || "")}" /></div>
      <div class="form-field" style="justify-content:flex-end;">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;margin-top:20px;">
          <input type="checkbox" name="is_minor_declared" ${s.is_minor_declared || s.is_minor ? "checked" : ""} />
          <span>${esc(t("lbl_minor_flag"))}</span>
        </label>
      </div>
      <div class="form-field full-span" id="minorAlertBanner" style="display:none;">
        <div class="badge badge-amber" style="display:block;padding:8px 12px;border-radius:8px;">${esc(t("err_minor_parent_req"))}</div>
      </div>
      <div class="form-field"><label>${esc(t("lbl_track"))}</label>
        <select name="school_track" class="input">
          <option value="langues" ${s.school_track === "langues" ? "selected" : ""}>${esc(t("opt_track_langues"))}</option>
          <option value="soutien" ${s.school_track === "soutien" ? "selected" : ""}>${esc(t("opt_track_soutien"))}</option>
          <option value="both" ${s.school_track === "both" ? "selected" : ""}>${esc(t("opt_track_both"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("lbl_school_level"))}</label><input name="academic_level" class="input" value="${esc(s.academic_level || "3AS / Lycée")}" /></div>
      <div class="form-field"><label>${esc(t("lbl_cefr_level"))}</label><input name="placement_level" class="input" value="${esc(s.placement_level || "A évaluer")}" /></div>
      <div class="form-field"><label>${esc(t("lbl_student_phone"))}</label><input name="phone" class="input" placeholder="0550..." value="${esc(s.phone || "")}" /></div>
      <div class="form-field"><label>${esc(t("lbl_parent_relation"))}</label>
        <select name="parent_relation" class="input">
          <option value="father" ${normalizeParentRelation(s.parent_relation) === "father" ? "selected" : ""}>${esc(t("rel_father"))}</option>
          <option value="mother" ${normalizeParentRelation(s.parent_relation) === "mother" ? "selected" : ""}>${esc(t("rel_mother"))}</option>
          <option value="guardian" ${normalizeParentRelation(s.parent_relation) === "guardian" ? "selected" : ""}>${esc(t("rel_guardian"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("lbl_parent_name"))}</label><input name="parent_name" class="input" value="${esc(s.parent_name || "")}" /></div>
      <div class="form-field"><label>${esc(t("lbl_parent_phone"))}</label><input name="parent_phone" class="input" placeholder="0550..." value="${esc(s.parent_phone || "")}" /></div>
      <div class="form-field"><label>${esc(t("lbl_parent_email"))}</label><input name="parent_email" type="email" class="input" placeholder="parent@email.dz" value="${esc(s.parent_email || "")}" /></div>
      <div class="form-field"><label>${esc(t("lbl_wilaya"))}</label><select name="wilaya" class="input">${wilOptions}</select></div>
      <div class="form-field"><label>${esc(t("lbl_commune"))}</label><input name="commune" class="input" value="${esc(s.commune || "")}" /></div>`;
}

window.openNewStudentModal = function () {
  openModal(
    t("modal_new_student"),
    `<form id="newStudentForm" class="form-grid">
      ${renderStudentFormFields({})}
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_create_student_qr"))}</button></div>
    </form>`
  );
  const formEl = document.getElementById("newStudentForm");
  attachMinorParentValidation(formEl);
  formEl.onsubmit = async (e) => {
    e.preventDefault();
    const raw = new FormData(e.target);
    const fd = Object.fromEntries(raw);
    fd.is_minor_declared = formEl.elements["is_minor_declared"].checked;
    if (!fd.birth_date) fd.birth_date = null;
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

window.openEditStudentModal = function (studentId) {
  const s = state.students.find((x) => x.id === studentId) || state.activeStudentProfile;
  if (!s) return;
  openModal(
    `${t("btn_edit_student")} — ${s.full_name}`,
    `<form id="editStudentForm" class="form-grid">
      ${renderStudentFormFields(s)}
      <div class="form-field full-span"><label>${esc(t("lbl_notes"))}</label><input name="notes" class="input" value="${esc(s.notes || "")}" /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_update"))}</button></div>
    </form>`
  );
  const formEl = document.getElementById("editStudentForm");
  attachMinorParentValidation(formEl);
  formEl.onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.is_minor_declared = formEl.elements["is_minor_declared"].checked;
    if (!fd.birth_date) fd.birth_date = null;
    try {
      await api(`/api/students/${studentId}`, { method: "PATCH", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_student_updated"));
      await openStudentProfile(studentId);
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
      <div class="form-field full-span">
        <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-weight:600;color:#128C7E;">
          <input type="checkbox" id="paySendWaCheck" ${(state.settings?.whatsapp_payment_mode || "manual") === "auto" ? "checked" : ""} />
          <span>${esc(t("chk_send_wa_pay_thanks"))}</span>
        </label>
      </div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_collect_receipt"))}</button></div>
    </form>`
  );
  document.getElementById("paymentForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.student_id = Number(fd.student_id);
    fd.enrollment_id = fd.enrollment_id ? Number(fd.enrollment_id) : null;
    fd.amount_dzd = Number(fd.amount_dzd);
    const shouldAutoWa = document.getElementById("paySendWaCheck")?.checked;
    try {
      const receipt = await api("/api/payments", { method: "POST", body: JSON.stringify(fd) });
      showToast(t("toast_receipt_paid", { receipt: receipt.receipt_number }));
      printPaymentReceipt(receipt);
      if (shouldAutoWa) sendWhatsAppPaymentThanks(receipt, true);
      if (state.view === "student-profile") await openStudentProfile(fd.student_id);
      else await refreshCurrentView();
    } catch (err) {
      showToast(err.message, true);
    }
  };
};

window.openTeacherPayoutModal = function (teacherId, name, suggested, defaultCat = "contract") {
  const isSal = defaultCat === "salary";
  openModal(
    t("modal_payout", { name }),
    `<form id="payoutForm" class="form-grid">
      <input type="hidden" name="teacher_id" value="${teacherId}" />
      <div class="form-field"><label>${esc(t("lbl_payout_category"))}</label>
        <select name="payout_category" class="input">
          <option value="contract" ${!isSal ? "selected" : ""}>${esc(t("opt_comp_contract"))}</option>
          <option value="salary" ${isSal ? "selected" : ""}>${esc(t("opt_comp_salary"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("lbl_period"))}</label><input name="period_label" class="input" value="${esc(t("val_default_payout_period"))}" required /></div>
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
      const res = await api("/api/teacher-payouts", { method: "POST", body: JSON.stringify(fd) });
      showToast(t("toast_payout_saved"));
      if (res.payout) printTeacherPayoutReceipt(res.payout);
      else closeModal();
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

function calcAlgerianPayrollJS({
  base_salary_dzd = 0,
  iep_dzd = 0,
  performance_bonus_dzd = 0,
  panier_dzd = 0,
  transport_dzd = 0,
  extra_fixed_dzd = 0,
  cnas_enabled = true,
}) {
  const base = Math.max(0, Math.round(Number(base_salary_dzd || 0)));
  const iep = Math.max(0, Math.round(Number(iep_dzd || 0)));
  const perf = Math.max(0, Math.round(Number(performance_bonus_dzd || 0)));
  const panier = Math.max(0, Math.round(Number(panier_dzd || 0)));
  const transport = Math.max(0, Math.round(Number(transport_dzd || 0)));
  const extraFixed = Math.max(0, Math.round(Number(extra_fixed_dzd || 0)));
  const salairePoste = base + iep + perf + extraFixed;
  const salaireBrut = salairePoste + panier + transport;
  let cnasEmp = 0;
  let cnasEmployer = 0;
  let irg = 0;
  let taxable = salaireBrut;
  if (cnas_enabled && salairePoste > 0) {
    cnasEmp = Math.round(salairePoste * 0.09);
    cnasEmployer = Math.round(salairePoste * 0.26);
    taxable = Math.max(0, salairePoste - cnasEmp + panier + transport);
    if (taxable > 30000) {
      let brutIrg = 0;
      if (taxable > 20000) brutIrg += Math.min(taxable - 20000, 20000) * 0.23;
      if (taxable > 40000) brutIrg += Math.min(taxable - 40000, 40000) * 0.27;
      if (taxable > 80000) brutIrg += Math.min(taxable - 80000, 80000) * 0.30;
      if (taxable > 160000) brutIrg += Math.min(taxable - 160000, 160000) * 0.33;
      if (taxable > 320000) brutIrg += (taxable - 320000) * 0.35;
      const abattement = Math.min(1500, Math.max(1000, brutIrg * 0.4));
      let irgCalc = Math.max(0, brutIrg - abattement);
      if (taxable < 35000) {
        irgCalc = Math.max(0, irgCalc * (137 / 51) - 27925 / 8);
      }
      irg = Math.round(irgCalc);
    }
  }
  const net = Math.max(0, salaireBrut - cnasEmp - irg);
  return { salairePoste, salaireBrut, cnasEmp, cnasEmployer, taxable, irg, net };
}

function buildTeacherCompSectionHTML(prefix, tr = {}, isEdit = false) {
  const isSal = tr.compensation_type === "salary" || tr.payout_model === "fixed_monthly";
  const cnasChecked = tr.cnas_enabled !== false;
  const fam = tr.family_situation || "Célibataire";
  const baseVal = Number(tr.base_salary_dzd || (isSal ? tr.payout_rate : 0) || 35000);
  return `
    <div class="form-field full-span" style="padding:12px;background:var(--surface-subtle);border:1px solid var(--border);border-radius:12px;">
      <label style="display:block;margin-bottom:8px;font-weight:700;">${esc(t("lbl_comp_mode"))}</label>
      <div class="form-grid" style="gap:10px;">
        <div class="form-field"><label>${esc(t("lbl_agreement_type"))}</label>
          <select name="compensation_type" id="${prefix}CompType" class="input">
            <option value="contract" ${!isSal ? "selected" : ""}>${esc(t("opt_comp_contract"))}</option>
            <option value="salary" ${isSal ? "selected" : ""}>${esc(t("opt_comp_salary"))}</option>
          </select>
        </div>
        <div class="form-field"><label>${esc(t("lbl_contract_subtype"))}</label>
          ${isEdit
            ? `<input name="contract_type" id="${prefix}ContractType" class="input" value="${esc(tr.contract_type || "")}" />`
            : `<select name="contract_type" id="${prefix}ContractType" class="input">
                <option value="Partage %">${esc(t("ct_share"))}</option>
                <option value="Vacataire / Séance">${esc(t("ct_vacataire"))}</option>
                <option value="CDD">${esc(t("ct_cdd"))}</option>
                <option value="CDI / Salarié" ${isSal ? "selected" : ""}>${esc(t("ct_cdi"))}</option>
              </select>`}
        </div>
        <div class="form-field ${isSal ? "hidden" : ""}" id="${prefix}PayoutModelWrap"><label>${esc(t("lbl_payout_model"))}</label>
          <select name="payout_model" id="${prefix}PayoutModel" class="input">
            <option value="percentage" ${tr.payout_model === "percentage" ? "selected" : ""}>${esc(t("opt_model_pct"))}</option>
            <option value="per_session" ${tr.payout_model === "per_session" ? "selected" : ""}>${esc(t("opt_model_session"))}</option>
            <option value="hourly" ${tr.payout_model === "hourly" ? "selected" : ""}>${esc(t("opt_model_hour"))}</option>
            <option value="fixed_monthly" ${isSal ? "selected" : ""}>${esc(t("opt_model_fixed"))}</option>
          </select>
        </div>
        <div class="form-field ${isSal ? "hidden" : ""}" id="${prefix}RateWrap"><label id="${prefix}RateLabel">${esc(t("lbl_rate"))}</label>
          <input name="payout_rate" id="${prefix}PayoutRate" type="number" step="0.5" min="0" class="input" value="${Number(tr.payout_rate ?? 50)}" required />
        </div>
        ${isEdit ? `<div class="form-field"><label>${esc(t("lbl_contract_ref"))}</label><input name="contract_ref" class="input" value="${esc(tr.contract_ref || "")}" /></div>` : ""}
        <div class="form-field"><label>${esc(t("lbl_contract_start"))}</label><input name="contract_start" type="date" class="input" value="${esc(tr.contract_start || new Date().toISOString().slice(0, 10))}" /></div>
        <div class="form-field"><label>${esc(t("lbl_contract_end"))}</label><input name="contract_end" type="date" class="input" value="${esc(tr.contract_end || "")}" /></div>
      </div>

      <div id="${prefix}DzSalaryBox" class="${isSal ? "" : "hidden"}" style="margin-top:12px;padding:12px;background:var(--surface);border:1px solid var(--primary-border);border-radius:10px;">
        <div style="font-size:12.5px;font-weight:700;color:var(--primary);margin-bottom:8px;">${esc(t("dz_payroll_title"))}</div>
        <div class="form-grid" style="gap:10px;">
          <div class="form-field"><label>${esc(t("lbl_base_salary"))}</label><input name="base_salary_dzd" id="${prefix}BaseSalary" type="number" min="0" step="500" class="input" value="${baseVal}" /></div>
          <div class="form-field"><label>${esc(t("lbl_iep"))}</label><input name="iep_dzd" id="${prefix}Iep" type="number" min="0" step="100" class="input" value="${Number(tr.iep_dzd || 0)}" /></div>
          <div class="form-field"><label>${esc(t("lbl_perf_bonus"))}</label><input name="performance_bonus_dzd" id="${prefix}Perf" type="number" min="0" step="100" class="input" value="${Number(tr.performance_bonus_dzd || 0)}" /></div>
          <div class="form-field"><label>${esc(t("lbl_panier"))}</label><input name="panier_dzd" id="${prefix}Panier" type="number" min="0" step="100" class="input" value="${Number(tr.panier_dzd || 0)}" /></div>
          <div class="form-field"><label>${esc(t("lbl_transport"))}</label><input name="transport_dzd" id="${prefix}Transport" type="number" min="0" step="100" class="input" value="${Number(tr.transport_dzd || 0)}" /></div>
          <div class="form-field"><label>${esc(t("lbl_cnas_number"))}</label><input name="cnas_number" class="input" dir="ltr" placeholder="16 2849 0192 44" value="${esc(tr.cnas_number || "")}" /></div>
          <div class="form-field"><label>${esc(t("lbl_family_situation"))}</label>
            <select name="family_situation" class="input">
              <option value="Célibataire" ${fam === "Célibataire" ? "selected" : ""}>${esc(t("opt_fam_single"))}</option>
              <option value="Marié(e)" ${fam === "Marié(e)" ? "selected" : ""}>${esc(t("opt_fam_married"))}</option>
              <option value="Marié(e) avec enfants" ${fam === "Marié(e) avec enfants" ? "selected" : ""}>${esc(t("opt_fam_married_kids"))}</option>
            </select>
          </div>
          <div class="form-field" style="display:flex;align-items:flex-end;">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;font-size:12.5px;font-weight:600;padding:8px 0;">
              <input type="checkbox" name="cnas_enabled" id="${prefix}CnasEnabled" ${cnasChecked ? "checked" : ""} />
              <span>${esc(t("lbl_cnas_apply"))}</span>
            </label>
          </div>
        </div>
        <div id="${prefix}PayrollPreview" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:8px;margin-top:10px;padding:10px;background:var(--primary-soft);border-radius:8px;font-size:12.5px;"></div>
      </div>

      <div style="margin-top:10px;padding:10px 12px;background:var(--surface);border:1px dashed var(--border);border-radius:10px;">
        <div style="font-size:12px;font-weight:700;color:var(--text-secondary);margin-bottom:6px;">${esc(t("lbl_hybrid_bonus_box"))}</div>
        <div class="form-grid" style="gap:10px;">
          <div class="form-field"><label>${esc(t("lbl_extra_pct"))}</label><input name="extra_percentage_rate" id="${prefix}ExtraPct" type="number" min="0" max="100" step="0.5" class="input" value="${Number(tr.extra_percentage_rate || 0)}" /></div>
          <div class="form-field"><label>${esc(t("lbl_extra_fixed"))}</label><input name="extra_fixed_dzd" id="${prefix}ExtraFixed" type="number" min="0" step="100" class="input" value="${Number(tr.extra_fixed_dzd || 0)}" /></div>
        </div>
      </div>

      <div class="form-field full-span" style="margin-top:10px;"><label>${esc(t("lbl_contract_terms"))}</label><input name="contract_terms" class="input" placeholder="${esc(t("ph_contract_terms"))}" value="${esc(tr.contract_terms || "")}" /></div>
    </div>`;
}

function bindTeacherCompForm(formEl, prefix) {
  const compSel = document.getElementById(`${prefix}CompType`);
  const ctSel = document.getElementById(`${prefix}ContractType`);
  const pmSel = document.getElementById(`${prefix}PayoutModel`);
  const pmWrap = document.getElementById(`${prefix}PayoutModelWrap`);
  const rateWrap = document.getElementById(`${prefix}RateWrap`);
  const rateInp = document.getElementById(`${prefix}PayoutRate`);
  const rateLbl = document.getElementById(`${prefix}RateLabel`);
  const dzBox = document.getElementById(`${prefix}DzSalaryBox`);
  const preview = document.getElementById(`${prefix}PayrollPreview`);

  function updatePayrollPreview() {
    if (!preview) return;
    const calc = calcAlgerianPayrollJS({
      base_salary_dzd: document.getElementById(`${prefix}BaseSalary`)?.value,
      iep_dzd: document.getElementById(`${prefix}Iep`)?.value,
      performance_bonus_dzd: document.getElementById(`${prefix}Perf`)?.value,
      panier_dzd: document.getElementById(`${prefix}Panier`)?.value,
      transport_dzd: document.getElementById(`${prefix}Transport`)?.value,
      extra_fixed_dzd: document.getElementById(`${prefix}ExtraFixed`)?.value,
      cnas_enabled: document.getElementById(`${prefix}CnasEnabled`)?.checked,
    });
    if (compSel.value === "salary") {
      rateInp.value = calc.base_salary_dzd || Number(document.getElementById(`${prefix}BaseSalary`)?.value || 0);
    }
    preview.innerHTML = `
      <div><small style="color:var(--text-muted);">${esc(t("lbl_gross_salary"))}</small><div style="font-weight:700;">${esc(fmtDZD(calc.salaireBrut))}</div></div>
      <div><small style="color:var(--text-muted);">${esc(t("lbl_cnas_emp"))}</small><div style="font-weight:700;color:var(--danger);">-${esc(fmtDZD(calc.cnasEmp))}</div></div>
      <div><small style="color:var(--text-muted);">${esc(t("lbl_irg_tax"))}</small><div style="font-weight:700;color:var(--danger);">-${esc(fmtDZD(calc.irg))}</div></div>
      <div><small style="color:var(--text-muted);">${esc(t("lbl_net_salary"))}</small><div style="font-weight:800;color:var(--primary);font-size:14px;">${esc(fmtDZD(calc.net))}</div></div>
      <div><small style="color:var(--text-muted);">${esc(t("lbl_cnas_employer"))}</small><div style="font-weight:600;">${esc(fmtDZD(calc.cnasEmployer))}</div></div>`;
  }

  function syncMode() {
    const isSal = compSel.value === "salary";
    dzBox.classList.toggle("hidden", !isSal);
    pmWrap.classList.toggle("hidden", isSal);
    rateWrap.classList.toggle("hidden", isSal);
    if (isSal) {
      pmSel.value = "fixed_monthly";
      if (ctSel.tagName === "SELECT") ctSel.value = "CDI / Salarié";
      else if (!ctSel.value || ctSel.value.includes("Partage") || ctSel.value.includes("Vacataire")) ctSel.value = "CDI / Salarié";
      const baseInp = document.getElementById(`${prefix}BaseSalary`);
      if (baseInp && Number(baseInp.value || 0) <= 0) baseInp.value = 35000;
      rateInp.value = Number(baseInp?.value || 35000);
    } else {
      if (pmSel.value === "fixed_monthly") pmSel.value = "percentage";
      if (ctSel.tagName === "SELECT" && ctSel.value === "CDI / Salarié") ctSel.value = "Partage %";
      rateLbl.textContent = t("lbl_rate");
      if (pmSel.value === "percentage" && Number(rateInp.value) > 100) rateInp.value = 50;
    }
    updatePayrollPreview();
  }

  compSel.addEventListener("change", syncMode);
  pmSel.addEventListener("change", () => {
    if (pmSel.value === "fixed_monthly") {
      compSel.value = "salary";
      syncMode();
    } else if (compSel.value === "salary") {
      compSel.value = "contract";
      syncMode();
    }
  });
  [`${prefix}BaseSalary`, `${prefix}Iep`, `${prefix}Perf`, `${prefix}Panier`, `${prefix}Transport`, `${prefix}ExtraFixed`, `${prefix}CnasEnabled`].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.addEventListener(el.type === "checkbox" ? "change" : "input", updatePayrollPreview);
  });
  updatePayrollPreview();
}

function extractTeacherPayload(formEl, isCreate = false) {
  const fd = Object.fromEntries(new FormData(formEl));
  const isSal = fd.compensation_type === "salary";
  fd.base_salary_dzd = isSal ? Math.max(0, Math.round(Number(fd.base_salary_dzd || 0))) : 0;
  fd.iep_dzd = isSal ? Math.max(0, Math.round(Number(fd.iep_dzd || 0))) : 0;
  fd.performance_bonus_dzd = isSal ? Math.max(0, Math.round(Number(fd.performance_bonus_dzd || 0))) : 0;
  fd.panier_dzd = isSal ? Math.max(0, Math.round(Number(fd.panier_dzd || 0))) : 0;
  fd.transport_dzd = isSal ? Math.max(0, Math.round(Number(fd.transport_dzd || 0))) : 0;
  fd.extra_fixed_dzd = Math.max(0, Math.round(Number(fd.extra_fixed_dzd || 0)));
  fd.extra_percentage_rate = Math.max(0, Math.min(100, Number(fd.extra_percentage_rate || 0)));
  fd.cnas_enabled = Boolean(formEl.elements["cnas_enabled"]?.checked);
  fd.cnas_number = (fd.cnas_number || "").trim();
  fd.family_situation = (fd.family_situation || "Célibataire").trim();
  fd.payout_rate = isSal ? fd.base_salary_dzd : Number(fd.payout_rate || 0);
  if (isCreate) {
    if (!fd.username || !fd.username.trim()) delete fd.username;
    if (!fd.password || !fd.password.trim()) delete fd.password;
    if (!fd.contract_start) delete fd.contract_start;
    if (!fd.contract_end) delete fd.contract_end;
  } else {
    if (!fd.contract_start) fd.contract_start = null;
    if (!fd.contract_end) fd.contract_end = null;
  }
  return fd;
}

function openTeacherModal() {
  openModal(
    t("modal_new_teacher"),
    `<form id="newTeacherForm" class="form-grid">
      <div class="form-field"><label>${esc(t("lbl_fullname"))}</label><input name="full_name" class="input" required /></div>
      <div class="form-field"><label>${esc(t("lbl_fullname_ar"))}</label><input name="full_name_ar" class="input" dir="rtl" /></div>
      <div class="form-field"><label>${esc(t("col_telephone"))}</label><input name="phone" class="input" required /></div>
      <div class="form-field"><label>${esc(t("col_specialty"))}</label><input name="specialty" class="input" placeholder="Anglais / Maths BAC" required /></div>

      ${buildTeacherCompSectionHTML("nt", { compensation_type: "contract", payout_model: "percentage", payout_rate: 50 }, false)}

      <div class="form-field full-span" style="padding:10px 12px;background:var(--primary-soft);border-radius:10px;">
        <div style="font-size:12.5px;font-weight:700;color:var(--primary);margin-bottom:6px;">${esc(t("lbl_auto_account_hint"))}</div>
        <div class="form-grid" style="gap:10px;">
          <div class="form-field"><label>${esc(t("lbl_teacher_login"))}</label><input name="username" class="input" placeholder="${esc(t("ph_auto_gen"))}" /></div>
          <div class="form-field"><label>${esc(t("lbl_teacher_pass"))}</label><input name="password" type="text" class="input" placeholder="${esc(t("ph_auto_gen"))}" /></div>
        </div>
      </div>

      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_add_teacher"))}</button></div>
    </form>`
  );
  const f = document.getElementById("newTeacherForm");
  bindTeacherCompForm(f, "nt");

  f.onsubmit = async (e) => {
    e.preventDefault();
    const fd = extractTeacherPayload(e.target, true);
    try {
      const created = await api("/api/teachers", { method: "POST", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_teacher_added"));
      await refreshCurrentView();
      if (created.created_account) {
        showTeacherCredentialsModal(created.full_name, created.created_account.username, created.created_account.password, true);
      }
    } catch (err) {
      showToast(err.message, true);
    }
  };
}

window.copyCredText = function (text) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(t("toast_copied"))).catch(() => {});
  } else {
    showToast(text);
  }
};

window.showTeacherCredentialsModal = function (name, username, password, isNew = false) {
  openModal(
    t("modal_teacher_creds", { name }),
    `<div style="display:flex;flex-direction:column;gap:12px;">
      <p style="margin:0;color:var(--text-secondary);font-size:13.5px;">${esc(t(isNew ? "creds_created_desc" : "creds_reset_desc"))}</p>
      <div class="mini-card" style="background:var(--surface-subtle);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:10px;">
          <div>
            <small style="color:var(--text-muted);">${esc(t("col_username"))}</small>
            <div style="font-size:16px;font-weight:700;font-family:monospace;" dir="ltr">${esc(username)}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-xs" onclick="copyCredText(${jsonAttr(username)})">${esc(t("btn_copy"))}</button>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;padding-top:10px;border-top:1px solid var(--border);">
          <div>
            <small style="color:var(--text-muted);">${esc(t("lbl_password"))}</small>
            <div style="font-size:16px;font-weight:700;font-family:monospace;color:var(--primary);" dir="ltr">${esc(password)}</div>
          </div>
          <button type="button" class="btn btn-secondary btn-xs" onclick="copyCredText(${jsonAttr(password)})">${esc(t("btn_copy"))}</button>
        </div>
      </div>
      <small style="color:var(--text-muted);">${esc(t("creds_change_later_note"))}</small>
      <div class="form-actions"><button type="button" class="btn btn-primary" onclick="closeModal()">OK</button></div>
    </div>`
  );
};

window.resetTeacherCredentials = async function (teacherId, fullName) {
  try {
    const res = await api(`/api/teachers/${teacherId}/reset-credentials`, { method: "POST" });
    showTeacherCredentialsModal(fullName, res.username, res.password, false);
    if (state.view === "teacher-profile") await openTeacherProfile(teacherId);
  } catch (err) {
    showToast(err.message, true);
  }
};

window.openChangeCredentialsModal = function () {
  if (!state.authUser) {
    openLoginModal();
    return;
  }
  openModal(
    t("btn_change_creds"),
    `<form id="changeCredsForm" class="form-grid">
      <div class="form-field full-span">
        <label>${esc(t("lbl_current_pass"))}</label>
        <input name="current_password" type="password" class="input" required />
      </div>
      <div class="form-field">
        <label>${esc(t("lbl_new_username"))}</label>
        <input name="new_username" class="input" value="${esc(state.authUser.username || "")}" minlength="3" />
      </div>
      <div class="form-field">
        <label>${esc(t("lbl_new_pass"))}</label>
        <input name="new_password" type="password" class="input" minlength="4" placeholder="••••••••" />
      </div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_save_creds"))}</button></div>
    </form>`
  );
  document.getElementById("changeCredsForm").onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    if (!fd.new_username || !fd.new_username.trim()) delete fd.new_username;
    if (!fd.new_password || !fd.new_password.trim()) delete fd.new_password;
    try {
      const res = await api("/api/auth/change-credentials", { method: "POST", body: JSON.stringify(fd) });
      state.authToken = res.token;
      state.authUser = res.user;
      localStorage.setItem("madrassati_token", res.token);
      closeModal();
      applyRoleUI();
      showToast(t("toast_creds_updated"));
      await refreshCurrentView();
    } catch (err) {
      showToast(err.message, true);
    }
  };
};

window.openEditTeacherContractModal = async function (teacherId) {
  let tr = state.activeTeacherProfile && state.activeTeacherProfile.id === teacherId ? state.activeTeacherProfile : null;
  if (!tr) tr = await api(`/api/teachers/${teacherId}`);
  openModal(
    t("modal_edit_contract", { name: tr.full_name }),
    `<form id="editContractForm" class="form-grid">
      ${buildTeacherCompSectionHTML("ec", tr, true)}
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_save_contract"))}</button></div>
    </form>`
  );
  const ecForm = document.getElementById("editContractForm");
  bindTeacherCompForm(ecForm, "ec");
  ecForm.onsubmit = async (e) => {
    e.preventDefault();
    const fd = extractTeacherPayload(e.target, false);
    try {
      await api(`/api/teachers/${teacherId}/contract`, { method: "PATCH", body: JSON.stringify(fd) });
      closeModal();
      showToast(t("toast_contract_saved"));
      await openTeacherProfile(teacherId);
    } catch (err) {
      showToast(err.message, true);
    }
  };
};

window.printTeacherContractOrPayslip = async function (teacherId) {
  let tr = state.activeTeacherProfile && state.activeTeacherProfile.id === teacherId ? state.activeTeacherProfile : null;
  if (!tr) tr = await api(`/api/teachers/${teacherId}`);
  const st = state.settings || {};
  const isSal = tr.compensation_type === "salary";
  const todayStr = new Date().toLocaleDateString("fr-FR");
  const pr = tr.payroll || {};
  const netWordsFr = numberToFrenchWords(pr.net_salary_dzd || tr.earned_dzd || 0);

  const dzPayslipRows = isSal
    ? `
      <div style="margin:12px 0;border:1px solid #cbd5e1;border-radius:8px;overflow:hidden;">
        <table style="width:100%;border-collapse:collapse;font-size:12.5px;">
          <thead>
            <tr style="background:#101828;color:#ffffff;">
              <th style="padding:7px 10px;text-align:left;">Désignation / Rubrique (Loi Algérienne)</th>
              <th style="padding:7px 10px;text-align:center;">Base / Régime</th>
              <th style="padding:7px 10px;text-align:right;">Gains (DA)</th>
              <th style="padding:7px 10px;text-align:right;">Retenues (DA)</th>
            </tr>
          </thead>
          <tbody>
            <tr><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;">Salaire de Base</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">Cotisable • Imposable</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">${esc(fmtDZD(pr.base_salary_dzd || 0))}</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">—</td></tr>
            ${pr.iep_dzd ? `<tr><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;">IEP (Expérience Professionnelle)</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">Cotisable • Imposable</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">${esc(fmtDZD(pr.iep_dzd))}</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">—</td></tr>` : ""}
            ${pr.performance_bonus_dzd ? `<tr><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;">Prime de Rendement (PRI / PRC)</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">Cotisable • Imposable</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">${esc(fmtDZD(pr.performance_bonus_dzd))}</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">—</td></tr>` : ""}
            ${pr.extra_fixed_dzd ? `<tr><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;">Complément / Autre Montant Fixe</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">Cotisable • Imposable</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">${esc(fmtDZD(pr.extra_fixed_dzd))}</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">—</td></tr>` : ""}
            ${pr.pct_bonus_dzd ? `<tr><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;">Commission Additionnelle (${esc(pr.extra_percentage_rate)}%)</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">Cotisable • Imposable</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">${esc(fmtDZD(pr.pct_bonus_dzd))}</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">—</td></tr>` : ""}
            ${pr.panier_dzd ? `<tr><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;">Indemnité de Panier</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">Non cotisable • Imposable</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">${esc(fmtDZD(pr.panier_dzd))}</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">—</td></tr>` : ""}
            ${pr.transport_dzd ? `<tr><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;">Indemnité de Transport</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">Non cotisable • Imposable</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">${esc(fmtDZD(pr.transport_dzd))}</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">—</td></tr>` : ""}
            <tr style="background:#f8fafc;font-weight:700;">
              <td style="padding:7px 10px;border-bottom:1px solid #cbd5e1;" colspan="2">Total Salaire Brut (Salaire de Poste : ${esc(fmtDZD(pr.salaire_poste_dzd || 0))})</td>
              <td style="padding:7px 10px;border-bottom:1px solid #cbd5e1;text-align:right;">${esc(fmtDZD(pr.salaire_brut_dzd || 0))}</td>
              <td style="padding:7px 10px;border-bottom:1px solid #cbd5e1;text-align:right;">—</td>
            </tr>
            <tr><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;">Cotisation Sécurité Sociale CNAS (Salarié)</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">${pr.cnas_enabled ? "9% sur Salaire de Poste" : "Exonéré"}</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">—</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;color:#b91c1c;">-${esc(fmtDZD(pr.cnas_employee_dzd || 0))}</td></tr>
            <tr><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;">Retenue IRG Salaires (Barème Art. 104 CIDTA)</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:center;">RNI : ${esc(fmtDZD(pr.taxable_income_dzd || 0))}</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;">—</td><td style="padding:6px 10px;border-bottom:1px solid #e2e8f0;text-align:right;color:#b91c1c;">-${esc(fmtDZD(pr.irg_dzd || 0))}</td></tr>
          </tbody>
        </table>
      </div>
      <div class="official-amount-box" style="margin-top:8px;">
        <div>
          <small>SALAIRE NET À PAYER (Virement / Espèces) :</small>
          <div style="font-size:20px;font-weight:800;color:#087F70;">${esc(fmtDZD(pr.net_salary_dzd || 0))}</div>
          <small style="color:#475467;">Arrêté à la somme de : <strong>${esc(netWordsFr)} dinars algériens</strong> • Charge patronale CNAS (26%) : ${esc(fmtDZD(pr.cnas_employer_dzd || 0))}</small>
        </div>
      </div>`
    : `<div class="official-amount-box">
        <div>
          <small>Récapitulatif financier cumulé :</small>
          <div><strong>Acquis : ${esc(Number(tr.earned_dzd || 0).toLocaleString("fr-FR"))} DA</strong> • Versé : ${esc(Number(tr.already_paid_dzd || 0).toLocaleString("fr-FR"))} DA • <strong>Solde dû : ${esc(Number(tr.balance_due_dzd || 0).toLocaleString("fr-FR"))} DA</strong></div>
        </div>
      </div>`;

  openModal(
    isSal ? t("doc_salary_title") : t("doc_contract_title"),
    `<div class="official-paper" id="teacherContractPrintBox" dir="ltr" style="text-align:left;">
      <div class="official-paper-head">
        <div style="display:flex;align-items:center;gap:12px;">
          <img src="${esc(getActiveLogoSrc())}" class="doc-logo-sm" alt="Logo" />
          <div>
            <strong style="font-size:15px;">${esc(st.name_fr || "Institut El-Amel")}</strong><br>
            <small>${esc(st.address || "")} — ${esc(st.wilaya || "")}</small><br>
            <small>RC : ${esc(st.rc_number || "")} | NIF : ${esc(st.nif_number || "")} | Agrément : ${esc(st.agrement_number || "")}</small>
          </div>
        </div>
        <div style="text-align:right;">
          <div style="font-weight:700;color:#087F70;">${esc(tr.contract_ref || `CTR-${tr.id}`)}</div>
          <small>Date : ${esc(todayStr)}</small>
        </div>
      </div>
      <div class="official-paper-title">${isSal ? "BULLETIN DE PAIE MENSUEL — CODE DU TRAVAIL ALGÉRIE" : "CONTRAT DE PRESTATION PÉDAGOGIQUE"}</div>
      <div class="official-paper-grid">
        <div><small>Enseignant(e) :</small><strong>${esc(tr.full_name)} ${tr.full_name_ar ? `(${esc(tr.full_name_ar)})` : ""}</strong></div>
        <div><small>Spécialité :</small><strong>${esc(tr.specialty)}</strong></div>
        <div><small>Téléphone :</small><strong>${esc(tr.phone)}</strong></div>
        <div><small>Régime :</small><strong>${isSal ? "Salaire Mensuel Fixe" : "Contrat / Accord"} (${esc(tr.contract_type || "-")})</strong></div>
        ${isSal
          ? `<div><small>N° CNAS / SS :</small><strong>${esc(tr.cnas_number || "En cours")}</strong></div><div><small>Situation familiale :</small><strong>${esc(tr.family_situation || "Célibataire")}</strong></div>`
          : `<div><small>Rémunération convenue :</small><strong>${esc(formatPayoutModel(tr))}</strong></div><div><small>Période / Validité :</small><strong>${esc(tr.contract_start || "-")} ${tr.contract_end ? `→ ${esc(tr.contract_end)}` : "(Reconduit)"}</strong></div>`}
      </div>
      ${dzPayslipRows}
      ${tr.contract_terms ? `<p style="font-size:13px;color:#334155;"><strong>Clauses &amp; Conditions :</strong> ${esc(tr.contract_terms)}</p>` : ""}
      <div style="display:flex;justify-content:space-between;margin-top:26px;padding-top:12px;border-top:1px solid #cbd5e1;font-size:12px;">
        <div><strong>Signature de l'Enseignant(e)</strong><br><small>Lu et approuvé</small></div>
        <div style="text-align:right;"><strong>Direction de l'Établissement</strong><br><small>${esc(st.commune || "Alger")}, le ${esc(todayStr)}</small></div>
      </div>
    </div>
    <div class="form-actions" style="margin-top:14px;">
      <button type="button" class="btn btn-primary" onclick="printHtmlElement('teacherContractPrintBox')">${esc(t("btn_print_attestation"))}</button>
    </div>`
  );
};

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
  const loginAction = state.authUser
    ? `<button type="button" class="popover-item" onclick="document.getElementById('userPopover').classList.add('hidden');openChangeCredentialsModal();">
        <span><strong>${esc(t("btn_change_creds"))}</strong><br><small style="color:var(--text-muted)">@${esc(state.authUser.username)}</small></span>
        <span class="badge badge-green">⚙</span>
      </button>
      <button type="button" class="popover-item" style="color:var(--danger);" onclick="document.getElementById('userPopover').classList.add('hidden');logoutAccount();">
        <span><strong>${esc(t("btn_logout"))}</strong> (${esc(state.authUser.username)})</span>
        <span class="badge badge-red">×</span>
      </button>`
    : `<button type="button" class="popover-item" onclick="document.getElementById('userPopover').classList.add('hidden');openLoginModal();">
        <span><strong>${esc(t("btn_login"))}</strong><br><small style="color:var(--text-muted)">admin / yacine / sarah...</small></span>
        <span class="badge badge-blue">→</span>
      </button>`;

  document.getElementById("userPopover").innerHTML = `
    ${loginAction}
    <div style="border-top:1px solid var(--border);margin:4px 0;"></div>
    <div style="padding:6px 10px;font-size:11.5px;font-weight:700;color:var(--text-muted);">${esc(t("switch_role_head"))}</div>
    ${ROLES.map(
      (r) => `<button type="button" class="popover-item" onclick="state.authToken='';localStorage.removeItem('madrassati_token');state.authUser=null;state.role='${r.id}';applyRoleUI();document.getElementById('userPopover').classList.add('hidden');if('${r.id}'==='teacher'){switchView('teacher-portal');}">
        <span><strong>${esc(state.lang === "ar" ? r.nameAr : state.lang === "en" ? r.nameEn : r.nameFr)}</strong><br><small style="color:var(--text-muted)">${esc(t(r.roleKey))}</small></span>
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

document.querySelectorAll("#langSwitcher .lang-seg-btn").forEach((btn) => {
  btn.addEventListener("click", () => switchLanguage(btn.dataset.lang));
});

const createUserBtnEl = document.getElementById("openCreateUserBtn");
if (createUserBtnEl) {
  createUserBtnEl.addEventListener("click", openCreateUserModal);
}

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
      <div class="form-field"><label>${esc(t("col_program"))}</label><select name="program_id" class="input">${state.programs.map((p) => `<option value="${p.id}" data-spc="${p.sessions_per_cycle}">${esc(state.lang === "ar" && p.name_ar ? p.name_ar : p.name_fr)}</option>`).join("")}</select></div>
      <div class="form-field"><label>${esc(t("col_teacher"))}</label><select name="teacher_id" class="input">${state.teachers.map((tr) => `<option value="${tr.id}">${esc(tr.full_name)}</option>`).join("")}</select></div>
      <div class="form-field"><label>${esc(t("col_room"))}</label><select name="room_id" class="input">${state.rooms.map((r) => `<option value="${r.id}">${esc(r.name)}</option>`).join("")}</select></div>
      <div class="form-field"><label>${esc(t("lbl_days"))}</label><input name="schedule_days" class="input" value="Sam / Mar" required /></div>
      <div class="form-field"><label>${esc(t("lbl_sessions_per_week"))}</label><input name="sessions_per_week" type="number" class="input" value="2" min="1" max="21" id="groupSessionsPerWeekInp" required /></div>
      <div class="form-field"><label>${esc(t("lbl_duration_type"))}</label>
        <select name="duration_type" class="input" id="groupDurationTypeSel">
          <option value="sessions">${esc(t("dur_sessions"))}</option>
          <option value="months">${esc(t("dur_months"))}</option>
          <option value="level">${esc(t("dur_level"))}</option>
        </select>
      </div>
      <div class="form-field"><label>${esc(t("lbl_cycle_count"))}</label><input name="cycle_count" type="number" class="input" value="4" min="1" id="groupCycleCountInp" required /></div>
      <div class="form-field"><label>${esc(t("lbl_sessions_per_cycle"))}</label><input name="sessions_per_cycle" type="number" class="input" value="4" min="1" id="groupSessionsPerCycleInp" required /></div>
      <div class="form-field"><label>${esc(t("lbl_price_override"))}</label><input name="price_override_dzd" type="number" class="input" min="0" placeholder="Auto" /></div>
      <div class="form-field"><label>${esc(t("lbl_start_time"))}</label><input name="start_time" type="time" class="input" value="17:30" required /></div>
      <div class="form-field"><label>${esc(t("lbl_end_time"))}</label><input name="end_time" type="time" class="input" value="19:30" required /></div>
      <div class="form-field"><label>${esc(t("lbl_max_cap"))}</label><input name="max_students" type="number" class="input" value="18" min="1" /></div>
      <div class="form-actions full-span"><button type="submit" class="btn btn-primary">${esc(t("btn_create_group"))}</button></div>
    </form>`
  );
  const gf = document.getElementById("newGroupForm");
  let manualSpw = false;
  function recalcSessions() {
    const dt = gf.elements["duration_type"].value;
    const cnt = Math.max(1, Number(gf.elements["cycle_count"].value || 1));
    const spw = Math.max(1, Number(gf.elements["sessions_per_week"].value || 1));
    const selOpt = gf.elements["program_id"].selectedOptions[0];
    const progSpc = selOpt ? Math.max(1, Number(selOpt.dataset.spc || 12)) : 12;
    if (dt === "sessions") gf.elements["sessions_per_cycle"].value = cnt;
    else if (dt === "months") gf.elements["sessions_per_cycle"].value = cnt * 4 * spw;
    else if (dt === "level") gf.elements["sessions_per_cycle"].value = cnt * progSpc;
  }
  gf.elements["schedule_days"].addEventListener("input", () => {
    if (manualSpw) return;
    const parts = gf.elements["schedule_days"].value.replaceAll("-", "/").replaceAll(",", "/").split("/").map((p) => p.trim()).filter(Boolean);
    if (parts.length > 0) {
      gf.elements["sessions_per_week"].value = Math.min(7, parts.length);
      recalcSessions();
    }
  });
  gf.elements["sessions_per_week"].addEventListener("input", () => {
    manualSpw = true;
    recalcSessions();
  });
  gf.elements["duration_type"].addEventListener("change", () => {
    const dt = gf.elements["duration_type"].value;
    const spw = Math.max(1, Number(gf.elements["sessions_per_week"].value || 1));
    gf.elements["cycle_count"].value = dt === "sessions" ? spw * 4 : 1;
    recalcSessions();
  });
  gf.elements["cycle_count"].addEventListener("input", recalcSessions);
  gf.elements["program_id"].addEventListener("change", recalcSessions);

  gf.onsubmit = async (e) => {
    e.preventDefault();
    const fd = Object.fromEntries(new FormData(e.target));
    fd.program_id = Number(fd.program_id);
    fd.teacher_id = Number(fd.teacher_id);
    fd.room_id = Number(fd.room_id);
    fd.max_students = Number(fd.max_students);
    fd.sessions_per_week = Math.max(1, Number(fd.sessions_per_week || 1));
    fd.cycle_count = Number(fd.cycle_count);
    fd.sessions_per_cycle = Number(fd.sessions_per_cycle);
    fd.price_override_dzd = fd.price_override_dzd ? Number(fd.price_override_dzd) : null;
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
    applyLogoUI();
    applyLanguage();
    showToast(t("toast_settings_saved"));
  } catch (err) {
    showToast(err.message, true);
  }
});

window.uploadSchoolLogoFile = async function (input) {
  const file = input && input.files && input.files[0];
  if (!file) return;
  const formData = new FormData();
  formData.append("file", file);
  try {
    state.settings = await api("/api/settings/logo", { method: "POST", body: formData });
    applyLogoUI();
    showToast(t("toast_logo_saved"));
  } catch (err) {
    showToast(err.message, true);
  } finally {
    input.value = "";
  }
};

window.selectLogoPreset = async function (presetUrl) {
  const formData = new FormData();
  formData.append("preset_url", presetUrl);
  try {
    state.settings = await api("/api/settings/logo", { method: "POST", body: formData });
    applyLogoUI();
    showToast(t("toast_logo_saved"));
  } catch (err) {
    showToast(err.message, true);
  }
};

window.resetSchoolLogo = async function () {
  try {
    state.settings = await api("/api/settings/logo", { method: "DELETE" });
    applyLogoUI();
    showToast(t("toast_logo_reset"));
  } catch (err) {
    showToast(err.message, true);
  }
};

(async function init() {
  await loadBootstrap();
  applyLanguage();
  if (state.role === "teacher") {
    switchView("teacher-portal");
  } else {
    await loadDashboard();
  }
})();
