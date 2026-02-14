# Structure du Projet

```
mately-task-manager/
│
├── 📂 backend/                          # API Node.js + MongoDB
│   ├── 📂 src/
│   │   ├── 📂 models/
│   │   │   └── Task.js                  # Modèle MongoDB Task
│   │   ├── 📂 controllers/
│   │   │   └── taskController.js        # Logique métier
│   │   ├── 📂 routes/
│   │   │   └── taskRoutes.js            # Routes API REST
│   │   └── server.js                    # Point d'entrée backend
│   ├── .env                             # Variables d'environnement
│   ├── .env.example                     # Template variables
│   ├── package.json                     # Dépendances backend
│   └── README.md                        # Documentation backend
│
├── 📂 frontend/                         # Application React Native
│   ├── 📂 src/
│   │   ├── 📂 components/
│   │   │   └── TaskItem.js              # Composant tâche
│   │   ├── 📂 services/
│   │   │   └── api.js                   # Service API HTTP
│   │   └── 📂 utils/
│   │       └── formatters.js            # Utilitaires formatage
│   ├── App.js                           # Composant principal
│   ├── app.json                         # Configuration Expo
│   ├── babel.config.js                  # Configuration Babel
│   ├── package.json                     # Dépendances frontend
│   ├── .gitignore                       # Fichiers ignorés
│   └── README.md                        # Documentation frontend
│
├── 📂 .github/
│   └── PULL_REQUEST_TEMPLATE.md         # Template PR GitHub
│
├── 📄 README.md                         # Documentation principale
├── 📄 CONCEPTION.md                     # Note de conception
├── 📄 QUICKSTART.md                     # Guide démarrage rapide
├── 📄 CHANGELOG.md                      # Historique des versions
├── 📄 LICENSE                           # Licence MIT
├── 📄 .gitignore                        # Fichiers ignorés Git
└── 🔧 start.sh                          # Script installation
```

## Description des dossiers

### Backend (`/backend`)

- **models/** : Schémas MongoDB avec Mongoose
- **controllers/** : Logique métier et gestion des requêtes
- **routes/** : Définition des endpoints API
- **server.js** : Configuration Express, connexion MongoDB, démarrage serveur

### Frontend (`/frontend`)

- **components/** : Composants React réutilisables
- **services/** : Services pour communication backend (API calls)
- **utils/** : Fonctions utilitaires (formatage, helpers)
- **App.js** : Composant racine avec logique principale

### Documentation (`/`)

- **README.md** : Guide complet du projet
- **CONCEPTION.md** : Explications architecturales et choix techniques
- **QUICKSTART.md** : Démarrage rapide en 5 minutes
- **CHANGELOG.md** : Historique détaillé des modifications

## Fichiers de configuration

| Fichier | Description |
|---------|-------------|
| `package.json` | Dépendances et scripts npm |
| `.env` | Variables d'environnement (non versionné) |
| `.env.example` | Template pour .env |
| `app.json` | Configuration Expo (nom, version, etc.) |
| `babel.config.js` | Configuration Babel pour React Native |
| `.gitignore` | Fichiers à ignorer par Git |

## Points d'entrée

- **Backend** : `backend/src/server.js`
- **Frontend** : `frontend/App.js`

## Architecture

```
┌─────────────────┐
│  React Native   │  ← Interface utilisateur
│   (Frontend)    │
└────────┬────────┘
         │ HTTP REST
         │ Polling 5s
         ▼
┌─────────────────┐
│   Express.js    │  ← API REST
│   (Backend)     │
└────────┬────────┘
         │ Mongoose
         ▼
┌─────────────────┐
│    MongoDB      │  ← Base de données
│   (Database)    │
└─────────────────┘
```

## Flux de données

1. **User** interagit avec **React Native**
2. **React Native** fait des requêtes HTTP vers **Express**
3. **Express** interroge **MongoDB** via Mongoose
4. **MongoDB** retourne les données
5. **Express** renvoie JSON
6. **React Native** met à jour l'interface

## Conventions de nommage

- **Fichiers** : camelCase (taskController.js)
- **Composants React** : PascalCase (TaskItem.js)
- **Fonctions** : camelCase (getTasks, fetchNewTasks)
- **Constants** : UPPER_SNAKE_CASE (API_BASE_URL)
- **Commits** : Conventional Commits (feat:, fix:, docs:)
