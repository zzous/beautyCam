import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Text,
  Dimensions,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Camera } from 'react-native-vision-camera';
import { useCamera } from '../hooks/useCamera';
import { useFaceDetection } from '../hooks/useFaceDetection';
import { useFilters } from '../hooks/useFilters';
import FilterOverlay from '../components/Camera/FilterOverlay';
import FilterSelector from '../components/FilterSelector/FilterSelector';
import { savePhoto } from '../utils/imageProcessing';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

export default function CameraScreen() {
  const {
    device,
    camera,
    isActive,
    setIsActive,
    toggleCamera,
    takePhoto,
    hasPermission,
  } = useCamera();

  const { faces, frameProcessor } = useFaceDetection();
  const {
    selectedFilter,
    selectFilter,
    beautySettings,
    availableFilters,
  } = useFilters();

  const [isCapturing, setIsCapturing] = useState(false);
  const [showFilters, setShowFilters] = useState(true);

  useEffect(() => {
    if (!hasPermission) {
      Alert.alert(
        '카메라 권한 필요',
        '이 앱은 카메라 권한이 필요합니다.',
        [{ text: '확인' }]
      );
    }
  }, [hasPermission]);

  const handleCapture = async () => {
    if (!camera.current || isCapturing) return;

    setIsCapturing(true);
    try {
      const photo = await takePhoto();
      if (photo) {
        // 사진 저장
        await savePhoto(photo.path);
        Alert.alert('성공', '사진이 저장되었습니다.');
      }
    } catch (error) {
      console.error('Capture error:', error);
      Alert.alert('오류', '사진 촬영에 실패했습니다.');
    } finally {
      setIsCapturing(false);
    }
  };

  if (!device || !hasPermission) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color="#fff" />
        <Text style={styles.loadingText}>카메라 권한을 확인하는 중...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        ref={camera}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={isActive}
        photo={true}
        frameProcessor={frameProcessor}
      />

      {/* 얼굴 인식 기반 필터 오버레이 */}
      <FilterOverlay
        faces={faces}
        filterId={selectedFilter?.id || null}
        screenWidth={SCREEN_WIDTH}
        screenHeight={SCREEN_HEIGHT}
      />

      {/* 상단 컨트롤 */}
      <View style={styles.topControls}>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={toggleCamera}
        >
          <Text style={styles.controlButtonText}>🔄</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={() => setShowFilters(!showFilters)}
        >
          <Text style={styles.controlButtonText}>
            {showFilters ? '👁️' : '👁️‍🗨️'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* 필터 선택 UI */}
      {showFilters && (
        <View style={styles.filterContainer}>
          <FilterSelector
            selectedFilter={selectedFilter}
            onSelectFilter={selectFilter}
          />
        </View>
      )}

      {/* 하단 컨트롤 */}
      <View style={styles.bottomControls}>
        <View style={styles.captureButtonContainer}>
          <TouchableOpacity
            style={[styles.captureButton, isCapturing && styles.captureButtonDisabled]}
            onPress={handleCapture}
            disabled={isCapturing}
          >
            {isCapturing ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <View style={styles.captureButtonInner} />
            )}
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingText: {
    color: '#fff',
    marginTop: 16,
    fontSize: 16,
  },
  topControls: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    zIndex: 10,
  },
  controlButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  controlButtonText: {
    fontSize: 24,
  },
  filterContainer: {
    position: 'absolute',
    bottom: 100,
    left: 0,
    right: 0,
    zIndex: 10,
  },
  bottomControls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  captureButtonContainer: {
    width: 80,
    height: 80,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureButton: {
    width: 70,
    height: 70,
    borderRadius: 35,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 4,
    borderColor: 'rgba(255, 255, 255, 0.5)',
  },
  captureButtonDisabled: {
    opacity: 0.5,
  },
  captureButtonInner: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#fff',
  },
});

