# 📋 Mately Task Manager - Gestionnaire de Tâches Collaboratif

Application mobile de gestion de tâches en temps quasi-réel développée pour le test technique Mately.

## 🎯 Objectif

Créer une application mobile permettant d'afficher une liste de tâches et de voir automatiquement les nouvelles tâches créées côté backend, simulant un environnement multi-utilisateurs.

## 🏗️ Architecture

### Backend (Node.js + Express + MongoDB)
- **Serveur REST API** avec Express
- **Base de données MongoDB** avec modèle Task optimisé
- **Endpoints principaux** :
  - `GET /api/tasks?after=<date>` - Récupère les tâches (max 20)
  - `POST /api/simulate` - Simule 10 tâches espacées de 5s
  - `POST /api/tasks` - Crée une tâche manuellement

### Frontend (React Native + Expo)
- **Interface mobile** développée avec React Native
- **Polling automatique** toutes les 5 secondes
- **Animations fluides** à l'arrivée des nouvelles tâches
- **Optimisations** : useCallback, useMemo, FlatList

## 🚀 Installation et Démarrage

### Prérequis
- Node.js (v16 ou supérieur)
- MongoDB (local ou Atlas)
- npm ou yarn
- Expo CLI (pour le frontend)

### Backend

```bash
# 1. Aller dans le dossier backend
cd backend

# 2. Installer les dépendances
npm install

# 3. Créer le fichier .env
cp .env.example .env
# Éditer .env si nécessaire (MongoDB URI, PORT)

# 4. Démarrer MongoDB (si local)
# Sur macOS/Linux : mongod
# Sur Windows : démarrer le service MongoDB

# 5. Démarrer le serveur
npm run dev
# ou en production : npm start
```

Le serveur sera disponible sur `http://localhost:3000`

### Frontend

```bash
# 1. Aller dans le dossier frontend
cd frontend

# 2. Installer les dépendances
npm install

# 3. Configurer l'URL de l'API
# Éditer frontend/src/services/api.js
# Remplacer localhost par l'IP de votre machine si vous testez sur un appareil physique

# 4. Démarrer l'application
npm start

# 5. Scanner le QR code avec Expo Go (iOS/Android)
# ou appuyer sur 'w' pour ouvrir dans le navigateur
```

## 📱 Utilisation

1. **Lancer le backend** sur votre machine
2. **Lancer l'application mobile** avec Expo
3. **Appuyer sur "Simuler des ajouts"** pour créer 10 tâches automatiquement
4. **Observer les tâches apparaître** progressivement toutes les 5 secondes
5. **Tirer vers le bas** pour rafraîchir manuellement

## 🎨 Fonctionnalités

### ✅ Fonctionnalités principales
- ✅ Affichage dynamique des tâches avec FlatList
- ✅ Mise à jour automatique toutes les 5 secondes
- ✅ Bouton de simulation créant 10 tâches espacées de 5s
- ✅ Les tâches s'ajoutent sans recharger toute la liste
- ✅ Bon usage de l'asynchrone (useEffect, useCallback, useRef)
- ✅ Pas de fetch redondant si pas de nouvelle tâche
- ✅ Architecture claire des composants et services API
- ✅ Index MongoDB sur `createdAt` pour optimisation

### 🌟 Fonctionnalités bonus
- ✅ Coloration visuelle selon le statut (todo=gris, in_progress=bleu, done=vert)
- ✅ Animation spring à l'arrivée d'une tâche
- ✅ Tri des tâches par date de création
- ✅ RefreshControl pour rafraîchissement manuel
- ✅ Indicateurs de chargement
- ✅ Gestion d'erreurs

## 🔧 Détails techniques

### Backend
- **Modèle MongoDB** avec validation et index
- **Contrôleur** séparé pour logique métier
- **Routes** bien organisées
- **Gestion d'erreurs** complète
- **Code réutilisable** et maintenable

### Frontend
- **Composants réutilisables** (TaskItem)
- **Services API séparés** de la logique UI
- **Hooks React** optimisés (useCallback, useRef, useEffect)
- **Animations natives** avec Animated API
- **FlatList optimisée** avec keyExtractor
- **Polling intelligent** évitant les requêtes inutiles

## 📂 Structure du projet

```
mately-task-manager/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   └── Task.js           # Modèle MongoDB
│   │   ├── controllers/
│   │   │   └── taskController.js # Logique métier
│   │   ├── routes/
│   │   │   └── taskRoutes.js     # Routes API
│   │   └── server.js             # Serveur Express
│   ├── package.json
│   └── .env.example
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── TaskItem.js       # Composant tâche
│   │   ├── services/
│   │   │   └── api.js            # Service API
│   │   └── utils/
│   │       └── formatters.js     # Utilitaires
│   ├── App.js                    # Composant principal
│   ├── package.json
│   └── app.json
│
├── CONCEPTION.md                 # Note de conception
└── README.md                     # Ce fichier
```

## 🧪 Tests

Pour tester l'application :

1. **Démarrer le backend** : `cd backend && npm run dev`
2. **Vérifier la santé** : http://localhost:3000/health
3. **Démarrer le frontend** : `cd frontend && npm start`
4. **Tester le polling** : observer les logs console
5. **Tester la simulation** : appuyer sur le bouton et observer

## 🔍 Points d'attention

### Optimisations implémentées
- Index MongoDB sur `createdAt` pour requêtes rapides
- Polling avec `after` pour éviter de récupérer toutes les tâches
- `useCallback` pour éviter re-renders inutiles
- `FlatList` au lieu de ScrollView pour grandes listes
- Animations natives (`useNativeDriver: true`)

### Gestion de l'état
- `useState` pour les données et états UI
- `useRef` pour l'intervalle de polling et animations
- `useCallback` pour fonctions stables
- Pas de librairie externe (Redux, MobX, etc.)

## 📝 Améliorations possibles

- [ ] WebSocket pour vraie synchronisation temps réel
- [ ] Pagination infinie avec scroll
- [ ] Filtres et recherche
- [ ] Mode hors ligne avec cache local
- [ ] Tests unitaires et d'intégration
- [ ] Authentification utilisateur

## 👨‍💻 Auteur

Candidat pour le poste chez Mately - Test technique 2026

## 📧 Contact

recrutement@mately.gg
