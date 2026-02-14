# Changelog

Toutes les modifications notables de ce projet sont documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/).

## [1.0.0] - 2026-02-14

### ✨ Ajouté

#### Backend
- Modèle MongoDB Task avec champs `title`, `status`, `createdAt`
- Index sur `createdAt` pour optimisation des requêtes
- Endpoint `GET /api/tasks?after=<date>` pour récupération paginée
- Endpoint `POST /api/simulate` pour simulation multi-utilisateurs
- Endpoint `POST /api/tasks` pour création manuelle de tâches
- Endpoint `GET /health` pour vérification du serveur
- Contrôleur avec logique métier séparée
- Gestion d'erreurs complète avec messages clairs
- Configuration via variables d'environnement (.env)
- Support CORS pour React Native

#### Frontend
- Application React Native avec Expo
- Composant TaskItem avec animations d'apparition
- Service API pour communication HTTP
- Polling automatique toutes les 5 secondes
- Bouton de simulation pour tester le flux
- RefreshControl pour rafraîchissement manuel
- Coloration selon statut (todo=gris, in_progress=bleu, done=vert)
- Animation spring pour nouvelles tâches
- FlatList optimisée avec virtualisation
- Gestion d'états de chargement et d'erreurs
- Timestamps relatifs ("Il y a 5 min")
- Interface responsive et moderne

#### Documentation
- README principal avec guide complet
- README backend avec documentation API
- README frontend avec guide développeur
- CONCEPTION.md avec explications architecturales
- QUICKSTART.md pour démarrage rapide
- Script start.sh pour installation automatique
- Exemples cURL pour tests API
- Guide de débogage MongoDB

### 🎯 Fonctionnalités

#### Principales
- ✅ Affichage dynamique des tâches
- ✅ Mise à jour automatique sans recharger toute la liste
- ✅ Simulation de 10 tâches espacées de 5 secondes
- ✅ Polling intelligent (seulement nouvelles tâches)
- ✅ Architecture composants claire
- ✅ Services API bien séparés
- ✅ Bon usage des hooks React (useEffect, useCallback, useRef)
- ✅ Index MongoDB pour performances

#### Bonus
- ✅ Coloration visuelle par statut
- ✅ Animations fluides à l'arrivée
- ✅ Tri par date de création
- ✅ RefreshControl
- ✅ Indicateurs de chargement
- ✅ Gestion d'erreurs robuste

### ⚡ Optimisations

- Index MongoDB sur `createdAt` (-1)
- Limite de 20 tâches par requête
- Polling conditionnel (évite fetch redondant)
- FlatList avec virtualisation
- Animations natives (useNativeDriver: true)
- useCallback pour mémoïsation
- Lean queries MongoDB (objets JS simples)

### 🛠️ Technique

#### Stack
- **Backend**: Node.js 16+, Express 4.18, Mongoose 8.0
- **Frontend**: React Native 0.73, Expo 50
- **Base de données**: MongoDB
- **Outils**: nodemon, babel-preset-expo

#### Patterns
- Architecture en couches (Routes → Controllers → Models)
- Séparation des préoccupations
- Service pattern pour API
- Component pattern pour UI
- Polling pattern pour sync

### 📁 Structure

```
mately-task-manager/
├── backend/          # API Node.js + MongoDB
├── frontend/         # App React Native + Expo
├── README.md         # Documentation principale
├── CONCEPTION.md     # Note de conception
├── QUICKSTART.md     # Guide démarrage rapide
└── start.sh          # Script installation
```

### 🧪 Tests

- Tests manuels documentés
- Scénarios de test dans READMEs
- Commandes cURL pour backend
- Checklist de vérification

### 📝 Notes

Ce projet a été développé dans le cadre du test technique Mately 2026.

**Objectif** : Démontrer la maîtrise de React Native, Node.js, MongoDB et des patterns de synchronisation temps réel.

**Points forts** :
- Code propre et bien organisé
- Documentation exhaustive
- Optimisations judicieuses
- UX soignée avec animations
- Architecture scalable

**Améliorations futures possibles** :
- WebSocket pour vraie synchronisation temps réel
- Authentification utilisateur
- Tests unitaires et E2E
- Mode hors ligne
- Notifications push

---

**Développé avec ❤️ pour Mately**
