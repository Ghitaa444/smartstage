\# SmartStage



\*\*Étudiante :\*\* Ihssane Mabrouk  

\*\*Établissement :\*\* EST Béni Mellal  

\*\*Formation :\*\* Bachelor 2IADS  

\*\*Module :\*\* M117 - Architecture Web pour IA  

\*\*TP :\*\* TP n°2 - SmartStage : NestJS et Prisma



\## Description



SmartStage est une application web permettant de consulter des offres de stage. Elle utilise React pour le frontend, NestJS pour le backend, Prisma comme ORM et MySQL comme base de données.



\## Structure du projet



\- `smartstage-frontend/` : application React avec Vite.

\- `smartstage-api/` : API NestJS avec Prisma.

\- `smartstage.sql` : script de création de la base de données.



\## Prérequis



\- Node.js

\- pnpm

\- XAMPP avec MySQL

\- Git (facultatif)



\## Installation et lancement



\### 1. Base de données



1\. Démarrer MySQL depuis XAMPP.

2\. Ouvrir phpMyAdmin.

3\. Importer le fichier `smartstage.sql`.



\### 2. Backend



1\. Ouvrir un terminal dans `smartstage-api`.

2\. Installer les dépendances :



&#x20;  `pnpm install`



3\. Créer un fichier `.env` à partir de `.env.example`.

4\. Vérifier la configuration de `DATABASE\_URL`.

5\. Générer le client Prisma :



&#x20;  `pnpm exec prisma generate`



6\. Démarrer le serveur :



&#x20;  `pnpm run start:dev`



L'API est disponible sur `http://localhost:3000`.



\### 3. Frontend



1\. Ouvrir un autre terminal dans `smartstage-frontend`.

2\. Installer les dépendances :



&#x20;  `pnpm install`



3\. Démarrer React :



&#x20;  `pnpm run dev`



L'application est disponible sur `http://localhost:5173`.



\## Routes API



\- `GET /stages` : afficher toutes les offres.

\- `GET /stages/:id` : afficher une offre par identifiant.

\- `GET /stages/ville/:ville` : filtrer les offres par ville.



\## Technologies utilisées



React, Vite, NestJS, Prisma, MySQL et pnpm.



