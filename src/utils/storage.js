// src/utils/storage.js
import AsyncStorage from '@react-native-async-storage/async-storage';

const HISTORY_KEY = '@FakeNewsHistory';

export const savePrediction = async (prediction) => {
  try {
    const history = await getHistory();
    
    const newHistory = [prediction, ...history].slice(0, 50); // Keep latest 50

    await AsyncStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    console.log("✅ Saved to History:", prediction.prediction);
    return newHistory;
  } catch (error) {
    console.error("❌ Failed to save history:", error);
    throw error;
  }
};

export const getHistory = async () => {
  try {
    const history = await AsyncStorage.getItem(HISTORY_KEY);
    return history ? JSON.parse(history) : [];
  } catch (error) {
    console.error("❌ Failed to load history:", error);
    return [];
  }
};

export const clearHistory = async () => {
  try {
    await AsyncStorage.removeItem(HISTORY_KEY);
    console.log("✅ History cleared");
    return [];
  } catch (error) {
    console.error("❌ Failed to clear history:", error);
    throw error;
  }
};