
import { GoogleGenAI } from "@google/genai";
import { SkiData } from "../types";

export const analyzePerformance = async (data: SkiData): Promise<string> => {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `
        Analyze this user's skiing performance data and provide a short, encouraging tip in Japanese.
        Distance: ${data.distance}
        Time: ${data.time}
        Max Speed: ${data.maxSpeed}
        Weekly Trend: ${data.growth}
        
        Format: One short sentence of analysis and one tip.
      `,
      config: {
        systemInstruction: "You are an elite professional ski coach who gives concise, motivating feedback in Japanese.",
      }
    });

    return response.text || "さらに滑ってデータを集めましょう！";
  } catch (error) {
    console.error("Gemini Analysis Error:", error);
    return "素晴らしい滑りでした！次回も頑張りましょう。";
  }
};
