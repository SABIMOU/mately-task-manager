const mongoose = require('mongoose');
const Task = require('../models/Task');

const TAILLE_PAGE = 20;
const DELAI_SIMULATION = Number(process.env.SIMULATION_DELAY_MS) || 5000;

const TACHES_SIMULEES = [
  { title: "Implémenter l'authentification utilisateur", status: 'todo' },
  { title: 'Créer la page de profil', status: 'in_progress' },
  { title: 'Corriger le bug de connexion', status: 'done' },
  { title: 'Optimiser les requêtes base de données', status: 'todo' },
  { title: 'Ajouter des tests unitaires', status: 'in_progress' },
  { title: 'Mettre à jour la documentation API', status: 'todo' },
  { title: 'Refactoriser le code du dashboard', status: 'in_progress' },
  { title: 'Intégrer le système de paiement', status: 'todo' },
  { title: 'Améliorer la performance du chargement', status: 'done' },
  { title: 'Configurer le CI/CD', status: 'todo' },
];

let simulationEnCours = false;

const refuser = (res, code, message) => res.status(code).json({ success: false, message });

/** Un curseur désigne la dernière tâche reçue : « date_identifiant ». */
const ecrireCurseur = (tache) => `${tache.createdAt.toISOString()}_${tache._id}`;

function lireCurseur(texte) {
  const [date, id] = String(texte).split('_');
  const createdAt = new Date(date);
  if (Number.isNaN(createdAt.getTime()) || !mongoose.isObjectIdOrHexString(id)) return null;
  return { createdAt, _id: new mongoose.Types.ObjectId(id) };
}

/** Tâches les plus anciennes d'abord, 20 au plus, après un curseur ou après une date. */
exports.getTasks = async (req, res, next) => {
  try {
    const { after, cursor } = req.query;
    let filtre = {};

    if (cursor) {
      const position = lireCurseur(cursor);
      if (!position) return refuser(res, 400, 'Le curseur est invalide');
      filtre = {
        $or: [
          { createdAt: { $gt: position.createdAt } },
          { createdAt: position.createdAt, _id: { $gt: position._id } },
        ],
      };
    } else if (after) {
      const date = new Date(String(after));
      if (Number.isNaN(date.getTime())) return refuser(res, 400, 'La date « after » est invalide');
      filtre = { createdAt: { $gt: date } };
    }

    const tasks = await Task.find(filtre)
      .sort({ createdAt: 1, _id: 1 })
      .limit(TAILLE_PAGE)
      .lean();

    return res.json({
      success: true,
      count: tasks.length,
      tasks,
      cursor: tasks.length > 0 ? ecrireCurseur(tasks[tasks.length - 1]) : cursor ?? null,
      hasMore: tasks.length === TAILLE_PAGE,
    });
  } catch (error) {
    return next(error);
  }
};

exports.createTask = async (req, res, next) => {
  try {
    const { title, status = 'todo' } = req.body ?? {};
    if (typeof title !== 'string' || !title.trim()) {
      return refuser(res, 400, 'Le titre de la tâche est requis');
    }
    if (title.trim().length > 200) return refuser(res, 400, 'Le titre dépasse 200 caractères');
    if (!Task.STATUTS.includes(status)) {
      return refuser(res, 400, `Le statut doit être : ${Task.STATUTS.join(', ')}`);
    }
    return res.status(201).json({ success: true, task: await Task.create({ title, status }) });
  } catch (error) {
    return next(error);
  }
};

/** Répond tout de suite, puis crée dix tâches une à une, comme le feraient d'autres utilisateurs. */
exports.simulateTasks = (req, res) => {
  if (simulationEnCours) return refuser(res, 409, 'Une simulation est déjà en cours');
  simulationEnCours = true;

  let suivante = 0;
  const creer = async () => {
    try {
      await Task.create(TACHES_SIMULEES[suivante]);
    } catch (error) {
      console.error('Tâche simulée non créée :', error.message);
    }
    suivante += 1;
    if (suivante < TACHES_SIMULEES.length) setTimeout(creer, DELAI_SIMULATION).unref();
    else simulationEnCours = false;
  };
  creer();

  return res.status(202).json({
    success: true,
    message: `${TACHES_SIMULEES.length} tâches vont être créées`,
    durationMs: (TACHES_SIMULEES.length - 1) * DELAI_SIMULATION,
  });
};
