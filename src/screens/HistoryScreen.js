// src/screens/HistoryScreen.js
import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, FlatList, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';   // ← Important
import { useTheme } from '../utils/theme';
import HistoryItem from '../components/HistoryItem';
import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = '@FakeNewsHistory';

const HistoryScreen = () => {
  const { colors } = useTheme();
  const [history, setHistory] = useState([]);

  // Refresh history when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadHistory();
    }, [])
  );

  const loadHistory = async () => {
    try {
      const data = await AsyncStorage.getItem(HISTORY_KEY);
      setHistory(data ? JSON.parse(data) : []);
    } catch (error) {
      console.error("Failed to load history:", error);
    }
  };

  const handleDelete = async (id) => {
    Alert.alert("Delete", "Delete this prediction permanently?", [
      { text: "Cancel", style: "cancel" },
      { 
        text: "Delete", 
        style: "destructive",
        onPress: async () => {
          const updated = history.filter(item => item.id !== id);
          setHistory(updated);
          await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
        }
      }
    ]);
  };

  const handleClearAll = () => {
    Alert.alert("Clear All", "Delete entire history permanently?", [
      { text: "Cancel", style: "cancel" },
      { 
        text: "Clear All", 
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.removeItem(HISTORY_KEY);
          setHistory([]);
        }
      }
    ]);
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>Prediction History</Text>
        {history.length > 0 && (
          <TouchableOpacity onPress={handleClearAll}>
            <Text style={styles.clearText}>Clear All</Text>
          </TouchableOpacity>
        )}
      </View>

      {history.length === 0 ? (
        <View style={styles.emptyContainer}>
          <Text style={[styles.emptyText, { color: colors.subtext }]}>No predictions yet</Text>
          <Text style={[styles.emptySub, { color: colors.subtext }]}>Your analyzed news will appear here</Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <HistoryItem item={item} onDelete={handleDelete} />
          )}
          contentContainerStyle={styles.list}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
  },
  title: { fontSize: 26, fontWeight: 'bold' },
  clearText: { color: '#ef4444', fontWeight: '600' },
  list: { padding: 16 },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  emptyText: { fontSize: 22, fontWeight: '600', marginBottom: 8 },
  emptySub: { fontSize: 16, textAlign: 'center' },
});

export default HistoryScreen;