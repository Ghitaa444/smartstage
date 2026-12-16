# SmartStage

Application de consultation et de gestion des offres de stage.
**Réalisé par : Ghita El Finou** (M117, Architecture Web pour IA, EST Béni Mellal)

## Prérequis
Node.js 22 LTS, pnpm 10, XAMPP (Apache et MySQL).

## Installation
1. Dans phpMyAdmin, créer la base **vide** : `CREATE DATABASE smartstage CHARACTER SET utf8mb4;`
2. Backend :
   ```bash
   cd backend
   pnpm install
   cp .env.example .env        # puis adapter DATABASE_URL (XAMPP : mysql://root:@localhost:3306/smartstage)
   pnpm exec prisma db push    # crée la table stages
   pnpm exec prisma generate
   pnpm run start:dev          # http://localhost:3000/stages
   ```
3. Données initiales : dans phpMyAdmin, onglet **Insérer** (ou importer `database/donnees.sql`).
4. Frontend, dans un second terminal :
   ```bash
   cd frontend
   npm install
   npm run dev                 # http://localhost:5173
   ```

## API REST
| Méthode | Route | Rôle |
|---|---|---|
| GET | /stages | Liste |
| GET | /stages/:id | Détails |
| GET | /stages/ville/:ville | Filtre par ville |
| POST | /stages | Ajout |
| PATCH | /stages/:id | Modification |
| DELETE | /stages/:id | Suppression |

## Architecture
```mermaid
flowchart LR
  R[React] -->|HTTP| C[Controller NestJS] --> S[Service NestJS] --> P[Prisma] --> M[(MySQL)]
  M -.->|réponse JSON| R
```

## Captures d’écran
![Liste des offres](docs/liste.png)
![Détails d'une offre](docs/details.png)
![Formulaire](docs/formulaire.png)
