
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export const getLearningAssistance = async (query: string, history: { role: string, parts: { text: string }[] }[]) => {
  try {
    const chat = ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: [
        ...history.map(h => ({ role: h.role === 'user' ? 'user' : 'model', parts: h.parts })),
        { role: 'user', parts: [{ text: query }] }
      ],
      config: {
        systemInstruction: "You are Piku, the official AI learning assistant for Symlex-Learn. You help students with course-related queries, programming concepts, and learning paths. Keep your answers helpful, friendly, and concise. You can speak both English and Bangla. For Bangla, focus on clarity for students.",
      }
    });

    const response = await chat;
    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I'm having trouble connecting right now. Please try again later!";
  }
};
