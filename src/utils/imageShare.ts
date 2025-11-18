import * as Sharing from 'expo-sharing';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import { Alert, Platform } from 'react-native';
import { captureRef } from 'react-native-view-shot';

/**
 * 미디어 라이브러리 권한 요청
 */
export const requestMediaLibraryPermission = async (): Promise<boolean> => {
  if (Platform.OS !== 'web') {
    const { status } = await MediaLibrary.requestPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert(
        '권한 필요',
        '독서카드를 저장하려면 갤러리 접근 권한이 필요합니다.',
        [{ text: '확인' }]
      );
      return false;
    }
  }
  return true;
};

/**
 * View를 이미지로 캡처
 */
export const captureViewAsImage = async (
  viewRef: any,
  format: 'jpg' | 'png' = 'png',
  quality: number = 1.0
): Promise<string> => {
  try {
    const uri = await captureRef(viewRef, {
      format,
      quality,
      result: 'tmpfile',
    });
    return uri;
  } catch (error) {
    console.error('View 캡처 오류:', error);
    Alert.alert('오류', '이미지 생성에 실패했습니다.');
    throw error;
  }
};

/**
 * 이미지를 갤러리에 저장
 */
export const saveImageToGallery = async (imageUri: string): Promise<boolean> => {
  try {
    const hasPermission = await requestMediaLibraryPermission();
    if (!hasPermission) return false;

    // 임시 파일인 경우 영구 위치로 복사
    const filename = `ddobook_${Date.now()}.png`;
    const destination = `${FileSystem.documentDirectory}${filename}`;

    await FileSystem.copyAsync({
      from: imageUri,
      to: destination,
    });

    // 갤러리에 저장
    const asset = await MediaLibrary.createAssetAsync(destination);
    await MediaLibrary.createAlbumAsync('또북', asset, false);

    Alert.alert('성공', '독서카드가 갤러리에 저장되었습니다.');
    return true;
  } catch (error) {
    console.error('갤러리 저장 오류:', error);
    Alert.alert('오류', '갤러리에 저장하는 중 오류가 발생했습니다.');
    return false;
  }
};

/**
 * 이미지 공유
 */
export const shareImage = async (imageUri: string): Promise<void> => {
  try {
    const isAvailable = await Sharing.isAvailableAsync();
    if (!isAvailable) {
      Alert.alert('알림', '이 기기에서는 공유 기능을 사용할 수 없습니다.');
      return;
    }

    await Sharing.shareAsync(imageUri, {
      mimeType: 'image/png',
      dialogTitle: '독서카드 공유',
    });
  } catch (error) {
    console.error('공유 오류:', error);
    Alert.alert('오류', '공유하는 중 오류가 발생했습니다.');
  }
};

/**
 * View를 캡처하고 갤러리에 저장
 */
export const captureAndSaveToGallery = async (
  viewRef: any,
  format: 'jpg' | 'png' = 'png'
): Promise<boolean> => {
  try {
    const imageUri = await captureViewAsImage(viewRef, format);
    return await saveImageToGallery(imageUri);
  } catch (error) {
    console.error('캡처 및 저장 오류:', error);
    return false;
  }
};

/**
 * View를 캡처하고 공유
 */
export const captureAndShare = async (
  viewRef: any,
  format: 'jpg' | 'png' = 'png'
): Promise<void> => {
  try {
    const imageUri = await captureViewAsImage(viewRef, format);
    await shareImage(imageUri);
  } catch (error) {
    console.error('캡처 및 공유 오류:', error);
  }
};
