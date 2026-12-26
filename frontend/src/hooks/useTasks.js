import { useCallback, useEffect, useRef, useState } from 'react';
import { getTaskPage, startSimulation } from '../services/api';
import { chargerSuite } from '../utils/loadTasks.mjs';

const INTERVALLE = 5000;
const HORS_LIGNE = 'Serveur injoignable. Nouvel essai dans quelques secondes.';

/** Liste des tâches, complétée toutes les cinq secondes avec les seules nouveautés. */
export default function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [newIds, setNewIds] = useState(() => new Set());
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [error, setError] = useState(null);

  const cursor = useRef(null);
  const enCours = useRef(false);
  const premierChargement = useRef(true);
  const finSimulation = useRef(null);

  const synchroniser = useCallback(async () => {
    if (enCours.current) return; // une réponse lente ne doit pas doubler les tâches
    enCours.current = true;
    try {
      const recues = await chargerSuite(getTaskPage, cursor.current);
      cursor.current = recues.cursor;
      if (recues.tasks.length > 0) {
        if (!premierChargement.current) setNewIds(new Set(recues.tasks.map((t) => t._id)));
        setTasks((actuelles) => [...actuelles, ...recues.tasks]);
      }
      premierChargement.current = false;
      setError(null);
    } catch {
      setError(HORS_LIGNE);
    } finally {
      enCours.current = false;
    }
  }, []);

  useEffect(() => {
    synchroniser().finally(() => setLoading(false));
    const minuterie = setInterval(synchroniser, INTERVALLE);
    return () => {
      clearInterval(minuterie);
      clearTimeout(finSimulation.current);
    };
  }, [synchroniser]);

  const refresh = useCallback(async () => {
    setRefreshing(true);
    await synchroniser();
    setRefreshing(false);
  }, [synchroniser]);

  const simulate = useCallback(async () => {
    setSimulationRunning(true);
    try {
      const { durationMs } = await startSimulation();
      finSimulation.current = setTimeout(() => setSimulationRunning(false), durationMs + INTERVALLE);
    } catch (e) {
      setSimulationRunning(false);
      setError(`Simulation non démarrée : ${e.message}`);
    }
  }, []);

  return { tasks, newIds, loading, refreshing, simulationRunning, error, refresh, simulate };
}
