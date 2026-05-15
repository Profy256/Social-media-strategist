import { GoogleGenAI } from "@google/genai";

export const generateVideoAd = async (prompt: string, apiKey: string, onProgress: (progress: number) => void) => {
  const ai = new GoogleGenAI({ apiKey });

  let operation = await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    config: {
      numberOfVideos: 1,
      resolution: '1080p',
      aspectRatio: '16:9'
    }
  });

  let progress = 0;
  while (!operation.done) {
    progress = Math.min(progress + 5, 95);
    onProgress(progress);
    await new Promise(resolve => setTimeout(resolve, 10000));
    operation = await ai.operations.getVideosOperation({ operation: operation });
  }

  onProgress(100);
  const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
  
  if (!downloadLink) {
    throw new Error("Video generation failed: No download link returned.");
  }

  return downloadLink; // In mobile, we can just return the URI and use it in Video component
};
