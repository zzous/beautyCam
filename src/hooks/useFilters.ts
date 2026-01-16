import { useState, useCallback } from 'react';
import { Filter, BeautySettings } from '../types';
import { ALL_FILTERS } from '../constants/filters';

const DEFAULT_BEAUTY_SETTINGS: BeautySettings = {
  skinSmoothing: 50,
  eyeEnhancement: 50,
  lipEnhancement: 50,
  faceSlimming: 0,
};

export function useFilters() {
  const [selectedFilter, setSelectedFilter] = useState<Filter | null>(null);
  const [beautySettings, setBeautySettings] = useState<BeautySettings>(DEFAULT_BEAUTY_SETTINGS);

  const selectFilter = useCallback((filter: Filter | null) => {
    setSelectedFilter(filter);
  }, []);

  const updateBeautySetting = useCallback((
    key: keyof BeautySettings,
    value: number
  ) => {
    setBeautySettings(prev => ({
      ...prev,
      [key]: Math.max(0, Math.min(100, value)),
    }));
  }, []);

  const resetBeautySettings = useCallback(() => {
    setBeautySettings(DEFAULT_BEAUTY_SETTINGS);
  }, []);

  return {
    selectedFilter,
    selectFilter,
    beautySettings,
    updateBeautySetting,
    resetBeautySettings,
    availableFilters: ALL_FILTERS,
  };
}

