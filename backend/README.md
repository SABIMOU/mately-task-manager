# Backend - Mately Task Manager

API REST pour le gestionnaire de tâches collaboratif.

## 🚀 Démarrage Rapide

```bash
# Installation
npm install

# Configuration
cp .env.example .env

# Démarrage en développement (avec auto-reload)
npm run dev

# Démarrage en production
npm start
```

## 📡 Endpoints API

### Health Check
```
GET /health
```
Vérifie que le serveur fonctionne.

**Réponse** :
```json
{
  "status": "OK",
  "message": "Backend Mately Task Manager fonctionne correctement",
  "timestamp": "2026-02-14T10:30:00.000Z"
}
```

### Récupérer les tâches
```
GET /api/tasks?after=<date>
```

**Paramètres** :
- `after` (optionnel) : Date ISO 8601. Récupère uniquement les tâches créées après cette date.

**Réponse** :
```json
{
  "success": true,
  "count": 5,
  "tasks": [
    {
      "_id": "65abc123...",
      "title": "Implémenter l'authentification",
      "status": "todo",
      "createdAt": "2026-02-14T10:30:00.000Z"
    }
  ]
}
```

**Exemples** :
```bash
# Toutes les tâches (max 20)
curl http://localhost:3000/api/tasks

# Tâches après une date
curl http://localhost:3000/api/tasks?after=2026-02-14T10:00:00.000Z
```

### Créer une tâche
```
POST /api/tasks
```

**Body** :
```json
{
  "title": "Ma nouvelle tâche",
  "status": "todo"
}
```

**Réponse** :
```json
{
  "success": true,
  "task": {
    "_id": "65abc123...",
    "title": "Ma nouvelle tâche",
    "status": "todo",
    "createdAt": "2026-02-14T10:30:00.000Z"
  }
}
```

### Simuler des ajouts
```
POST /api/simulate
```

Crée automatiquement 10 tâches espacées de 5 secondes.

**Réponse** :
```json
{
  "success": true,
  "message": "Simulation démarrée : 10 tâches seront créées toutes les 5 secondes"
}
```

## 🗄️ Base de Données

### Schéma Task

```javascript
{
  title: String,      // Titre de la tâche (requis)
  status: String,     // "todo" | "in_progress" | "done" (défaut: "todo")
  createdAt: Date     // Date de création (auto, indexé)
}
```

### Index

```javascript
createdAt: -1  // Index décroissant pour requêtes rapides
```

## 🔧 Configuration

### Variables d'environnement (.env)

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/mately-tasks
```

### MongoDB Local

```bash
# macOS (Homebrew)
brew services start mongodb-community

# Linux (systemd)
sudo systemctl start mongod

# Vérifier la connexion
mongo
```

### MongoDB Atlas (Cloud)

1. Créer un cluster sur [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Obtenir la connection string
3. Mettre à jour `MONGODB_URI` dans `.env`

```env
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/mately-tasks
```

## 📁 Structure

```
backend/
├── src/
│   ├── models/
│   │   └── Task.js           # Modèle MongoDB
│   ├── controllers/
│   │   └── taskController.js # Logique métier
│   ├── routes/
│   │   └── taskRoutes.js     # Routes API
│   └── server.js             # Point d'entrée
├── package.json
└── .env.example
```

## 🧪 Tests Manuels

### Avec cURL

```bash
# Health check
curl http://localhost:3000/health

# Récupérer toutes les tâches
curl http://localhost:3000/api/tasks

# Créer une tâche
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test task","status":"todo"}'

# Lancer la simulation
curl -X POST http://localhost:3000/api/simulate

# Vérifier les nouvelles tâches après une date
curl "http://localhost:3000/api/tasks?after=2026-02-14T10:00:00.000Z"
```

### Avec Postman

1. Importer la collection (à créer)
2. Tester chaque endpoint
3. Observer les réponses

## 🔍 Débogage

### Logs serveur

```bash
# Les logs s'affichent dans la console
npm run dev
```

**Logs typiques** :
```
✅ Connecté à MongoDB avec succès
🚀 Serveur démarré sur le port 3000
📡 API disponible sur http://localhost:3000/api
💚 Health check: http://localhost:3000/health
Tâche 1/10 créée: Implémenter l'authentification utilisateur
```

### Vérifier MongoDB

```bash
# Connexion à MongoDB
mongosh

# Utiliser la base de données
use mately-tasks

# Voir toutes les tâches
db.tasks.find().pretty()

# Compter les tâches
db.tasks.countDocuments()

# Supprimer toutes les tâches (reset)
db.tasks.deleteMany({})
```

## ⚡ Optimisations

1. **Index MongoDB** : Les requêtes avec `after` sont très rapides
2. **Limite de 20 tâches** : Évite la surcharge réseau
3. **Lean queries** : Retourne des objets JS simples (pas de Mongoose documents)
4. **Async/await** : Code asynchrone propre et lisible

## 🐛 Problèmes Courants

### Erreur : "Cannot connect to MongoDB"

**Solution** :
1. Vérifier que MongoDB est démarré
2. Vérifier l'URI dans `.env`
3. Vérifier les credentials si MongoDB Atlas

### Erreur : "Port 3000 already in use"

**Solution** :
1. Changer le port dans `.env`
2. Ou tuer le processus : `lsof -ti:3000 | xargs kill`

### Erreur : "Module not found"

**Solution** :
```bash
rm -rf node_modules package-lock.json
npm install
```

## 📦 Dépendances

- **express** : Framework web
- **mongoose** : ODM MongoDB
- **cors** : Gestion CORS pour React Native
- **dotenv** : Variables d'environnement
- **nodemon** : Auto-reload en développement

## 🚀 Déploiement

### Heroku

```bash
heroku create mately-task-backend
heroku addons:create mongolab
git push heroku master
```

### Vercel / Railway / Render

Suivre la documentation de la plateforme et configurer :
- Variables d'environnement
- MongoDB URI
- Build command : `npm install`
- Start command : `npm start`
