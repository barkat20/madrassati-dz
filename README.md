# Madrassati DZ — Gestion Écoles de Langues & Soutien Scolaire

Application web Python (**FastAPI + SQLAlchemy + SQLite/PostgreSQL**) conçue spécialement pour les **écoles privées de langues**, **centres de soutien scolaire (Primaire, CEM/BEM, Lycée/BAC)** et **centres de formation** en Algérie.

## Fonctionnalités clés (DZ)

- **Bilingue Français / العربية (RTL)** avec bascule instantanée dans l'interface.
- **Double filière** :
  - *Écoles de langues* : niveaux CEFR (A1–C2), tests de niveau depuis le CRM Prospects, sessions/modules.
  - *Cours de soutien* : niveaux scolaires algériens (Primaire, 4AM BEM, 3AS BAC...), suivi par séances.
- **Caisse & Paiements par Tranches (DZD)** : Espèces, BaridiMob, CIB/Edahabia, CCP, remises fratrie/double inscription, suivi des impayés et relances **WhatsApp** en 1 clic.
- **Pointage QR à l'accueil** : Génération de badges QR par élève (`/api/students/{id}/qr`), vérification immédiate des impayés et décompte des séances restantes.
- **Paie Enseignants flexible** : Calcul automatique selon le modèle algérien (% des recettes encaissées, tarif par séance, tarif horaire ou fixe mensuel).
- **Détection de conflits d'horaires** : Empêche le chevauchement d'une salle ou d'un enseignant sur les mêmes créneaux.
- **Reçus 80mm & Paramètres Algérie** : 58 Wilayas, RC, NIF, N° d'agrément, impression ticket thermique 80mm.

## Lancer en local

```bash
pip install -r requirements.txt
python3 run.py
```

Puis ouvrir `http://localhost:8080` (documentation API interactive sur `/docs`).
Pour PostgreSQL en production, définir la variable d'environnement `DATABASE_URL`.
