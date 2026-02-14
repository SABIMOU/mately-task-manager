import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  StyleSheet,
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StatusBar,
  Animated,
  RefreshControl,
} from 'react-native';
import TaskItem from './src/components/TaskItem';
import { getTasks, startSimulation } from './src/services/api';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [simulationRunning, setSimulationRunning] = useState(false);
  const [lastFetchDate, setLastFetchDate] = useState(null);
  
  // Référence pour l'intervalle de polling
  const pollingInterval = useRef(null);
  
  // Map pour stocker les valeurs d'animation de chaque tâche
  const animatedValues = useRef(new Map());

  /**
   * Récupère les tâches initiales au chargement
   */
  const fetchInitialTasks = useCallback(async () => {
    try {
      setLoading(true);
      const fetchedTasks = await getTasks();
      setTasks(fetchedTasks);
      
      // Sauvegarder la date de la tâche la plus récente
      if (fetchedTasks.length > 0) {
        const mostRecentDate = new Date(fetchedTasks[fetchedTasks.length - 1].createdAt);
        setLastFetchDate(mostRecentDate);
      } else {
        setLastFetchDate(new Date());
      }
    } catch (error) {
      console.error('Erreur lors du chargement initial:', error);
      alert('Impossible de charger les tâches. Vérifiez que le serveur est démarré.');
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Récupère uniquement les nouvelles tâches (polling)
   */
  const fetchNewTasks = useCallback(async () => {
    if (!lastFetchDate) return;
    
    try {
      const newTasks = await getTasks(lastFetchDate);
      
      // Ne mettre à jour que s'il y a de nouvelles tâches
      if (newTasks.length > 0) {
        console.log(`📥 ${newTasks.length} nouvelle(s) tâche(s) reçue(s)`);
        
        // Créer des animations pour les nouvelles tâches
        newTasks.forEach(task => {
          const animValue = new Animated.Value(0);
          animatedValues.current.set(task._id, animValue);
          
          // Animer l'apparition
          Animated.spring(animValue, {
            toValue: 1,
            useNativeDriver: true,
            tension: 50,
            friction: 7,
          }).start();
        });
        
        // Ajouter les nouvelles tâches à la liste existante
        setTasks(prevTasks => [...prevTasks, ...newTasks]);
        
        // Mettre à jour la date de référence
        const mostRecentDate = new Date(newTasks[newTasks.length - 1].createdAt);
        setLastFetchDate(mostRecentDate);
      }
    } catch (error) {
      console.error('Erreur lors de la récupération des nouvelles tâches:', error);
    }
  }, [lastFetchDate]);

  /**
   * Démarre la simulation de création de tâches
   */
  const handleStartSimulation = useCallback(async () => {
    try {
      setSimulationRunning(true);
      const response = await startSimulation();
      console.log('✅ Simulation démarrée:', response.message);
      
      // Arrêter automatiquement après 55 secondes (10 tâches * 5s + marge)
      setTimeout(() => {
        setSimulationRunning(false);
        console.log('✅ Simulation terminée');
      }, 55000);
    } catch (error) {
      console.error('Erreur lors du démarrage de la simulation:', error);
      alert('Erreur lors du démarrage de la simulation');
      setSimulationRunning(false);
    }
  }, []);

  /**
   * Rafraîchissement manuel
   */
  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchInitialTasks();
    setRefreshing(false);
  }, [fetchInitialTasks]);

  /**
   * Chargement initial
   */
  useEffect(() => {
    fetchInitialTasks();
  }, [fetchInitialTasks]);

  /**
   * Polling automatique toutes les 5 secondes
   */
  useEffect(() => {
    // Démarrer le polling
    pollingInterval.current = setInterval(() => {
      fetchNewTasks();
    }, 5000);

    // Nettoyer l'intervalle au démontage
    return () => {
      if (pollingInterval.current) {
        clearInterval(pollingInterval.current);
      }
    };
  }, [fetchNewTasks]);

  /**
   * Rendu d'une tâche avec animation
   */
  const renderTask = useCallback(({ item }) => {
    let animValue = animatedValues.current.get(item._id);
    
    // Créer une animation si elle n'existe pas
    if (!animValue) {
      animValue = new Animated.Value(1);
      animatedValues.current.set(item._id, animValue);
    }
    
    return <TaskItem task={item} animatedValue={animValue} />;
  }, []);

  /**
   * Clé unique pour chaque tâche
   */
  const keyExtractor = useCallback((item) => item._id, []);

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#3B82F6" />
        <Text style={styles.loadingText}>Chargement des tâches...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1F2937" />
      
      {/* En-tête */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>📋 Gestionnaire de Tâches</Text>
        <Text style={styles.headerSubtitle}>
          {tasks.length} tâche{tasks.length > 1 ? 's' : ''}
        </Text>
      </View>

      {/* Liste des tâches */}
      <FlatList
        data={tasks}
        renderItem={renderTask}
        keyExtractor={keyExtractor}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              Aucune tâche pour le moment
            </Text>
            <Text style={styles.emptySubtext}>
              Lancez la simulation pour en créer !
            </Text>
          </View>
        }
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            colors={['#3B82F6']}
          />
        }
      />

      {/* Bouton de simulation */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[
            styles.simulateButton,
            simulationRunning && styles.simulateButtonDisabled
          ]}
          onPress={handleStartSimulation}
          disabled={simulationRunning}
        >
          {simulationRunning ? (
            <>
              <ActivityIndicator size="small" color="#FFFFFF" style={{ marginRight: 8 }} />
              <Text style={styles.buttonText}>Simulation en cours...</Text>
            </>
          ) : (
            <Text style={styles.buttonText}>🚀 Simuler des ajouts</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F4F6',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#6B7280',
  },
  header: {
    backgroundColor: '#1F2937',
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  listContent: {
    paddingVertical: 12,
    paddingBottom: 100,
  },
  emptyContainer: {
    paddingVertical: 60,
    paddingHorizontal: 32,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#6B7280',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9CA3AF',
    textAlign: 'center',
  },
  buttonContainer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  simulateButton: {
    backgroundColor: '#3B82F6',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 12,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  simulateButtonDisabled: {
    backgroundColor: '#9CA3AF',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
});
