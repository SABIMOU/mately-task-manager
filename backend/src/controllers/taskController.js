const Task = require('../models/Task');

/**
 * Récupère les tâches créées après une certaine date
 * Maximum 20 tâches par requête pour optimiser les performances
 */
exports.getTasks = async (req, res) => {
  try {
    const { after } = req.query;
    
    // Construction de la requête
    const query = {};
    if (after) {
      query.createdAt = { $gt: new Date(after) };
    }
    
    // Récupération des tâches (max 20, triées par date de création)
    const tasks = await Task.find(query)
      .sort({ createdAt: 1 })
      .limit(20)
      .lean(); // Optimisation : retourne des objets JS simples
    
    res.json({
      success: true,
      count: tasks.length,
      tasks
    });
  } catch (error) {
    console.error('Erreur lors de la récupération des tâches:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la récupération des tâches',
      error: error.message
    });
  }
};

/**
 * Simule la création de 10 tâches espacées de 5 secondes
 * Simule plusieurs utilisateurs ajoutant des tâches
 */
exports.simulateTasks = async (req, res) => {
  try {
    // Réponse immédiate pour ne pas bloquer le client
    res.json({
      success: true,
      message: 'Simulation démarrée : 10 tâches seront créées toutes les 5 secondes'
    });
    
    // Simulation asynchrone
    const taskTemplates = [
      { title: 'Implémenter l\'authentification utilisateur', status: 'todo' },
      { title: 'Créer la page de profil', status: 'in_progress' },
      { title: 'Corriger le bug de connexion', status: 'done' },
      { title: 'Optimiser les requêtes base de données', status: 'todo' },
      { title: 'Ajouter des tests unitaires', status: 'in_progress' },
      { title: 'Mettre à jour la documentation API', status: 'todo' },
      { title: 'Refactoriser le code du dashboard', status: 'in_progress' },
      { title: 'Intégrer le système de paiement', status: 'todo' },
      { title: 'Améliorer la performance du chargement', status: 'done' },
      { title: 'Configurer le CI/CD', status: 'todo' }
    ];
    
    // Création des tâches avec délai de 5 secondes
    for (let i = 0; i < taskTemplates.length; i++) {
      setTimeout(async () => {
        try {
          await Task.create(taskTemplates[i]);
          console.log(`Tâche ${i + 1}/10 créée: ${taskTemplates[i].title}`);
        } catch (error) {
          console.error(`Erreur création tâche ${i + 1}:`, error);
        }
      }, i * 5000); // Espacement de 5 secondes
    }
  } catch (error) {
    console.error('Erreur lors du démarrage de la simulation:', error);
    // La réponse a déjà été envoyée, on log juste l'erreur
  }
};

/**
 * Crée une nouvelle tâche manuellement
 */
exports.createTask = async (req, res) => {
  try {
    const { title, status } = req.body;
    
    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Le titre de la tâche est requis'
      });
    }
    
    const task = await Task.create({
      title,
      status: status || 'todo'
    });
    
    res.status(201).json({
      success: true,
      task
    });
  } catch (error) {
    console.error('Erreur lors de la création de la tâche:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur lors de la création de la tâche',
      error: error.message
    });
  }
};
