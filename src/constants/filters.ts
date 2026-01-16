import { Filter } from '../types';

export const BEAUTY_FILTERS: Filter[] = [
  { id: 'natural', name: '자연스러운', type: 'beauty' },
  { id: 'glow', name: '글로우', type: 'beauty' },
  { id: 'matte', name: '매트', type: 'beauty' },
];

export const STICKER_FILTERS: Filter[] = [
  { id: 'cat-ears', name: '고양이 귀', type: 'sticker' },
  { id: 'glasses', name: '안경', type: 'sticker' },
  { id: 'crown', name: '왕관', type: 'sticker' },
];

export const EFFECT_FILTERS: Filter[] = [
  { id: 'vintage', name: '빈티지', type: 'effect' },
  { id: 'warm', name: '따뜻한', type: 'effect' },
  { id: 'cool', name: '시원한', type: 'effect' },
];

export const ALL_FILTERS: Filter[] = [
  ...BEAUTY_FILTERS,
  ...STICKER_FILTERS,
  ...EFFECT_FILTERS,
];

