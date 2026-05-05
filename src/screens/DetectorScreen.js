// src/screens/DetectorScreen.js
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, ActivityIndicator, Alert, StyleSheet } from 'react-native';
import { useTheme } from '../utils/theme';
import ResultCard from '../components/ResultCard';
import { predictNews } from '../services/api';
import { savePrediction } from '../utils/storage';

const DetectorScreen = () => {
  const { colors } = useTheme();
  const [text, setText] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = async () => {
    if (text.trim().length < 30) {
      Alert.alert("Too Short", "Please enter a proper news article (at least 30 characters).");
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const data = await predictNews(text);   // ← Only one 'data'
      
      console.log("🔍 Full API Response:", data);

      const predictionData = {
        id: Date.now().toString(),
        text: text.trim().substring(0, 180) + (text.length > 180 ? "..." : ""),
        prediction: data.prediction || "Unknown",
        confidence: data.confidence || 0.85,
        timestamp: new Date().toISOString(),
      };

      await savePrediction(predictionData);
      setResult(predictionData);

      Alert.alert(
        "Prediction Complete",
        `${predictionData.prediction} News\nConfidence: ${Math.round(predictionData.confidence * 100)}%`
      );

    } catch (error) {
      Alert.alert("Error", error.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: colors.text }]}>News Detector</Text>
      <Text style={[styles.subtitle, { color: colors.subtext }]}>Enter news content below</Text>

      <TextInput
        style={[styles.input, { backgroundColor: colors.card, color: colors.text, borderColor: colors.border }]}
        multiline
        numberOfLines={12}
        placeholder="Paste or type the news article here..."
        placeholderTextColor={colors.subtext}
        value={text}
        onChangeText={setText}
      />

      <TouchableOpacity style={styles.analyzeButton} onPress={handleAnalyze} disabled={loading}>
        {loading ? (
          <ActivityIndicator color="white" size="large" />
        ) : (
          <Text style={styles.buttonText}>Analyze News</Text>
        )}
      </TouchableOpacity>

      {result && <ResultCard result={result} />}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { fontSize: 16, marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderRadius: 16,
    padding: 18,
    minHeight: 260,
    fontSize: 16,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  analyzeButton: {
    backgroundColor: '#3b82f6',
    padding: 18,
    borderRadius: 16,
    alignItems: 'center',
  },
  buttonText: { color: 'white', fontSize: 18, fontWeight: '600' },
});

export default DetectorScreen;