# Cabinet Dentaire — Site public + administration

Projet complet (cahier des charges « Cabinet Dentaire ») : **Angular** (frontend) + **Spring Boot 3 / Java 21** (backend) + **PostgreSQL**.

- Site public : accueil, soins & spécialités, cabinet & équipe, prise de rendez-vous en ligne, FAQ/conseils, contact + Google Maps, bouton WhatsApp flottant, référencement de base (SEO/OG/schema Dentist).
- Administration sécurisée (JWT, 2 comptes : docteur + secrétariat) : demandes de rendez-vous (statut/note), soins, galerie & équipe, FAQ, informations du cabinet, tableau de bord.

## Ouvrir dans Visual Studio Code

```powershell
code "C:\Users\abcde\Documents\GitHub\cabinet-dentaire"
```

## Prérequis
- JDK 21
- Node.js 20+ et npm
- PostgreSQL 14+ **ou** Docker

## 1. Base de données (PostgreSQL)
Option Docker (recommandé) :
```powershell
docker compose up -d
```
Crée la base `cabinet_dentaire` (user/mot de passe `cabinet`) sur `localhost:5432`.

Option PostgreSQL local :
```sql
CREATE USER cabinet WITH PASSWORD 'cabinet';
CREATE DATABASE cabinet_dentaire OWNER cabinet;
```

## 2. Backend (port 8080)
```powershell
cd backend
.\mvnw.cmd spring-boot:run
```
Flyway crée les tables + données initiales au premier démarrage. Swagger : http://localhost:8080/swagger-ui.html

## 3. Frontend (port 4200)
```powershell
cd frontend
npm install
npm start
```
- Site public : http://localhost:4200/
- Administration : http://localhost:4200/admin/login

## Comptes par défaut (à changer)
- Docteur : `docteur@cabinet-dentaire.tn` / `docteur123`
- Secrétariat : créé par le docteur dans **Administration > Comptes** (max 2 comptes).

> Le secrétariat gère uniquement les demandes de rendez-vous (droits limités côté interface ET serveur).

## Configuration
- `backend/src/main/resources/application.yml` (DB, CORS, JWT_SECRET, compte docteur initial).
- `frontend/src/environments/environment.ts` (URL de l'API).

## Structure
- `frontend/` Angular (site public + admin)
- `backend/` Spring Boot (API REST, sécurité JWT, Flyway)
- `database/schema.sql` schéma SQL (référence ; Flyway l'applique automatiquement)