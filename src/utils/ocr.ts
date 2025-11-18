import { createWorker } from 'tesseract.js';
import * as ImageManipulator from 'expo-image-manipulator';
import { Alert } from 'react-native';

/**
 * OCR을 사용하여 이미지에서 텍스트 추출
 */
export const extractTextFromImage = async (imageUri: string): Promise<string> => {
  try {
    // 이미지 전처리 - 인식률 향상을 위해
    const manipResult = await ImageManipulator.manipulateAsync(
      imageUri,
      [
        { resize: { width: 1000 } }, // 크기 조정
      ],
      {
        compress: 0.9,
        format: ImageManipulator.SaveFormat.JPEG,
        base64: true,
      }
    );

    // Tesseract Worker 생성
    const worker = await createWorker('kor', 1, {
      logger: (m) => {
        if (m.status === 'recognizing text') {
          console.log(`OCR 진행률: ${Math.round(m.progress * 100)}%`);
        }
      },
    });

    // OCR 실행
    const {
      data: { text },
    } = await worker.recognize(manipResult.uri);

    // Worker 종료
    await worker.terminate();

    // 텍스트 정제
    const cleanedText = text
      .trim()
      .replace(/\s+/g, ' ') // 여러 공백을 하나로
      .replace(/\n{3,}/g, '\n\n'); // 과도한 줄바꿈 제거

    return cleanedText;
  } catch (error) {
    console.error('OCR 오류:', error);
    Alert.alert('오류', '텍스트 인식에 실패했습니다. 다시 시도해주세요.');
    throw error;
  }
};

/**
 * OCR 진행 상태와 함께 텍스트 추출 (콜백 버전)
 */
export const extractTextWithProgress = async (
  imageUri: string,
  onProgress?: (progress: number) => void
): Promise<string> => {
  try {
    const manipResult = await ImageManipulator.manipulateAsync(
      imageUri,
      [{ resize: { width: 1000 } }],
      {
        compress: 0.9,
        format: ImageManipulator.SaveFormat.JPEG,
        base64: true,
      }
    );

    const worker = await createWorker('kor', 1, {
      logger: (m) => {
        if (m.status === 'recognizing text' && onProgress) {
          onProgress(m.progress);
        }
      },
    });

    const {
      data: { text },
    } = await worker.recognize(manipResult.uri);

    await worker.terminate();

    const cleanedText = text
      .trim()
      .replace(/\s+/g, ' ')
      .replace(/\n{3,}/g, '\n\n');

    return cleanedText;
  } catch (error) {
    console.error('OCR 오류:', error);
    throw error;
  }
};

/**
 * 여러 이미지에서 텍스트 추출
 */
export const extractTextFromMultipleImages = async (
  imageUris: string[]
): Promise<string[]> => {
  const results: string[] = [];

  for (const uri of imageUris) {
    try {
      const text = await extractTextFromImage(uri);
      results.push(text);
    } catch (error) {
      console.error(`이미지 ${uri} 처리 실패:`, error);
      results.push('');
    }
  }

  return results;
};
