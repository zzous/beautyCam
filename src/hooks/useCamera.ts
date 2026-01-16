import { useState, useEffect, useRef } from 'react';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';

export function useCamera() {
  const [isActive, setIsActive] = useState(true);
  const [facing, setFacing] = useState<'front' | 'back'>('front');
  const camera = useRef<Camera>(null);
  
  const { hasPermission, requestPermission } = useCameraPermission();
  const device = useCameraDevice(facing);

  useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);

  const toggleCamera = () => {
    setFacing(prev => prev === 'front' ? 'back' : 'front');
  };

  const takePhoto = async () => {
    if (!camera.current) return null;
    
    try {
      const photo = await camera.current.takePhoto({
        qualityPrioritization: 'speed',
        flash: 'off',
      });
      return photo;
    } catch (error) {
      console.error('Failed to take photo:', error);
      return null;
    }
  };

  return {
    device,
    camera,
    isActive,
    setIsActive,
    facing,
    toggleCamera,
    takePhoto,
    hasPermission,
  };
}

