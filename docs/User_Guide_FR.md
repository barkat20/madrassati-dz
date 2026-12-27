# Madrassati DZ — Manuel d'Utilisation Complet (Français)

**معهد الأمل للغات والدعم المدرسي** est une plateforme complète de gestion financière et pédagogique conçue pour les écoles de langues, centres de soutien scolaire (*BEM / BAC*) et centres de formation en Algérie.

- **Application en ligne (Cloud Run)** : https://madrassati-dz-ve6joahm7a-nw.a.run.app
- **Dépôt GitHub** : https://github.com/barkat20/madrassati-dz

---

## 1. Démarrage & Connexion aux Comptes

### A. Comptes par défaut (Démonstration / Initialisation)
Cliquez sur le menu utilisateur en haut à droite (`Direction` -> **Se connecter**) pour accéder à votre espace :

| Rôle | Nom d'utilisateur | Mot de passe | Périmètre d'accès |
| :--- | :--- | :--- | :--- |
| **Direction / Admin** | `admin` | `admin123` | Accès total : finances, élèves, enseignants, rapports et paramètres |
| **Accueil / Réception** | `reception` | `rec123` | Inscriptions élèves, pointage QR, encaissements et reçus |
| **Enseignant (Exemple 1)** | `yacine` | `prof123` | Limité strictement aux classes et élèves de Yacine |
| **Enseignant (Exemple 2)** | `sarah` | `prof123` | Limité strictement aux classes et élèves de Sarah |

> [!TIP]
> Le sélecteur **FR | EN | عربي** en haut de l'écran permet de basculer instantanément entre le Français (LTR), l'Anglais (LTR) et l'Arabe (RTL complet avec police `IBM Plex Sans Arabic`).

### B. Installation & Mise à jour sur votre PC Windows
1. Clonez ou mettez à jour le projet depuis GitHub :
   ```bat
   git clone https://github.com/barkat20/madrassati-dz.git
   cd madrassati-dz
   ```
   *(Pour récupérer les dernières nouveautés : exécutez `git pull origin main` dans `D:\madrassati-dz`.)*
2. Activez l'environnement Python, installez les dépendances et lancez le serveur :
   ```bat
   py -m venv .venv
   .venv\Scripts\activate
   pip install -r requirements.txt
   python run.py
   ```
3. Ouvrez **http://127.0.0.1:8080** (faites `Ctrl+F5` après chaque mise à jour).

---

## 2. Tableau de Bord Exécutif

![Tableau de Bord Exécutif Madrassati DZ](screenshots/01_dashboard_fr.png)

Le **Tableau de bord** offre une vision en temps réel de la santé financière et pédagogique de l'établissement :
- **Indicateurs Clés (KPI)** : Solde Actuel de Caisse (DA), Total des Revenus (Jour & Mois), Dépenses Totales, Créances & Impayés élèves, Dû Enseignants, Nombre d'élèves & Taux de présence.
- **Trésorerie & Flux Financier (7 jours)** : Histogramme comparatif des recettes (vert) et dépenses (rouge).
- **Répartition par Mode de Paiement** : Part des paiements en **Espèces**, **BaridiMob**, **CIB / Edahabia** et **Virement CCP**.
- **Transactions Financières Récentes** : Journal unifié avec boutons directs **Reçu / Papier**, **WhatsApp** et **Décharge / Signer**.
- **Recherche Globale** : Tapez `/` n'importe où pour rechercher instantanément un élève, un enseignant ou un groupe.

---

## 3. Élèves, Tuteurs (Mineurs), Dossier Numérique & Diplômes

Accédez à **Élèves & Inscriptions** depuis le menu latéral (ou cliquez sur **+ Nouvel Élève**) :

1. **Inscription & Contrôle Obligatoire des Mineurs (-18 ans)** :
   - Saisissez le nom (FR & AR), le parcours (`Langues`, `Soutien Scolaire` ou `Les deux`), le niveau académique (`CEFR`, `3AS BAC`, `4AM BEM`...), le niveau de test et la Wilaya (les 58 wilayas d'Algérie sont intégrées).
   - **Règle -18 ans** : Si la date de naissance indique moins de 18 ans (ou si la case **Mineur** est cochée), le système exige le **Nom du parent/tuteur, le Lien de parenté (`Père`, `Mère`, `Tuteur`) et un Numéro de téléphone algérien valide** (utilisé ensuite automatiquement pour les alertes WhatsApp).
2. **Profil Élève (5 Onglets)** : Cliquez sur le nom d'un élève ou **Profil** :
   - **Aperçu** : Coordonnées du parent/tuteur, téléphone élève, wilaya, notes.
   - **Inscriptions & Résultats** : Inscrivez l'élève à un groupe (avec remise éventuelle), suivez les séances restantes et le solde à payer. En fin de cycle, évaluez l'élève (**En cours**, **Admis / Diplômé** ou **Ajourné / Échec** + note finale). Dès qu'il est marqué **Admis**, le bouton **Certificat de Réussite** s'active pour impression !
   - **Paiements** : Historique des règlements avec boutons **Reçu / Papier** et **WhatsApp**.
   - **Présences** : Historique complet avec bouton **WhatsApp Parent** sur chaque ligne d'absence.
   - **Documents (Upload dynamique)** : Importez, téléchargez ou supprimez les pièces du dossier (`Carte d'identité / CNI`, `Extrait de naissance`, `Photo`, `Autorisation parentale`, `Diplôme`, `Autre`) jusqu'à 10 Mo (`PDF`, `JPG`, `PNG`, `WEBP`, `DOC/DOCX`).
3. **Documents Officiels Imprimables** :
   - **Badge QR** : Carte d'identification avec logo de l'institut, matricule (`DZ-2026-XXXX`) et QR code scannable.
   - **Attestation d'inscription** : Certificat de scolarité bilingue prêt à signer.

---

## 4. Paiements Élèves, Justificatif Officiel (FR) & Merci WhatsApp

![Reçu Officiel en Français avec double signature et bouton WhatsApp](screenshots/02_student_receipt_whatsapp.png)

Lorsqu'un élève effectue un versement (mensualité, frais d'inscription ou manuels) :

1. Cliquez sur **Encaisser** / **Payer** depuis le Tableau de bord, la fiche élève ou l'onglet Impayés.
2. Sélectionnez la **Nature** (`Scolarité`, `Frais d'inscription`, `Manuels`), le **Montant (DA)**, le **Mode de paiement** (`Espèces`, `BaridiMob`, `CIB / Edahabia`, `CCP`) et l'objet/période.
3. **Papier Officiel en Français à Remettre à l'Élève** :
   - Juste après validation, la fenêtre de reçu s'ouvre automatiquement avec deux formats :
     - **Justificatif Officiel (Français — A4)** : En-tête complet avec logo, RC, NIF, Agrément, montant encaissé **en chiffres et en toutes lettres**, reste à payer sur le cycle, et **deux cadres de signature** (*Signature de l'Élève / Parent* et *Reçu par & Cachet de la Direction*).
     - **Ticket Thermique 80mm** : Format caisse compact.
4. **Envoi WhatsApp de Remerciement au Parent (Auto ou Manuel)** :
   - Envoie un message de remerciement pré-rempli au numéro du parent (`213...`) précisant le montant payé, le N° de reçu, le groupe et le solde restant.
   - **Mode Automatique** : Cochez la case **« Ouvrir automatiquement le merci WhatsApp au parent »** (cochée d'office si réglé sur *Automatique*) pour ouvrir WhatsApp dès l'encaissement.
   - **Mode Manuel** : Cliquez à tout moment sur le bouton vert **WhatsApp Merci Parent** dans le reçu ou sur n'importe quel paiement dans **Finances -> Reçus** ou **Profil Élève**.

---

## 5. Groupes, Emploi du Temps & Salles

Dans **Groupes & Emploi du temps** :
1. **Durée de Cycle Flexible** : Lors de la création d'un groupe (**+ Nouveau Groupe**), choisissez :
   - **Séances** : Forfait par nombre exact de séances (ex: 8 ou 12 séances).
   - **Mois** : Calcule automatiquement les séances (`Mois × 4`).
   - **Niveau complet** : Cycle complet par niveau (`Niveaux × 12` séances).
2. **Détection des Conflits** : Empêche automatiquement de programmer deux cours simultanément dans la même **Salle** ou avec le même **Enseignant** (`Erreur 409`).
3. **Emploi du Temps Hebdomadaire** : Vue claire du Samedi au Vendredi avec horaires, salles, enseignants et jauges de remplissage.

---

## 6. Présences, Pointage QR & Avis d'Absence WhatsApp

![Interface Présences, Pointage QR et Mode Auto/Manuel WhatsApp](screenshots/05_attendance_en.png)

Dans **Présences & Pointage QR** :
1. **Pointage QR / Matricule** : Scannez la carte ou tapez le matricule (`DZ-2026-0001`). Le système décompte une séance, affiche le statut financier et propose un encaissement ou rappel WhatsApp immédiat si besoin.
2. **Appel Rapide par Groupe** : Sélectionnez un groupe pour marquer chaque élève **Présent**, **Retard** ou **Absent**.
3. **Alerte WhatsApp au Parent en cas d'Absence (Auto ou Manuel)** :
   - Utilisez la barre **WhatsApp Avis d'Absence (Parent)** (`Manuel` | `Auto à l'absence`) :
     - **Mode Auto** : Dès qu'un élève est marqué **Absent**, WhatsApp s'ouvre avec un message tout prêt informant le parent que son enfant ne s'est pas présenté aujourd'hui.
     - **Mode Manuel** : Cliquez sur **WhatsApp Parent** sur n'importe quelle ligne marquée **Absent** dans l'Appel rapide, les Derniers passages, l'Historique des présences, le Profil Élève ou les Rapports de Séance.

---

## 7. Enseignants : Comptes Auto, Contrats vs Salaires & Décharges Signées

### A. Ajout d'un Enseignant & Création Automatique du Compte
Dans **Enseignants** (ou **Finances & Caisse -> + Nouvel Enseignant**) :
1. Choisissez le **Régime Contrat & Salaire** :
   - **Contrat (`Partage %` / `Par séance` / `Par heure`)** : Renseignez la nature du contrat (`Partage %`, `Vacataire`, `CDD`), la date de début/fin et les clauses.
   - **Salaire Fixe Mensuel (`CDI / Salarié`)** : Fixe directement un salaire mensuel en DA avec référence (`SAL-2026-XXX`).
2. **Identifiants Générés Automatiquement** : Si vous laissez *Identifiant* et *Mot de passe* vides, le système crée automatiquement le compte enseignant (ex : `ahmed.mansouri` + mot de passe temporaire) et affiche immédiatement une fenêtre avec boutons **Copier**.

### B. Modification de Contrat & Papier de Paiement à Signer (*Décharge*)

![Décharge de Paiement Enseignant à signer avec double cadre de signature](screenshots/03_finance_teacher_decharge.png)

1. Depuis la fiche d'un enseignant (**Contrat & Salaire**), vous pouvez modifier son régime (**Contrat** ↔ **Salaire Fixe**), imprimer son **Contrat d'Enseignement / Fiche Salaire**, ou réinitialiser son mot de passe.
2. Lors d'un versement (**Régler / Payer**), sélectionnez la nature (**Contrat** ou **Salaire Fixe**), le montant et le mode de règlement.
3. Dès l'enregistrement, la **Décharge de Paiement Enseignant (`DECH-2026-XXXXX`)** s'ouvre automatiquement : elle comporte le logo de l'institut, le montant en chiffres et en toutes lettres, le reste dû et **deux cadres de signature** (*Signature de l'Enseignant — « Lu et approuvé — Reçu la somme »* et *Cachet & Signature de la Direction*). Elle reste réimprimable à tout moment depuis **Finances -> Historique des Paiements Enseignants** et **Profil Enseignant -> Paiements**.

---

## 8. Espace Enseignant & Rapports Envoyés à l'Administration

![Espace Enseignant en Arabe RTL avec liste des élèves et rapport à l'administration](screenshots/04_teacher_portal_ar_rtl.png)

Lorsqu'un enseignant se connecte avec son compte personnel :
1. **Cloisonnement Strict** : Il ne voit **que ses propres groupes** et **que les élèves inscrits dans ses classes**. Toutes les autres données (autres groupes, finances de l'école, autres élèves) sont masquées et bloquées par le serveur (`403`).
2. **Modification de son Identifiant / Mot de passe** : Depuis le bouton **⚙ Identifiant & Mot de passe** dans son espace (ou le menu profil en haut), l'enseignant peut changer son nom d'utilisateur et son mot de passe à tout moment.
3. **Appel de Classe & Envoi à l'Administration** :
   - Filtrez par classe ou cliquez sur **✓ Tout marquer Présent**.
   - Indiquez pour chaque membre **Présent**, **Retard** ou **Absent** (et évaluez éventuellement les résultats **Admis / Ajourné**).
   - Renseignez le contenu de séance, les devoirs et remarques puis cliquez sur **Enregistrer les présences & Envoyer à l'Administration**.
4. **Suivi par la Direction** : L'administration retrouve tous les rapports dans **Rapports de Séance**, peut les valider (**Marquer comme lu**) et cliquer sur **WhatsApp Absents (`N`)** pour avertir les parents des élèves absents.

---

## 9. Paramètres de l'Institut, Studio Logo & CRM

![Paramètres de l'Institut avec Studio Logo et réglages WhatsApp Auto/Manuel](screenshots/06_settings_branding_wa.png)

- **Paramètres Institut** :
  - **Studio Logo & Identité Visuelle** : Importez votre propre logo (`.png`, `.svg`, `.jpg`, `.webp` jusqu'à 2 Mo) ou sélectionnez l'un des 3 modèles intégrés. Ce logo apparaît dans le menu latéral, le favicon, les cartes QR, attestations, diplômes, justificatifs de paiement (FR), tickets 80mm, contrats et décharges enseignants.
  - **Informations Légales & Algérie** : Raison sociale FR/AR, 58 Wilayas, commune, RC, NIF, N° d'agrément, frais d'inscription par défaut et modes **WhatsApp Paiement / Absence (Manuel ou Automatique)**.
  - **Utilisateurs & Rôles** : Créez et consultez tous les comptes staff et enseignants.
- **Niveaux & Programmes / Prospects CRM** : Gérez les langues, cours de soutien, formations et prospects jusqu'à leur conversion en élèves en un clic.
