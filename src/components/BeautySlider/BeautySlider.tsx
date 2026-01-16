import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Slider from '@react-native-community/slider';
import { BeautySettings } from '../../types';

interface BeautySliderProps {
  settings: BeautySettings;
  onUpdate: (key: keyof BeautySettings, value: number) => void;
}

export default function BeautySlider({ settings, onUpdate }: BeautySliderProps) {
  const sliders = [
    { key: 'skinSmoothing' as const, label: '피부 보정', emoji: '✨' },
    { key: 'eyeEnhancement' as const, label: '눈 강조', emoji: '👁️' },
    { key: 'lipEnhancement' as const, label: '입술 강조', emoji: '💋' },
    { key: 'faceSlimming' as const, label: '얼굴 슬리밍', emoji: '😊' },
  ];

  return (
    <View style={styles.container}>
      {sliders.map(({ key, label, emoji }) => (
        <View key={key} style={styles.sliderItem}>
          <View style={styles.labelContainer}>
            <Text style={styles.emoji}>{emoji}</Text>
            <Text style={styles.label}>{label}</Text>
            <Text style={styles.value}>{settings[key]}</Text>
          </View>
          <Slider
            style={styles.slider}
            minimumValue={0}
            maximumValue={100}
            value={settings[key]}
            onValueChange={(value) => onUpdate(key, value)}
            minimumTrackTintColor="#fff"
            maximumTrackTintColor="rgba(255, 255, 255, 0.3)"
            thumbTintColor="#fff"
          />
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    padding: 16,
  },
  sliderItem: {
    marginBottom: 16,
  },
  labelContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  emoji: {
    fontSize: 20,
    marginRight: 8,
  },
  label: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '500',
    flex: 1,
  },
  value: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    minWidth: 40,
    textAlign: 'right',
  },
  slider: {
    width: '100%',
    height: 40,
  },
});

