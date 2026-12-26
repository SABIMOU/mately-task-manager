const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');

/**
 * GET /api/tasks?after=<date>
 * Tâches par pages de 20. « cursor » reprend après la dernière tâche reçue.
 */
router.get('/tasks', taskController.getTasks);

/**
 * POST /api/tasks
 * Crée une nouvelle tâche
 */
router.post('/tasks', taskController.createTask);

/**
 * POST /api/simulate
 * Simule la création de 10 tâches espacées de 5 secondes
 */
router.post('/simulate', taskController.simulateTasks);

module.exports = router;
