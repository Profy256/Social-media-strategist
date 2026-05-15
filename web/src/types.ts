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

export interface HistoricalScene {
  id: number;
  title: string;
  year: string;
  description: string;
}

export const HISTORICAL_SCENES: HistoricalScene[] = [
  { id: 1, title: "The Sea of Darkness", year: "1492", description: "A stylized 3D wooden caravel sails across a flat map towards a hidden North America." },
  { id: 2, title: "Conquest and 'Useless' Land", year: "1500s", description: "Spanish conquistadors in South America with gold icons, while North America is stamped as 'Useless Land'." },
  { id: 3, title: "The Ink Wash Clash", year: "1750s", description: "Red British ink spreads along the East Coast, clashing with blue French ink in the center." },
  { id: 4, title: "The Louisiana Flip", year: "1803", description: "Napoleon signs a glowing document, and the Louisiana territory flips from French Blue to American White." },
  { id: 5, title: "Expansion and Fracture", year: "1800s", description: "Wagons move west, gold in California, and the map tears in half before stitching back together." },
  { id: 6, title: "Global Reach", year: "1914", description: "The US Navy fleet passes through a glowing Panama Canal." },
];
