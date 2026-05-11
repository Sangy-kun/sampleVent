# EventSync

Plateforme complète de gestion d'événements et d'engagement des participants en temps réel.
Ce projet a été développé avec **Next.js**, **Prisma** (PostgreSQL), **Tailwind CSS** et **NextAuth**.

## Prérequis

Avant de lancer le projet, assurez-vous d'avoir installé sur votre machine :
- [Node.js](https://nodejs.org/) (version 18+ recommandée)
- [PostgreSQL](https://www.postgresql.org/) (une base de données locale ou distante fonctionnelle)
- Git

## Installation et lancement (Pour les évaluateurs ou développeurs)

Suivez ces étapes dans l'ordre pour faire fonctionner le projet localement après un `git clone`.

### 1. Cloner le projet et installer les dépendances

Ouvrez votre terminal et exécutez :

```bash
git clone <url_de_votre_depot>
cd K3_WEB3
npm install
```

### 2. Configurer les variables d'environnement

Le projet nécessite une connexion à une base de données PostgreSQL pour fonctionner.
- Copiez le fichier d'exemple pour créer votre propre fichier `.env` :

```bash
cp .env.example .env
```

- Ouvrez le fichier **`.env`** fraîchement créé à la racine du projet et modifiez la ligne `DATABASE_URL` avec **vos propres identifiants PostgreSQL**.
  *(Exemple : `postgresql://postgres:mon_mot_de_passe@localhost:5432/eventsync`)*

### 3. Initialiser la base de données (Migration & Seed)

Une fois le `.env` configuré, il faut créer les tables dans votre base de données et la remplir avec des données de test.
Exécutez ces deux commandes l'une après l'autre :

```bash
# Crée les tables dans PostgreSQL selon le schéma Prisma
npx prisma migrate dev --name init

# Remplit la base avec le compte admin, des salles, des événements et des intervenants
npx tsx prisma/seed.ts
```

*Note : Le compte administrateur créé par défaut par le script de seed est `sangy@event-sync.mg` (Mot de passe : `admin123`).*

### 4. Lancer l'application

Démarrez le serveur de développement :

```bash
npm run dev
```

Ouvrez ensuite votre navigateur :
- **Espace Public** : [http://localhost:3000](http://localhost:3000)
- **Espace Administrateur** : [http://localhost:3000/admin](http://localhost:3000/admin) (connectez-vous avec les identifiants générés à l'étape 3).

---

## Fonctionnalités Principales

**Pour les Organisteurs (Espace Admin) :**
- Authentification sécurisée.
- Dashboard avec statistiques en direct.
- CRUD complet pour gérer les Salles, les Intervenants, les Événements et leurs Sessions.

**Pour le Public :**
- Consultation des événements et des plannings (grille horaire Multi-Track par salles).
- Indicateurs "En cours" (Live) sur les sessions actuellement diffusées.
- Système de mise en Favoris.
- Interaction en direct : poser des questions (anonyme ou avec pseudo) et upvoter (liker) les questions des autres pendant une session active.
