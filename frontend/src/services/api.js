import { API_BASE_URL } from './config';

const DELAI_MAX = 10000;

async function appeler(chemin, options) {
  const controleur = new AbortController();
  const minuterie = setTimeout(() => controleur.abort(), DELAI_MAX);
  try {
    const reponse = await fetch(`${API_BASE_URL}${chemin}`, { ...options, signal: controleur.signal });
    const donnees = await reponse.json().catch(() => ({}));
    if (!reponse.ok) throw new Error(donnees.message ?? `Erreur HTTP ${reponse.status}`);
    return donnees;
  } finally {
    clearTimeout(minuterie);
  }
}

/** Une page de 20 tâches au plus, après la position « cursor ». */
export const getTaskPage = (cursor) =>
  appeler(`/tasks${cursor ? `?cursor=${encodeURIComponent(cursor)}` : ''}`);

/** Fait créer dix tâches par le serveur, une toutes les cinq secondes. */
export const startSimulation = () => appeler('/simulate', { method: 'POST' });
