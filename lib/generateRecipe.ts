import { GoogleGenAI, Type } from "@google/genai";
import { Recipe } from "/types";

// Initialize Gemini Client
const ai = new GoogleGenAI({
//   apiKey: process.env.EXPO_PUBLIC_GEMINI_API_KEY, // preferred for Expo
 apiKey : "AIzaSyCJpp5gNuzLEQKYtfJD2Tt031TF-RrPa6g",
  
});

export const generateRecipes = async (query: string): Promise<Recipe[]> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: `Generate 5 distinct and creative recipes based on this request: "${query}". 
      Ensure the response is detailed and practical for home cooking.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              name: { type: Type.STRING },
              description: { type: Type.STRING },
              ingredients: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              instructions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
              prepTime: { type: Type.STRING },
              cookTime: { type: Type.STRING },
              calories: { type: Type.INTEGER },
              difficulty: {
                type: Type.STRING,
                enum: ["Easy", "Medium", "Hard"],
              },
              tags: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
              },
            },
            required: [
              "id",
              "name",
              "description",
              "ingredients",
              "instructions",
              "prepTime",
              "calories",
              "difficulty",
            ],
          },
        },
      },
    });

    if (response.text) {
      return JSON.parse(response.text) as Recipe[];
    }

    return [];
  } catch (error) {
    console.error("Failed to generate recipes:", error);
    return [];
  }
};