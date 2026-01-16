import { BeautySettings } from '../types';

export function applySkinSmoothing(value: number): number {
  // 피부 보정 강도 (0-100 -> 0-1.0)
  return value / 100;
}

export function applyEyeEnhancement(value: number): number {
  // 눈 강조 강도
  return value / 100;
}

export function applyLipEnhancement(value: number): number {
  // 입술 강조 강도
  return value / 100;
}

export function applyFaceSlimming(value: number): number {
  // 얼굴 슬리밍 강도 (-0.1 ~ 0.1)
  return (value - 50) / 500;
}

export function calculateFilterIntensity(settings: BeautySettings) {
  return {
    skinSmoothing: applySkinSmoothing(settings.skinSmoothing),
    eyeEnhancement: applyEyeEnhancement(settings.eyeEnhancement),
    lipEnhancement: applyLipEnhancement(settings.lipEnhancement),
    faceSlimming: applyFaceSlimming(settings.faceSlimming),
  };
}

