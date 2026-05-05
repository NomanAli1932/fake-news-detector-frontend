// src/services/api.js
const API_BASE_URL = "https://fake-news-detector-api-production-afa2.up.railway.app";   // ← Put your Render URL here

export const predictNews = async (text) => {
  try {
    const response = await fetch(`${API_BASE_URL}/predict`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: text.trim() }),
    });

    if (!response.ok) {
      throw new Error(`Server Error: ${response.status}`);
    }

    return response.json();
  } catch (error) {
    throw new Error("Cannot connect to server. Please try again later.");
  }
};