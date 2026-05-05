// src/screens/HomeScreen.js
import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../utils/theme';
import { Ionicons } from '@expo/vector-icons';

const FeatureCard = ({ icon, title, desc, color, onPress }) => {
  const { colors } = useTheme();
  
  return (
    <TouchableOpacity style={[styles.card, { backgroundColor: colors.card }]} onPress={onPress}>
      <View style={[styles.iconContainer, { backgroundColor: color + '20' }]}>
        <Ionicons name={icon} size={32} color={color} />
      </View>
      <Text style={[styles.cardTitle, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.cardDesc, { color: colors.subtext }]}>{desc}</Text>
    </TouchableOpacity>
  );
};

const HomeScreen = ({ navigation }) => {
  const { colors, isDark } = useTheme();

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Fake News Detector</Text>
        <Text style={[styles.subtitle, { color: colors.subtext }]}>
          Protect yourself from misinformation
        </Text>
      </View>

      <View style={styles.cardsContainer}>
        <FeatureCard 
          icon="search" 
          title="Detect News" 
          desc="Analyze any news article instantly"
          color="#3b82f6"
          onPress={() => navigation.navigate('Detector')}
        />
        
        <FeatureCard 
          icon="time" 
          title="History" 
          desc="View past predictions"
          color="#22c55e"
          onPress={() => navigation.navigate('History')}
        />
        
        <FeatureCard 
          icon="shield-checkmark" 
          title="Reliable AI" 
          desc="94.7% accurate model"
          color="#8b5cf6"
          onPress={() => {}}
        />
        
        <FeatureCard 
          icon="moon" 
          title="Dark Mode" 
          desc="Easy on your eyes"
          color="#64748b"
          onPress={() => {}}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { padding: 24, paddingTop: 60 },
  title: { fontSize: 32, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 17 },
  cardsContainer: { padding: 20, gap: 16 },
  card: {
    borderRadius: 20,
    padding: 24,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardTitle: { fontSize: 20, fontWeight: '600', marginBottom: 8 },
  cardDesc: { fontSize: 15, lineHeight: 22 },
});

export default HomeScreen;