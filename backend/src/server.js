require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const taskRoutes = require('./routes/taskRoutes');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/mately-tasks';

// Middleware
app.use(cors()); // Permettre les requêtes cross-origin pour React Native
app.use(express.json()); // Parser les requêtes JSON

// Routes
app.use('/api', taskRoutes);

// Route de santé
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    message: 'Backend Mately Task Manager fonctionne correctement',
    timestamp: new Date().toISOString()
  });
});

// Connexion à MongoDB
mongoose.connect(MONGODB_URI)
  .then(() => {
    console.log('✅ Connecté à MongoDB avec succès');
    
    // Démarrage du serveur
    app.listen(PORT, () => {
      console.log(`🚀 Serveur démarré sur le port ${PORT}`);
      console.log(`📡 API disponible sur http://localhost:${PORT}/api`);
      console.log(`💚 Health check: http://localhost:${PORT}/health`);
    });
  })
  .catch((error) => {
    console.error('❌ Erreur de connexion à MongoDB:', error);
    process.exit(1);
  });

// Gestion des erreurs non gérées
process.on('unhandledRejection', (error) => {
  console.error('❌ Erreur non gérée:', error);
  process.exit(1);
});

module.exports = app;
