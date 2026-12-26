const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();

app.use(cors()); // API publique, sans cookie : l'application web et mobile y accède librement
app.use(express.json({ limit: '10kb' }));
app.use('/api', taskRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Adresse inconnue' });
});

// Express reconnaît un gestionnaire d'erreurs à ses quatre paramètres.
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.status >= 400 && error.status < 500) {
    return res.status(error.status).json({ success: false, message: 'Requête invalide' });
  }
  console.error(error);
  return res.status(500).json({ success: false, message: 'Erreur interne du serveur' });
});

module.exports = app;
