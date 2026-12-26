import React, { useEffect, useRef } from 'react';
import { Animated, Platform, StyleSheet, Text, View } from 'react-native';
import { getStatusColor, getStatusLabel, formatDate } from '../utils/formatters';

/**
 * Affiche une tâche. Une tâche qui vient d'arriver apparaît en glissant.
 */
const TaskItem = ({ task, isNew }) => {
  const animatedValue = useRef(new Animated.Value(isNew ? 0 : 1)).current;

  useEffect(() => {
    Animated.spring(animatedValue, {
      toValue: 1,
      useNativeDriver: Platform.OS !== 'web',
      tension: 50,
      friction: 7,
    }).start();
  }, [animatedValue]);

  const statusColor = getStatusColor(task.status);
  const statusLabel = getStatusLabel(task.status);
  
  return (
    <Animated.View 
      style={[
        styles.container,
        {
          opacity: animatedValue,
          transform: [
            {
              translateY: animatedValue.interpolate({
                inputRange: [0, 1],
                outputRange: [50, 0]
              })
            }
          ]
        }
      ]}
    >
      {/* Indicateur de statut (barre colorée à gauche) */}
      <View style={[styles.statusIndicator, { backgroundColor: statusColor }]} />
      
      <View style={styles.content}>
        {/* Titre de la tâche */}
        <Text style={styles.title} numberOfLines={2}>
          {task.title}
        </Text>
        
        {/* Informations secondaires */}
        <View style={styles.footer}>
          <View style={[styles.statusBadge, { backgroundColor: statusColor + '20' }]}>
            <Text style={[styles.statusText, { color: statusColor }]}>
              {statusLabel}
            </Text>
          </View>
          
          <Text style={styles.date}>
            {formatDate(task.createdAt)}
          </Text>
        </View>
      </View>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginHorizontal: 16,
    marginVertical: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  statusIndicator: {
    width: 4,
  },
  content: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1F2937',
    marginBottom: 8,
    lineHeight: 22,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  date: {
    fontSize: 12,
    color: '#6B7280',
  },
});

export default React.memo(TaskItem);
