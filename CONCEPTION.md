# 📐 Note de Conception - Mately Task Manager

## Vue d'ensemble

Application mobile de gestion de tâches collaboratif permettant la synchronisation quasi-temps réel via polling HTTP.

## Architecture Technique

### Choix technologiques

#### Backend : Node.js + Express + MongoDB
**Pourquoi ?**
- **Node.js** : Excellentes performances pour I/O asynchrones, idéal pour polling
- **Express** : Framework minimaliste, facile à maintenir
- **MongoDB** : 
  - Schéma flexible pour évolutions futures
  - Index performants sur dates pour requêtes `after`
  - Bon écosystème avec Mongoose

#### Frontend : React Native + Expo
**Pourquoi ?**
- **React Native** : Développement cross-platform efficace
- **Expo** : Développement rapide, hot reload, pas de configuration native
- **Pas de librairies externes** : Démontre la maîtrise des fondamentaux React

## Stratégies de Conception

### 1. Synchronisation Quasi-Temps Réel

#### Approche : Polling Intelligent
```javascript
// Polling toutes les 5 secondes SEULEMENT pour nouvelles tâches
GET /api/tasks?after=2026-02-14T10:30:00.000Z
```

**Avantages** :
- ✅ Simple à implémenter et débugger
- ✅ Fonctionne avec infrastructure HTTP standard
- ✅ Pas de gestion complexe de connexions persistantes
- ✅ Compatible avec tous les proxies/firewalls

**Alternatives considérées** :
- ❌ **WebSocket** : Trop complexe pour un prototype, nécessite gestion connexion
- ❌ **Server-Sent Events** : Moins compatible mobile, pas de bidirectionnel
- ❌ **Long Polling** : Plus de charge serveur, complexité accrue

#### Optimisation du Polling
```javascript
// ✅ Bon : requête uniquement pour nouvelles données
GET /tasks?after=<lastTaskDate>

// ❌ Mauvais : récupère toutes les tâches à chaque fois
GET /tasks
```

**Mécanisme** :
1. Sauvegarder la date de la dernière tâche (`lastFetchDate`)
2. À chaque polling, demander uniquement les tâches après cette date
3. Ne mettre à jour l'UI que si nouvelles tâches reçues
4. Évite fetch redondant et optimise la bande passante

### 2. Architecture Backend

#### Modèle de Données
```javascript
{
  title: String,          // Titre de la tâche
  status: Enum,           // todo | in_progress | done
  createdAt: Date (index) // Date avec index pour performances
}
```

**Index MongoDB** :
```javascript
taskSchema.index({ createdAt: -1 });
```
- Accélère les requêtes `$gt` (greater than)
- Essentiel pour performances avec beaucoup de tâches
- Tri automatique optimisé

#### Structure en Couches
```
Routes (API) → Contrôleur (Logique) → Modèle (Données)
```

**Séparation des responsabilités** :
- **Routes** : Définition des endpoints
- **Contrôleur** : Logique métier, validation, gestion erreurs
- **Modèle** : Schéma, validation MongoDB

### 3. Architecture Frontend

#### Gestion de l'État
```javascript
// État des tâches
const [tasks, setTasks] = useState([]);

// Date de référence pour polling
const [lastFetchDate, setLastFetchDate] = useState(null);

// Référence stable pour intervalle
const pollingInterval = useRef(null);
```

**Pourquoi useRef pour l'intervalle ?**
- Ne déclenche pas de re-render
- Référence stable entre renders
- Nettoyage propre au démontage

#### Optimisations React

**1. useCallback pour fonctions stables**
```javascript
const fetchNewTasks = useCallback(async () => {
  // ...
}, [lastFetchDate]);
```
- Évite re-création de fonction à chaque render
- Dépendance uniquement sur `lastFetchDate`
- Intervalle utilise toujours la version la plus récente

**2. FlatList au lieu de ScrollView**
```javascript
<FlatList
  data={tasks}
  renderItem={renderTask}
  keyExtractor={keyExtractor}
/>
```
- Virtualisation : seuls les items visibles sont rendus
- Performances excellentes même avec 1000+ tâches
- Gestion automatique du recyclage

**3. Animations Natives**
```javascript
Animated.spring(animValue, {
  toValue: 1,
  useNativeDriver: true, // ⚡ Animation sur thread natif
}).start();
```
- 60 FPS garanti
- Pas de blocage du thread JS
- Expérience utilisateur fluide

### 4. Flux de Données

#### Chargement Initial
```
1. App mount → fetchInitialTasks()
2. GET /tasks (toutes les tâches)
3. Sauvegarder lastFetchDate
4. Afficher les tâches
5. Démarrer le polling
```

#### Polling Automatique
```
Toutes les 5 secondes :
1. GET /tasks?after=<lastFetchDate>
2. Si nouvelles tâches :
   a. Créer animations
   b. Ajouter à la liste existante
   c. Mettre à jour lastFetchDate
3. Sinon : rien faire (pas de re-render)
```

#### Simulation
```
1. User clique "Simuler"
2. POST /simulate
3. Backend crée 10 tâches espacées de 5s
4. Polling détecte automatiquement les nouvelles tâches
5. Animation d'apparition progressive
```

### 5. Expérience Utilisateur

#### Feedback Visuel
- **Statuts colorés** : Reconnaissance immédiate (todo=gris, in_progress=bleu, done=vert)
- **Animations spring** : Apparition naturelle et agréable
- **Badges de statut** : Clarté de l'information
- **Timestamps relatifs** : "Il y a 5 min" plus intuitif

#### Gestion des États
- **Loading** : Spinner au chargement initial
- **Empty** : Message explicatif si aucune tâche
- **Simulation** : Indicateur visuel pendant simulation
- **Erreurs** : Alertes avec messages clairs

### 6. Gestion des Erreurs

#### Backend
```javascript
try {
  // Logique métier
} catch (error) {
  console.error('Erreur:', error);
  res.status(500).json({
    success: false,
    message: 'Message utilisateur',
    error: error.message
  });
}
```

#### Frontend
```javascript
try {
  await getTasks();
} catch (error) {
  console.error(error);
  alert('Message utilisateur clair');
}
```

## Performance et Scalabilité

### Optimisations Implémentées

1. **Index MongoDB** : Requêtes `after` ultra-rapides
2. **Limite 20 tâches** : Évite surcharge réseau
3. **Polling conditionnel** : Seulement si nouvelles données
4. **FlatList** : Virtualisation automatique
5. **Animations natives** : Pas de lag UI
6. **useCallback** : Minimise re-renders

### Limitations et Solutions Futures

#### Limitations Actuelles
- Polling = latence de 0-5 secondes
- Pas de gestion des conflits
- Pas de cache local (mode offline)

#### Solutions pour Production
1. **WebSocket** pour vraie synchronisation temps réel
2. **Optimistic Updates** pour UX instantanée
3. **Service Worker** pour cache et offline
4. **Pagination** pour très grandes listes
5. **Debouncing** pour actions utilisateur

## Choix de Design

### Pourquoi pas Redux/MobX ?
- **Simplicité** : useState + useContext suffisant pour ce scope
- **Performance** : Pas de overhead de librairie
- **Démonstration** : Maîtrise des fondamentaux React

### Pourquoi pas TypeScript ?
- **Rapidité** : Prototype rapide
- **Simplicité** : Focus sur logique métier
- **Production** : TypeScript serait ajouté en vrai projet

### Pourquoi Expo ?
- **Rapidité** : Setup en 2 minutes
- **Démo facile** : QR code sur téléphone
- **Suffisant** : Pas de modules natifs nécessaires

## Sécurité (Non implémenté - Prototype)

En production, ajouter :
- [ ] Authentification JWT
- [ ] Rate limiting
- [ ] Validation des entrées (Joi/Yup)
- [ ] Sanitization MongoDB
- [ ] HTTPS obligatoire
- [ ] CORS configuré strictement

## Tests (Non implémenté - Prototype)

En production, ajouter :
- [ ] Tests unitaires (Jest)
- [ ] Tests composants (React Testing Library)
- [ ] Tests API (Supertest)
- [ ] Tests E2E (Detox)

## Conclusion

Cette architecture privilégie :
- ✅ **Simplicité** : Facile à comprendre et maintenir
- ✅ **Performance** : Optimisations judicieuses
- ✅ **Fiabilité** : Gestion d'erreurs complète
- ✅ **UX** : Animations fluides et feedback clair
- ✅ **Scalabilité** : Bonnes bases pour évolution

Le code est **production-ready** avec ajouts de sécurité et tests.
