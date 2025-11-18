import * as ImagePicker from 'expo-image-picker';
import { Alert, Platform } from 'react-native';

export interface ImagePickerResult {
  uri: string;
  base64?: string;
}

/**
 * Request permission for media library access
 */
export const requestMediaLibraryPermission = async (): Promise<boolean> => {
  if (Platform.OS !== 'web') {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        '권한 필요',
        '사진을 선택하려면 갤러리 접근 권한이 필요합니다.',
        [{ text: '확인' }]
      );
      return false;
    }
  }
  return true;
};

/**
 * Pick a single image from the library
 */
export const pickSingleImage = async (): Promise<ImagePickerResult | null> => {
  const hasPermission = await requestMediaLibraryPermission();
  if (!hasPermission) return null;

  try {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.7,
      base64: true,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const asset = result.assets[0];
      return {
        uri: asset.uri,
        base64: asset.base64,
      };
    }
  } catch (error) {
    console.error('Error picking image:', error);
    Alert.alert('오류', '이미지를 선택하는 중 오류가 발생했습니다.');
  }

  return null;
};

/**
 * Pick multiple images from the library
 */
export const pickMultipleImages = async (): Promise<ImagePickerResult[]> => {
  const hasPermission = await requestMediaLibraryPermission();
  if (!hasPermission) return [];

  try {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsMultipleSelection: true,
      quality: 0.7,
      base64: false, // For multiple images, we'll use URIs only to save memory
    });

    if (!result.canceled && result.assets) {
      return result.assets.map((asset) => ({
        uri: asset.uri,
        base64: asset.base64,
      }));
    }
  } catch (error) {
    console.error('Error picking multiple images:', error);
    Alert.alert('오류', '이미지를 선택하는 중 오류가 발생했습니다.');
  }

  return [];
};

/**
 * Request camera permissions
 */
export const requestCameraPermission = async (): Promise<boolean> => {
  if (Platform.OS !== 'web') {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        '권한 필요',
        '사진을 촬영하려면 카메라 접근 권한이 필요합니다.',
        [{ text: '확인' }]
      );
      return false;
    }
  }
  return true;
};

/**
 * Take a photo using the camera
 */
export const takePhoto = async (): Promise<ImagePickerResult | null> => {
  const hasPermission = await requestCameraPermission();
  if (!hasPermission) return null;

  try {
    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [3, 4],
      quality: 0.7,
      base64: true,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      const asset = result.assets[0];
      return {
        uri: asset.uri,
        base64: asset.base64,
      };
    }
  } catch (error) {
    console.error('Error taking photo:', error);
    Alert.alert('오류', '사진을 촬영하는 중 오류가 발생했습니다.');
  }

  return null;
};
