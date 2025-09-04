import { GoogleGenAI } from "@google/genai";

// FIX: Per coding guidelines, initialize directly from process.env.API_KEY
// and assume it is always present.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function getFactForYear(year: number): Promise<string> {
  try {
    const prompt = `Tell me a fun, interesting, or significant event that happened in the year ${year}. Keep it concise, engaging, and suitable for a general audience. One short paragraph.`;

    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt
    });

    return response.text;
  } catch (error) {
    console.error("Error fetching fact from Gemini API:", error);
    throw new Error("Failed to generate fact.");
  }
}
