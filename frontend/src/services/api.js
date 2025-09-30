// services/api.js
const API_URL = "http://127.0.0.1:8000/ask";

export async function askQuestion(question) {
  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question }),
    });
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("API Error:", error);
    return { answer: "❌ Failed to get answer.", chart: null };
  }
}
