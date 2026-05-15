"use server";

import { GoogleGenAI, Type } from "@google/genai";
import { SocialStrategy } from "@/types";

import { prisma } from "@/lib/prisma";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export async function generateSocialStrategyAction(brandDescription: string): Promise<SocialStrategy> {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash-exp",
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
  const strategyData = JSON.parse(text.trim());

  // Save to database
  const savedStrategy = await prisma.strategy.create({
    data: {
      ...strategyData,
      brandDescription,
      platforms: {
        create: strategyData.platformStrategies.map((p: any) => ({
          platform: p.platform,
          caption: p.caption,
          hashtags: p.hashtags,
        })),
      },
      video: {
        create: {
          status: "idle",
          progress: 0,
        },
      },
    },
    include: {
      platforms: true,
      video: true,
    },
  });

  return savedStrategy as any;
}

export async function startVideoGenerationAction(prompt: string) {
  // Video generation might take long, so we might need a different approach for real-time progress in Server Actions
  // For now, let's keep it simple or use a route handler for polling
  
  const response = await ai.models.generateVideos({
    model: 'veo-1.0-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '1080p',
      aspectRatio: '16:9'
    }
  });

  return response;
}
