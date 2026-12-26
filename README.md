# Mately Task Manager

Gestionnaire de tâches partagé : une application mobile React Native affiche en quelques secondes les tâches ajoutées par les autres utilisateurs. Réalisé pour un test technique proposé par Mately.

<img src="docs/capture.jpg" width="300" alt="Liste de tâches pendant une simulation">

| Partie | Technologies |
|---|---|
| Application (`frontend/`) | React Native 0.81, Expo SDK 54 |
| API (`backend/`) | Node.js, Express, Mongoose |
| Base | MongoDB |

Les choix techniques sont expliqués dans [docs/CONCEPTION.md](docs/CONCEPTION.md).

## Lancer

Il faut Node.js 20 ou plus et MongoDB. Avec Docker, `docker run -p 27017:27017 mongo:8` suffit pour la base.

```bash
cd backend
npm ci
cp .env.example .env
npm start             # http://localhost:3000
```

Dans un second terminal :

```bash
cd frontend
npm ci
npx expo start        # touche « w » pour le navigateur, ou QR code avec Expo Go
```

En développement, l'application trouve seule l'adresse de l'ordinateur, y compris depuis un téléphone sur le même réseau. Pour une autre API, définir `EXPO_PUBLIC_API_URL`, par exemple `https://exemple.fr/api`.

## API

| Requête | Effet |
|---|---|
| `GET /api/tasks` | 20 premières tâches, avec `cursor` et `hasMore` |
| `GET /api/tasks?cursor=…` | Page suivante, ou nouveautés |
| `GET /api/tasks?after=2026-02-14T10:30:00Z` | Tâches créées après une date |
| `POST /api/tasks` | Crée une tâche : `{ "title": "…", "status": "todo" }` (`todo`, `in_progress` ou `done`) |
| `POST /api/simulate` | Fait apparaître dix tâches, une toutes les cinq secondes |
| `GET /health` | État du serveur |

## Tests

```bash
cd backend && npm test    # 6 tests sur une vraie base MongoDB (base « mately-tests »)
cd frontend && npm test   # 2 tests sur la lecture des pages
```

## Limites

L'API n'a ni comptes ni authentification : elle est prévue pour une démonstration en local. L'application a été essayée dans Chrome, pas encore sur un téléphone.
