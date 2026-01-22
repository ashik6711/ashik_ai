import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize specific Gemini model for chat interactions
export const generateChatResponse = async (history: string[], userMessage: string): Promise<string> => {
  if (!apiKey) {
    return "System Offline: API Key missing. Please configure environment.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    
    // Construct a context-aware prompt
    const systemInstruction = `
      You are an AI assistant for Ashik's portfolio website. 
      Ashik is a world-class Senior Frontend React Engineer.
      Your goal is to answer visitor questions about Ashik's skills, experience, and availability professionally but with a futuristic, sci-fi persona (like a friendly droid).
      
      Ashik's Core Skills: React, TypeScript, Tailwind, Three.js, Node.js, AI Integration.
      Ashik's Style: Clean, Modern, Performant.
      
      Keep responses concise (under 50 words) and helpful.
    `;

    const prompt = `
      ${systemInstruction}
      
      Conversation History:
      ${history.join('\n')}
      
      Visitor: ${userMessage}
      Droid Assistant:
    `;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
    });

    return response.text || "Processing error. Please retry.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "Communication link unstable. Try again later.";
  }
};
