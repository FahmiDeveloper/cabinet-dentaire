# Cabinet Dentaire — Site public + espace d'administration

Projet complet livré à partir du cahier des charges « Cabinet Dentaire » :

- **Frontend Angular** (responsive, français) : accueil, soins & spécialités, cabinet & équipe, formulaire de rendez-vous, FAQ, contact avec carte Google Maps, bouton WhatsApp flottant, SEO de base (titres, descriptions, Open Graph, schéma `Dentist`).
- **Backend Spring Boot 3** (Java 21, API REST sécurisée JWT) : contenu public, demandes de rendez-vous, administration complète, téléversement de photos.
- **Base de données PostgreSQL** avec migrations Flyway automatiques (+ `database/schema.sql` pour lecture manuelle).

Le nom du cabinet, la ville, les coordonnées, les textes et les photos initiales sont des **valeurs d'exemple modifiables sans code** depuis l'administration → « Informations du cabinet ».

## Ouvrir dans Visual Studio Code

```powershell
code "C:\Users\abcde\Documents\Default Project\cabinet-dentaire"
```

Les tâches VS Code (Terminal → Run Task) sont préconfigurées : `db: start (docker)`, `backend: run`, `frontend: install`, `frontend: start`, `frontend: build`, `backend: test`.

## Prérequis

| Outil | Version |
|---|---|
| JDK | 21 |
| Node.js + npm | 20+ |
| PostgreSQL | 14+ **ou** Docker (recommandé pour démarrer vite) |

Aucun Maven à installer : le backend utilise le wrapper (`backend\mvnw.cmd`).

## 1) Démarrer PostgreSQL

**Option A — Docker (recommandé) :**

```powershell
docker compose up -d
```

Cela démarre PostgreSQL sur le port `5432` avec :
- base : `cabinet_dentaire`
- utilisateur : `cabinet`
- mot de passe : `cabinet`

**Option B — PostgreSQL local installé :**

```sql
CREATE USER cabinet WITH PASSWORD 'cabinet';
CREATE DATABASE cabinet_dentaire OWNER cabinet;
```

## 2) Démarrer le backend (port 8080)

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

Au premier démarrage, Flyway crée les tables et le contenu initial (8 soins, FAQ, équipe, paramètres du cabinet, 4 photos de galerie), puis le compte **docteur** est créé automatiquement.

Documentation API (Swagger) : http://localhost:8080/swagger-ui.html

## 3) Démarrer le frontend (port 4200)

```powershell
cd frontend
npm install        # une seule fois
npm start
```

- Site public : http://localhost:4200/ (bouton **🔒 Connexion** en haut à droite)
- Administration (docteur & secrétariat) : http://localhost:4200/admin/login (raccourci : `/login`)

## Comptes d'administration

| Rôle | Email | Mot de passe |
|---|---|---|
| Docteur (initial, à changer) | `docteur@cabinet.dentaire.tn` | `docteur123` |
| Secrétariat (créé par le docteur dans « Comptes ») | ex. `secretariat@cabinet.dentaire.tn` | choisi par le docteur |

Après connexion : le docteur arrive sur le **tableau de bord** (`/admin`), le secrétariat directement sur **ses demandes de rendez-vous** (`/admin/rendez-vous`).

- **Maximum 2 comptes** (docteur + secrétariat), conformément au cahier des charges.
- Le docteur crée le compte secrétariat dans **Administration → Comptes**. Il peut y changer les mots de passe, (dés)activer ou supprimer un compte (sans jamais supprimer le dernier).
- Le **secrétariat** ne voit que le tableau de bord (via les demandes) et la **gestion des demandes de rendez-vous** : il ne peut pas modifier les soins, la galerie, les paramètres du cabinet ni les comptes (blocage côté interface **et** côté serveur, `403`).
- Après la première connexion du docteur, changez son mot de passe avant la mise en production.

## Correspondance avec le cahier des charges

**Site public**
- Accueil : nom/logo, présentation, soins phares, bouton « Prendre rendez-vous », accès urgence (appel), bandeau d'annonce si activé en admin.
- Nos soins : liste + fiche détaillée par soin (présentation, indications, déroulement), coordonnées/SEO par soin (« Dentiste à [Ville] »).
- Le cabinet & l'équipe : parcours du praticien, équipe, hygiène/stérilisation, galerie filtrée (cabinet / équipe / équipements).
- Rendez-vous : formulaire < 1 minute (nom, téléphone, motif via la liste des soins ou texte libre, créneau matin/après-midi, date souhaitée, message) → arrive dans l'administration avec statut « Nouveau ».
- FAQ en accordéon + conseils d'hygiène bucco-dentaire.
- Contact : téléphone cliquable (`tel:`), horaires, adresse, carte Google Maps intégrée et bouton itinéraire.
- Bouton WhatsApp flottant sur toutes les pages, message pré-rempli vers le numéro configuré en admin.
- Référencement de base : titre/description/Open Graph par page + données structurées `Dentist`.

**Administration** (`/admin/login`, JWT, utilisable sur téléphone)
- Tableau de bord : nouvelles demandes, confirmées/reportées/traitées/total, soins les plus consultés (compteur de vues réel), dernières demandes.
- Demandes de rendez-vous : liste filtrable par statut, téléphone cliquable, bouton WhatsApp vers le patient, statut `Nouveau / Confirmé / Reporté / Traité`, **note interne** (ex. « RDV fixé mardi à 10h »), suppression.
- Soins : création/modification/masquage/suppression, photo téléversée, ordre, « à la une ».
- Équipe & galerie : membres (photo, bio, ordre, visibilité), photos par catégorie.
- FAQ : questions/réponses modifiables.
- Informations du cabinet : nom, ville, slogan, téléphone, WhatsApp, email, adresse, horaires, carte Maps, logo, Facebook/Instagram, texte « À propos », **bandeau d'annonce** (congés/garde).

## Base de données

`backend/src/main/resources/db/migration/` (appliquées automatiquement) :

| Migration | Contenu |
|---|---|
| `V1__init.sql` | Tables : `app_user`, `cabinet_settings`, `soin`, `demande_rdv`, `membre_equipe`, `photo_galerie`, `faq` |
| `V2__seed.sql` | Paramètres d'exemple, 8 soins, équipe, FAQ |
| `V3__galerie_defaut.sql` | Photos par défaut (Unsplash) — remplaçables en admin |

Les images téléversées en administration sont stockées dans `backend/uploads/` et servies sur `/uploads/**`.

## Variables d'environnement (backend)

| Variable | Défaut | Usage |
|---|---|---|
| `DB_URL` | `jdbc:postgresql://localhost:5432/cabinet_dentaire` | URL PostgreSQL |
| `DB_USERNAME` / `DB_PASSWORD` | `cabinet` / `cabinet` | Identifiants BDD |
| `JWT_SECRET` | valeur de développement | **À changer en production** (longue chaîne aléatoire) |
| `JWT_EXPIRATION_HOURS` | `12` | Durée de session admin |
| `CORS_ALLOWED_ORIGINS` | `http://localhost:4200` | Origines autorisées (domaine public en production) |
| `UPLOAD_DIR` | `uploads` | Dossier des photos téléversées |
| `DOCTOR_EMAIL` / `DOCTOR_PASSWORD` / `DOCTOR_NAME` | `docteur@…` / `docteur123` / `Dr Praticien` | Compte docteur créé au premier démarrage |

Frontend production : `frontend/src/environments/environment.production.ts` → `apiUrl` (URL publique du backend). Puis `npm run build` et héberger `frontend/dist/frontend/browser`.

## Structure du projet

```
cabinet-dentaire/
├─ docker-compose.yml          PostgreSQL 16
├─ database/schema.sql         Schéma + données initiales (lecture)
├─ backend/                    Spring Boot 3.5 / Java 21
│  ├─ src/main/java/tn/cabinetdentaire/backend/
│  │  ├─ model/ repository/ dto/ security/ (JWT) controller/ config/
│  └─ src/main/resources/db/migration/   Flyway V1→V3
└─ frontend/                   Angular 22 (standalone)
   └─ src/app/
      ├─ public/    Accueil, soins, détail soin, cabinet, RDV, FAQ, contact
      ├─ admin/     Login, dashboard, RDV, soins, équipe/galerie, FAQ, cabinet, comptes
      ├─ core/      Services API/auth/admin, guards, intercepteurs, SEO
      └─ shared/    Header, footer, bouton WhatsApp, carte soin
```

## À personnaliser pour le vrai cabinet

1. Administration → **Informations du cabinet** : nom, ville, téléphone, WhatsApp, adresse, horaires, à propos, logo, réseaux.
2. Administration → **Soins** : textes/photos réels, visibilité, ordre.
3. Administration → **Équipe & galerie** : photos du cabinet et de l'équipe (remplace les photos d'exemple Unsplash).
4. Administration → **Comptes** : mot de passe du docteur + création du compte secrétariat.
5. Production : `JWT_SECRET` fort, `CORS_ALLOWED_ORIGINS` = domaine public, `apiUrl` de production, HTTPS et sauvegarde automatique PostgreSQL (cf. section 5 du cahier des charges).

## Vérification effectuée

- Backend compilé (`mvnw package`) et **testé en conditions réelles** sur PostgreSQL : migrations Flyway, contenu public, création d'un rendez-vous via l'API, connexion docteur, tableau de bord, changement de statut + note interne, limite de 2 comptes, blocage du secrétariat sur les paramètres (`403`), téléversement d'image, CORS, `401` sans jeton.
- Frontend compilé en production (`npm run build`) et servi en développement (`npm start`, port 4200) : HTTP 200.
