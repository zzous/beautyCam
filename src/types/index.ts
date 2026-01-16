export interface Face {
  leftEyeOpenProbability?: number;
  rightEyeOpenProbability?: number;
  smilingProbability?: number;
  bounds: {
    origin: { x: number; y: number };
    size: { width: number; height: number };
  };
  landmarks?: Array<{
    type: string;
    position: { x: number; y: number };
  }>;
}

export interface Filter {
  id: string;
  name: string;
  type: 'beauty' | 'sticker' | 'effect';
  icon?: string;
}

export interface BeautySettings {
  skinSmoothing: number; // 0-100
  eyeEnhancement: number; // 0-100
  lipEnhancement: number; // 0-100
  faceSlimming: number; // 0-100
}

