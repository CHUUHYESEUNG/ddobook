import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { QuoteCard } from '../components/QuoteCard';
import { Quote, QuoteTemplate, QuoteCustomization } from '../types/book';
import { extractTextWithProgress } from '../utils/ocr';
import { captureAndSaveToGallery, captureAndShare } from '../utils/imageShare';
import { useBooksStore } from '../store/useBooksStore';

export const CreateQuoteCardScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const cardRef = useRef<View>(null);

  const bookId = params.bookId as string;
  const imageUri = params.imageUri as string;
  const quoteId = params.quoteId as string | undefined;

  const { getBookById, addQuoteToBook, updateQuote } = useBooksStore();
  const book = bookId ? getBookById(bookId) : null;

  const [isLoadingOCR, setIsLoadingOCR] = useState(false);
  const [ocrProgress, setOcrProgress] = useState(0);
  const [text, setText] = useState('');
  const [selectedTemplate, setSelectedTemplate] = useState<QuoteTemplate>('minimal');
  const [customization, setCustomization] = useState<QuoteCustomization>({
    includeBookInfo: true,
    fontSize: 18,
    textColor: '#1F2937',
    backgroundColor: '#FFFFFF',
  });

  const templates: { id: QuoteTemplate; name: string; icon: string }[] = [
    { id: 'minimal', name: '미니멀', icon: '◻️' },
    { id: 'vintage', name: '빈티지', icon: '📜' },
    { id: 'modern', name: '모던', icon: '⚡' },
    { id: 'instagram', name: '인스타', icon: '📸' },
  ];

  useEffect(() => {
    if (quoteId && book) {
      // 편집 모드: 기존 인용구 불러오기
      const existingQuote = book.quotes?.find((q) => q.id === quoteId);
      if (existingQuote) {
        setText(existingQuote.text);
        setSelectedTemplate(existingQuote.template);
        setCustomization(existingQuote.customization || customization);
      }
    } else if (imageUri) {
      // 새로 생성: OCR 실행
      performOCR();
    }
  }, []);

  const performOCR = async () => {
    setIsLoadingOCR(true);
    try {
      const extractedText = await extractTextWithProgress(imageUri, (progress) => {
        setOcrProgress(progress);
      });
      setText(extractedText);
    } catch (error) {
      Alert.alert('알림', '텍스트를 인식하지 못했습니다. 직접 입력해주세요.');
    } finally {
      setIsLoadingOCR(false);
    }
  };

  const handleSave = async () => {
    if (!text.trim()) {
      Alert.alert('알림', '텍스트를 입력해주세요.');
      return;
    }

    if (!book) {
      Alert.alert('오류', '책 정보를 찾을 수 없습니다.');
      return;
    }

    try {
      // ViewShot으로 카드 이미지 생성은 저장 시점에
      const quote: Quote = {
        id: quoteId || Date.now().toString(),
        bookId: book.id,
        text: text.trim(),
        originalImage: imageUri,
        template: selectedTemplate,
        customization,
        createdAt: quoteId ? book.quotes?.find((q) => q.id === quoteId)?.createdAt || new Date().toISOString() : new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      if (quoteId) {
        await updateQuote(book.id, quote);
        Alert.alert('성공', '독서카드가 수정되었습니다.', [
          { text: '확인', onPress: () => router.back() },
        ]);
      } else {
        await addQuoteToBook(book.id, quote);
        Alert.alert('성공', '독서카드가 저장되었습니다.', [
          { text: '확인', onPress: () => router.back() },
        ]);
      }
    } catch (error) {
      Alert.alert('오류', '저장하는 중 오류가 발생했습니다.');
    }
  };

  const handleSaveImage = async () => {
    if (!cardRef.current) return;
    await captureAndSaveToGallery(cardRef.current, 'png');
  };

  const handleShareImage = async () => {
    if (!cardRef.current) return;
    await captureAndShare(cardRef.current, 'png');
  };

  const previewQuote: Quote = {
    id: 'preview',
    bookId: book?.id || '',
    text,
    originalImage: imageUri,
    template: selectedTemplate,
    customization,
    createdAt: new Date().toISOString(),
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-4 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()}>
          <Text className="text-blue-500 text-base">취소</Text>
        </TouchableOpacity>
        <Text className="text-lg font-bold">독서카드 만들기</Text>
        <TouchableOpacity onPress={handleSave}>
          <Text className="text-blue-500 text-base font-semibold">저장</Text>
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1">
        {/* OCR 로딩 */}
        {isLoadingOCR && (
          <View className="p-6 bg-blue-50 items-center">
            <ActivityIndicator size="large" color="#3B82F6" />
            <Text className="text-blue-600 mt-4">
              텍스트 인식 중... {Math.round(ocrProgress * 100)}%
            </Text>
          </View>
        )}

        {/* 텍스트 입력 */}
        <View className="p-4">
          <Text className="text-base font-semibold text-gray-900 mb-2">인용문</Text>
          <TextInput
            value={text}
            onChangeText={setText}
            placeholder="좋은 구절을 입력하거나 OCR로 인식된 텍스트를 수정하세요"
            className="border border-gray-300 rounded-lg px-4 py-3 text-base min-h-[120px]"
            multiline
            textAlignVertical="top"
            placeholderTextColor="#9CA3AF"
          />
          {imageUri && !isLoadingOCR && (
            <TouchableOpacity
              onPress={performOCR}
              className="mt-2 bg-blue-50 p-3 rounded-lg items-center"
            >
              <Text className="text-blue-600 font-semibold">다시 텍스트 인식하기</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* 템플릿 선택 */}
        <View className="p-4">
          <Text className="text-base font-semibold text-gray-900 mb-3">템플릿</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            <View className="flex-row gap-3">
              {templates.map((template) => (
                <TouchableOpacity
                  key={template.id}
                  onPress={() => setSelectedTemplate(template.id)}
                  className={`px-4 py-3 rounded-lg border-2 ${
                    selectedTemplate === template.id
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 bg-white'
                  }`}
                >
                  <Text className="text-2xl mb-1">{template.icon}</Text>
                  <Text
                    className={`text-sm font-semibold ${
                      selectedTemplate === template.id ? 'text-blue-600' : 'text-gray-600'
                    }`}
                  >
                    {template.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </ScrollView>
        </View>

        {/* 커스터마이징 */}
        <View className="p-4">
          <Text className="text-base font-semibold text-gray-900 mb-3">커스터마이징</Text>

          {/* 책 정보 포함 */}
          <TouchableOpacity
            onPress={() =>
              setCustomization({
                ...customization,
                includeBookInfo: !customization.includeBookInfo,
              })
            }
            className="flex-row items-center justify-between py-3 border-b border-gray-200"
          >
            <Text className="text-gray-700">책 제목/저자 표시</Text>
            <View
              className={`w-12 h-6 rounded-full ${customization.includeBookInfo ? 'bg-blue-500' : 'bg-gray-300'}`}
            >
              <View
                className={`w-5 h-5 rounded-full bg-white mt-0.5 ${customization.includeBookInfo ? 'ml-6' : 'ml-0.5'}`}
              />
            </View>
          </TouchableOpacity>

          {/* 폰트 크기 */}
          <View className="py-3 border-b border-gray-200">
            <Text className="text-gray-700 mb-2">폰트 크기: {customization.fontSize}px</Text>
            <View className="flex-row gap-2">
              {[14, 16, 18, 20, 22].map((size) => (
                <TouchableOpacity
                  key={size}
                  onPress={() => setCustomization({ ...customization, fontSize: size })}
                  className={`flex-1 py-2 rounded-lg ${
                    customization.fontSize === size ? 'bg-blue-500' : 'bg-gray-200'
                  }`}
                >
                  <Text
                    className={`text-center font-semibold ${
                      customization.fontSize === size ? 'text-white' : 'text-gray-700'
                    }`}
                  >
                    {size}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>

        {/* 미리보기 */}
        <View className="p-4">
          <Text className="text-base font-semibold text-gray-900 mb-3">미리보기</Text>
          <View ref={cardRef} className="shadow-lg rounded-lg overflow-hidden">
            <QuoteCard quote={previewQuote} bookTitle={book?.title} bookAuthor={book?.author} />
          </View>
        </View>

        {/* 하단 액션 버튼 */}
        <View className="p-4 gap-3 pb-8">
          <TouchableOpacity
            onPress={handleSaveImage}
            className="bg-green-500 py-4 rounded-lg flex-row items-center justify-center"
          >
            <Text className="text-white font-semibold text-base">📥 갤러리에 저장</Text>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleShareImage}
            className="bg-purple-500 py-4 rounded-lg flex-row items-center justify-center"
          >
            <Text className="text-white font-semibold text-base">📤 공유하기</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
