import { GoogleGenAI, Type } from "@google/genai";
import { DictionaryEntry } from "../data/dictionary";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const dictionarySchema = {
  type: Type.OBJECT,
  properties: {
    kn: { type: Type.STRING, description: "Kannada word" },
    en: { type: Type.STRING, description: "English translation" },
    hi: { type: Type.STRING, description: "Hindi translation" },
    category: { type: Type.STRING, description: "Grammar category (e.g., Noun, Verb)" },
    examples: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          kn: { type: Type.STRING, description: "Example sentence in Kannada" },
          en: { type: Type.STRING, description: "Example sentence in English" },
          hi: { type: Type.STRING, description: "Example sentence in Hindi" }
        },
        required: ["kn", "en", "hi"]
      }
    }
  },
  required: ["kn", "en", "hi", "category", "examples"]
};

export const getSmartTranslation = async (query: string): Promise<DictionaryEntry | null> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Provide a detailed dictionary entry for the word: "${query}". It could be in English or Kannada. Provide translations in Kannada, English, and Hindi.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: dictionarySchema
      }
    });

    const data = JSON.parse(response.text);
    return data as DictionaryEntry;
  } catch (error) {
    console.error("Gemini dictionary lookup failed:", error);
    return null;
  }
};
