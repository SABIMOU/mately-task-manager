# 🚀 Guide de Démarrage Rapide

Pour les développeurs pressés qui veulent tester l'application rapidement.

## Installation Express (3 minutes)

### Prérequis
- Node.js 16+ installé
- MongoDB installé ET démarré (ou MongoDB Atlas configuré)
- Smartphone avec Expo Go installé

### Étapes

```bash
# 1. Cloner le projet (ou télécharger)
git clone <URL_DU_REPO>
cd mately-task-manager

# 2. Installer les dépendances (ou utiliser le script)
chmod +x start.sh
./start.sh

# 3. Terminal 1 - Backend
cd backend
npm run dev

# 4. Terminal 2 - Frontend (dans un nouveau terminal)
cd frontend
# ⚠️ IMPORTANT: Éditer src/services/api.js et mettre votre IP locale
npm start

# 5. Scanner le QR code avec Expo Go
```

## Configuration IP pour appareil physique

**CRITIQUE** : Si vous testez sur un smartphone réel, vous devez modifier l'URL de l'API !

```javascript
// frontend/src/services/api.js
// Remplacer cette ligne :
const API_BASE_URL = 'http://localhost:3000/api';

// Par votre IP locale (exemple) :
const API_BASE_URL = 'http://192.168.1.10:3000/api';
```

### Trouver votre IP locale

**macOS** :
```bash
ipconfig getifaddr en0
```

**Linux** :
```bash
hostname -I | awk '{print $1}'
```

**Windows** :
```bash
ipconfig
# Chercher "IPv4 Address"
```

## Test Rapide

Une fois l'application lancée :

1. ✅ Vérifier que la liste se charge
2. ✅ Appuyer sur "🚀 Simuler des ajouts"
3. ✅ Observer 10 tâches apparaître progressivement (5s chacune)
4. ✅ Vérifier les couleurs selon les statuts
5. ✅ Vérifier les animations d'apparition

## Vérifications Backend

```bash
# Backend fonctionne ?
curl http://localhost:3000/health

# Tâches accessibles ?
curl http://localhost:3000/api/tasks

# MongoDB connecté ?
# Vérifier les logs du terminal backend
```

## Problèmes Fréquents

### "Network request failed"
➡️ Backend pas démarré OU mauvaise IP dans api.js

### "Cannot connect to MongoDB"
➡️ MongoDB pas démarré : `mongod`

### "Port 3000 already in use"
➡️ Changer le port dans `backend/.env`

### App ne se met pas à jour
➡️ Vérifier l'IP dans `frontend/src/services/api.js`

## Architecture en 30 secondes

```
Frontend (React Native)
   ↓ Polling 5s
   ↓ GET /tasks?after=<date>
   ↓
Backend (Express)
   ↓
MongoDB (Tasks)
```

## Démo Complète (2 minutes)

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm start

# Sur l'app mobile
1. Vérifier le chargement initial
2. Cliquer "Simuler des ajouts"
3. Observer les 10 tâches apparaître
4. Tirer vers le bas pour rafraîchir
5. ✅ Test réussi !
```

## Commandes Utiles

```bash
# Nettoyer MongoDB
mongosh
use mately-tasks
db.tasks.deleteMany({})

# Nettoyer les caches
cd frontend && expo start -c

# Réinstaller les dépendances
rm -rf node_modules package-lock.json && npm install
```

## Pour aller plus loin

- Lire `README.md` pour documentation complète
- Lire `CONCEPTION.md` pour comprendre l'architecture
- Lire `backend/README.md` pour API détaillée
- Lire `frontend/README.md` pour guide frontend

## Support

En cas de problème :
1. Vérifier les logs console
2. Vérifier que MongoDB tourne
3. Vérifier l'IP locale dans api.js
4. Consulter les README détaillés

---

**Temps total** : ~5 minutes de la clonage au test fonctionnel 🚀
