import { GoogleGenAI, Type } from "@google/genai";
import { SocialStrategy } from "../types";

export const generateSocialStrategy = async (brandDescription: string, apiKey: string): Promise<SocialStrategy> => {
  const ai = new GoogleGenAI({ apiKey });

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a comprehensive social media strategy for the following brand/product: "${brandDescription}". 
    Include:
    1. A campaign name.
    2. Target audience description.
    3. Key message.
    4. A 15-second video script (dialogue/actions).
    5. Platform-specific strategies (Instagram, TikTok, LinkedIn) with captions and hashtags.
    6. A detailed visual prompt for a high-fidelity video ad that matches the script.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          campaignName: { type: Type.STRING },
          targetAudience: { type: Type.STRING },
          keyMessage: { type: Type.STRING },
          videoScript: { type: Type.STRING },
          platformStrategies: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                platform: { type: Type.STRING },
                caption: { type: Type.STRING },
                hashtags: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["platform", "caption", "hashtags"]
            }
          },
          videoAdPrompt: { type: Type.STRING }
        },
        required: ["campaignName", "targetAudience", "keyMessage", "videoScript", "platformStrategies", "videoAdPrompt"]
      }
    }
  });

  const text = response.text;
  if (!text) throw new Error("Failed to generate strategy.");
  return JSON.parse(text.trim());
};
