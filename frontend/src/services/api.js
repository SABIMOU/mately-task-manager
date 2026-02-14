/**
 * Service API pour communiquer avec le backend
 * Gère toutes les requêtes HTTP vers le serveur
 */

// Configuration de l'URL de base de l'API
// À modifier selon votre environnement (localhost, adresse IP locale, etc.)
const API_BASE_URL = 'http://localhost:3000/api';

/**
 * Récupère les tâches créées après une certaine date
 * @param {Date|null} afterDate - Date après laquelle récupérer les tâches
 * @returns {Promise<Array>} - Liste des tâches
 */
export const getTasks = async (afterDate = null) => {
  try {
    let url = `${API_BASE_URL}/tasks`;
    
    // Ajouter le paramètre "after" si une date est fournie
    if (afterDate) {
      const isoDate = afterDate.toISOString();
      url += `?after=${encodeURIComponent(isoDate)}`;
    }
    
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    
    const data = await response.json();
    return data.tasks || [];
  } catch (error) {
    console.error('Erreur lors de la récupération des tâches:', error);
    throw error;
  }
};

/**
 * Déclenche la simulation de création de 10 tâches
 * @returns {Promise<Object>} - Réponse de la simulation
 */
export const startSimulation = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/simulate`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Erreur lors du démarrage de la simulation:', error);
    throw error;
  }
};

/**
 * Crée une nouvelle tâche
 * @param {string} title - Titre de la tâche
 * @param {string} status - Statut de la tâche (todo, in_progress, done)
 * @returns {Promise<Object>} - Tâche créée
 */
export const createTask = async (title, status = 'todo') => {
  try {
    const response = await fetch(`${API_BASE_URL}/tasks`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ title, status }),
    });
    
    if (!response.ok) {
      throw new Error(`Erreur HTTP: ${response.status}`);
    }
    
    const data = await response.json();
    return data.task;
  } catch (error) {
    console.error('Erreur lors de la création de la tâche:', error);
    throw error;
  }
};
