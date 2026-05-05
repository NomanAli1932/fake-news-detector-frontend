// src/components/HistoryItem.js
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../utils/theme';
import { Ionicons } from '@expo/vector-icons';

const HistoryItem = ({ item, onDelete }) => {
  const { colors } = useTheme();
  const isReal = item.prediction === 'Real';
  const confidencePercent = Math.round(item.confidence * 100);

  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <View style={styles.content}>
        <Text style={[styles.text, { color: colors.text }]} numberOfLines={3}>
          {item.text}
        </Text>
        
        <View style={styles.meta}>
          <Text style={[styles.date, { color: colors.subtext }]}>
            {new Date(item.timestamp).toLocaleDateString()} • {new Date(item.timestamp).toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})}
          </Text>
          
          <View style={[styles.badge, { 
            backgroundColor: isReal ? '#22c55e' : '#ef4444' 
          }]}>
            <Text style={styles.badgeText}>{item.prediction} • {confidencePercent}%</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity onPress={() => onDelete(item.id)} style={styles.deleteBtn}>
        <Ionicons name="trash-outline" size={22} color="#ef4444" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 16,
    marginBottom: 12,
  },
  content: { flex: 1 },
  text: { fontSize: 15, lineHeight: 22, marginBottom: 10 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  date: { fontSize: 13 },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
  },
  badgeText: { color: 'white', fontWeight: '600', fontSize: 13 },
  deleteBtn: {
    padding: 8,
    justifyContent: 'center',
  },
});

export default HistoryItem;