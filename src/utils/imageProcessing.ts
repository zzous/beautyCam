import RNFS from 'react-native-fs';
import CameraRoll from '@react-native-community/cameraroll';

export async function savePhoto(photoPath: string): Promise<string | null> {
  try {
    // 사진을 갤러리에 저장
    const result = await CameraRoll.save(photoPath, {
      type: 'photo',
      album: 'BeautyCam',
    });
    return result;
  } catch (error) {
    console.error('Failed to save photo:', error);
    throw error;
  }
}

export async function sharePhoto(photoPath: string): Promise<void> {
  try {
    const Share = require('react-native-share').default;
    await Share.open({
      url: `file://${photoPath}`,
      type: 'image/jpeg',
    });
  } catch (error) {
    console.error('Failed to share photo:', error);
    throw error;
  }
}

