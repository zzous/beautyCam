import React from 'react';
import { View, StyleSheet, Image } from 'react-native';
import { Face } from '../../types';

interface FaceStickerProps {
  face: Face;
  filterId: string;
  screenWidth: number;
  screenHeight: number;
}

export default function FaceSticker({
  face,
  filterId,
  screenWidth,
  screenHeight,
}: FaceStickerProps) {
  const { bounds } = face;
  
  // 얼굴 위치 계산 (카메라 좌표를 화면 좌표로 변환)
  const faceX = bounds.origin.x * screenWidth;
  const faceY = bounds.origin.y * screenHeight;
  const faceWidth = bounds.size.width * screenWidth;
  const faceHeight = bounds.size.height * screenHeight;

  // 필터별 스티커 위치 계산
  const getStickerStyle = () => {
    switch (filterId) {
      case 'cat-ears':
        return {
          position: 'absolute' as const,
          left: faceX - faceWidth * 0.2,
          top: faceY - faceHeight * 0.3,
          width: faceWidth * 1.4,
          height: faceHeight * 0.4,
        };
      case 'glasses':
        return {
          position: 'absolute' as const,
          left: faceX,
          top: faceY + faceHeight * 0.2,
          width: faceWidth,
          height: faceHeight * 0.3,
        };
      case 'crown':
        return {
          position: 'absolute' as const,
          left: faceX - faceWidth * 0.1,
          top: faceY - faceHeight * 0.5,
          width: faceWidth * 1.2,
          height: faceHeight * 0.5,
        };
      default:
        return null;
    }
  };

  const stickerStyle = getStickerStyle();
  
  if (!stickerStyle) {
    return null;
  }

  // 실제 스티커 이미지는 assets에 추가해야 함
  // 여기서는 placeholder로 View를 사용
  return (
    <View style={[styles.sticker, stickerStyle]}>
      {/* TODO: 실제 스티커 이미지로 교체 */}
      <View style={styles.placeholder} />
    </View>
  );
}

const styles = StyleSheet.create({
  sticker: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholder: {
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
    borderRadius: 10,
  },
});

