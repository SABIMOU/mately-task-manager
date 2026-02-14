# Frontend - Mately Task Manager

Application mobile React Native pour le gestionnaire de tâches collaboratif.

## 🚀 Démarrage Rapide

```bash
# Installation
npm install

# Démarrage
npm start

# Scanner le QR code avec Expo Go
# Ou appuyer sur 'a' pour Android, 'i' pour iOS, 'w' pour web
```

## 📱 Installation Expo Go

1. Télécharger **Expo Go** sur votre smartphone :
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Android Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Scanner le QR code affiché dans le terminal

3. L'application se charge automatiquement

## ⚙️ Configuration

### URL de l'API

Avant de démarrer, configurer l'URL du backend dans `src/services/api.js` :

```javascript
// Pour émulateur/simulateur
const API_BASE_URL = 'http://localhost:3000/api';

// Pour appareil physique (remplacer par votre IP locale)
const API_BASE_URL = 'http://192.168.1.X:3000/api';
```

### Trouver votre IP locale

**macOS/Linux** :
```bash
ifconfig | grep "inet "
# ou
ipconfig getifaddr en0
```

**Windows** :
```bash
ipconfig
```

## 🎨 Fonctionnalités

### ✅ Implémentées

- **Affichage dynamique** : Liste des tâches avec FlatList optimisée
- **Polling automatique** : Mise à jour toutes les 5 secondes
- **Animations** : Apparition fluide des nouvelles tâches (spring animation)
- **Coloration** : Statuts visuels (gris/bleu/vert)
- **Rafraîchissement manuel** : Pull-to-refresh
- **Simulation** : Bouton pour créer 10 tâches automatiquement
- **États de chargement** : Spinners et indicateurs
- **Gestion d'erreurs** : Messages clairs

### 🎯 Optimisations

1. **useCallback** : Fonctions mémorisées pour éviter re-renders
2. **useRef** : Références stables (intervalle, animations)
3. **FlatList** : Virtualisation automatique
4. **Animations natives** : `useNativeDriver: true` pour 60 FPS
5. **Polling intelligent** : Seulement pour nouvelles tâches

## 📁 Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── TaskItem.js       # Composant tâche avec animation
│   ├── services/
│   │   └── api.js            # Service API HTTP
│   └── utils/
│       └── formatters.js     # Utilitaires (couleurs, dates)
├── App.js                    # Composant principal
├── app.json                  # Configuration Expo
├── package.json
└── babel.config.js
```

## 🧩 Composants

### App.js (Composant principal)

**États** :
```javascript
tasks              // Liste des tâches
loading            // Chargement initial
refreshing         // Rafraîchissement manuel
simulationRunning  // Simulation en cours
lastFetchDate      // Date de référence pour polling
```

**Effets** :
```javascript
useEffect(() => fetchInitialTasks())      // Chargement initial
useEffect(() => setInterval(polling))     // Polling automatique
```

**Méthodes** :
```javascript
fetchInitialTasks()    // Charge toutes les tâches
fetchNewTasks()        // Polling pour nouvelles tâches
handleStartSimulation() // Démarre la simulation
handleRefresh()        // Rafraîchissement manuel
```

### TaskItem.js

Composant réutilisable pour afficher une tâche avec :
- Barre de statut colorée
- Titre de la tâche
- Badge de statut
- Timestamp relatif
- Animation d'apparition

## 🎭 Animations

### Spring Animation

```javascript
Animated.spring(animValue, {
  toValue: 1,
  useNativeDriver: true,  // ⚡ 60 FPS garanti
  tension: 50,
  friction: 7,
}).start();
```

**Transformations** :
- **Opacité** : 0 → 1 (fade in)
- **Translation** : +50px → 0px (slide up)

## 🔄 Flux de Données

### 1. Chargement Initial

```
Mount → fetchInitialTasks() → GET /tasks → setState(tasks)
```

### 2. Polling Automatique

```
Toutes les 5s → fetchNewTasks() → GET /tasks?after=<date>
→ Si nouvelles tâches → Animer et ajouter à la liste
→ Sinon → Rien faire
```

### 3. Simulation

```
Button press → POST /simulate → Backend crée 10 tâches
→ Polling les détecte automatiquement
→ Apparition progressive
```

## 🎨 Design System

### Couleurs

```javascript
// Statuts
TODO:        '#9CA3AF'  // Gris
IN_PROGRESS: '#3B82F6'  // Bleu
DONE:        '#10B981'  // Vert

// UI
Background:  '#F3F4F6'  // Gris clair
Header:      '#1F2937'  // Gris foncé
White:       '#FFFFFF'
Shadow:      '#000000'
```

### Typographie

```javascript
Title:    24px / bold
Subtitle: 14px / regular
TaskTitle: 16px / semi-bold
Badge:    12px / semi-bold
```

## 🧪 Tests Manuels

### Scénario 1 : Chargement initial

1. Ouvrir l'application
2. Vérifier que les tâches s'affichent
3. Vérifier le compteur dans le header

### Scénario 2 : Simulation

1. Appuyer sur "Simuler des ajouts"
2. Observer les tâches apparaître toutes les 5 secondes
3. Vérifier les animations
4. Vérifier les couleurs par statut

### Scénario 3 : Polling

1. Lancer la simulation via l'API backend directement
2. Observer l'application détecter les nouvelles tâches
3. Vérifier qu'elles apparaissent automatiquement

### Scénario 4 : Rafraîchissement

1. Tirer la liste vers le bas
2. Vérifier le spinner
3. Vérifier que les tâches se rechargent

## 🐛 Débogage

### Activer les logs

```javascript
// Dans App.js
console.log('Nouvelles tâches:', newTasks.length);
```

### Ouvrir le debugger

Dans l'application Expo :
1. Secouer le téléphone
2. Appuyer sur "Debug Remote JS"
3. Ouvrir Chrome DevTools

### Remote Debugging

```bash
# Dans le terminal Expo
Appuyer sur 'j' pour ouvrir le debugger
```

## 🔍 Problèmes Courants

### "Network request failed"

**Causes** :
- Backend pas démarré
- Mauvaise URL API
- Firewall bloque les connexions

**Solutions** :
1. Vérifier que le backend tourne : `curl http://localhost:3000/health`
2. Vérifier l'URL dans `src/services/api.js`
3. Utiliser l'IP locale, pas localhost, sur appareil physique

### "Element type is invalid"

**Cause** : Import incorrect

**Solution** :
```javascript
// ✅ Bon
import TaskItem from './src/components/TaskItem';

// ❌ Mauvais
import { TaskItem } from './src/components/TaskItem';
```

### "Unable to resolve module"

**Solution** :
```bash
# Nettoyer le cache
expo start -c

# Ou
rm -rf node_modules
npm install
expo start -c
```

### Les tâches ne se mettent pas à jour

**Vérifications** :
1. Backend accessible : `curl http://<IP>:3000/api/tasks`
2. Console : vérifier les logs de polling
3. Date : vérifier que `lastFetchDate` est correct

## 📦 Dépendances

- **expo** : Framework React Native
- **react** : Bibliothèque UI
- **react-native** : Composants natifs
- **expo-status-bar** : Gestion status bar

## 🚀 Build Production

### Android APK

```bash
expo build:android
```

### iOS IPA

```bash
expo build:ios
```

### Web

```bash
expo build:web
```

## 🎯 Améliorations Futures

- [ ] Mode hors ligne avec AsyncStorage
- [ ] Création de tâches depuis l'app
- [ ] Modification du statut (swipe to change)
- [ ] Filtres et recherche
- [ ] Notifications push pour nouvelles tâches
- [ ] Dark mode
- [ ] Pagination infinie
- [ ] Tests unitaires (Jest + React Testing Library)

## 📱 Compatibilité

- **iOS** : 13.0+
- **Android** : 5.0+ (API 21+)
- **Web** : Navigateurs modernes
