export interface VideoGenerationState {
  status: 'idle' | 'generating' | 'polling' | 'completed' | 'error';
  progress: number;
  videoUrl?: string;
  error?: string;
}

export interface SocialStrategy {
  campaignName: string;
  targetAudience: string;
  keyMessage: string;
  videoScript: string;
  platformStrategies: {
    platform: string;
    caption: string;
    hashtags: string[];
  }[];
  videoAdPrompt: string;
}
