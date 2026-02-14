/**
 * Utilitaires pour le formatage des données
 */

/**
 * Retourne la couleur associée à un statut de tâche
 * @param {string} status - Statut de la tâche
 * @returns {string} - Code couleur hexadécimal
 */
export const getStatusColor = (status) => {
  switch (status) {
    case 'todo':
      return '#9CA3AF'; // Gris
    case 'in_progress':
      return '#3B82F6'; // Bleu
    case 'done':
      return '#10B981'; // Vert
    default:
      return '#6B7280'; // Gris par défaut
  }
};

/**
 * Retourne le label français pour un statut
 * @param {string} status - Statut de la tâche
 * @returns {string} - Label en français
 */
export const getStatusLabel = (status) => {
  switch (status) {
    case 'todo':
      return 'À faire';
    case 'in_progress':
      return 'En cours';
    case 'done':
      return 'Terminé';
    default:
      return status;
  }
};

/**
 * Formate une date en format lisible
 * @param {string|Date} date - Date à formater
 * @returns {string} - Date formatée
 */
export const formatDate = (date) => {
  const d = new Date(date);
  const now = new Date();
  const diffMs = now - d;
  const diffMins = Math.floor(diffMs / 60000);
  
  if (diffMins < 1) return 'À l\'instant';
  if (diffMins < 60) return `Il y a ${diffMins} min`;
  
  const diffHours = Math.floor(diffMins / 60);
  if (diffHours < 24) return `Il y a ${diffHours}h`;
  
  const diffDays = Math.floor(diffHours / 24);
  if (diffDays < 7) return `Il y a ${diffDays}j`;
  
  return d.toLocaleDateString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  });
};
