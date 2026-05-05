// src/components/ResultCard.js
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../utils/theme';
import { Ionicons } from '@expo/vector-icons';

const ResultCard = ({ result }) => {
  const { colors } = useTheme();
  const isReal = result.prediction === 'Real';
  const confidencePercent = Math.round(result.confidence * 100);

  return (
    <View style={[styles.card, { 
      backgroundColor: colors.card,
      borderColor: isReal ? '#22c55e' : '#ef4444',
      borderWidth: 3
    }]}>
      <View style={styles.iconRow}>
        <Ionicons 
          name={isReal ? "checkmark-circle" : "alert-circle"} 
          size={48} 
          color={isReal ? '#22c55e' : '#ef4444'} 
        />
      </View>

      <Text style={[styles.prediction, { color: isReal ? '#22c55e' : '#ef4444' }]}>
        {result.prediction}
      </Text>

      <Text style={styles.confidenceLabel}>Confidence Score</Text>
      <Text style={styles.confidence}>
        {confidencePercent}%
      </Text>

      <Text style={[styles.timestamp, { color: colors.subtext }]}>
        {new Date(result.timestamp).toLocaleString()}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    marginTop: 20,
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  iconRow: { marginBottom: 12 },
  prediction: {
    fontSize: 42,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  confidenceLabel: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 12,
  },
  confidence: {
    fontSize: 36,
    fontWeight: '700',
    color: '#0f172a',
  },
  timestamp: {
    marginTop: 16,
    fontSize: 13,
  },
});

export default ResultCard;