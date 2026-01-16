import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Face } from '../../types';
import FaceSticker from './FaceSticker';

interface FilterOverlayProps {
  faces: Face[];
  filterId: string | null;
  screenWidth: number;
  screenHeight: number;
}

export default function FilterOverlay({
  faces,
  filterId,
  screenWidth,
  screenHeight,
}: FilterOverlayProps) {
  if (!filterId || faces.length === 0) {
    return null;
  }

  return (
    <View style={styles.container} pointerEvents="none">
      {faces.map((face, index) => (
        <FaceSticker
          key={index}
          face={face}
          filterId={filterId}
          screenWidth={screenWidth}
          screenHeight={screenHeight}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
  },
});

