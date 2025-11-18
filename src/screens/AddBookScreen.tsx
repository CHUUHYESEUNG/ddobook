import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Image,
  SafeAreaView,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useBooksStore } from '../store/useBooksStore';
import { Book } from '../types/book';
import { pickSingleImage, pickMultipleImages, takePhoto } from '../utils/imagePicker';

export const AddBookScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const { addBook, updateBook, getBookById } = useBooksStore();

  const bookId = params.id as string | undefined;
  const isEditMode = !!bookId;

  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');
  const [readDate, setReadDate] = useState(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState('');
  const [rating, setRating] = useState(0);
  const [coverImage, setCoverImage] = useState('');
  const [photos, setPhotos] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (isEditMode && bookId) {
      const book = getBookById(bookId);
      if (book) {
        setTitle(book.title);
        setAuthor(book.author || '');
        setReadDate(book.readDate || new Date().toISOString().split('T')[0]);
        setNote(book.note || '');
        setRating(book.rating || 0);
        setCoverImage(book.coverImage);
        setPhotos(book.photos);
      }
    }
  }, [bookId, isEditMode, getBookById]);

  const handlePickCoverImage = async () => {
    Alert.alert('표지 사진 선택', '사진을 어떻게 추가하시겠습니까?', [
      {
        text: '갤러리에서 선택',
        onPress: async () => {
          const result = await pickSingleImage();
          if (result) {
            setCoverImage(result.uri);
          }
        },
      },
      {
        text: '사진 촬영',
        onPress: async () => {
          const result = await takePhoto();
          if (result) {
            setCoverImage(result.uri);
          }
        },
      },
      { text: '취소', style: 'cancel' },
    ]);
  };

  const handlePickPhotos = async () => {
    const results = await pickMultipleImages();
    if (results.length > 0) {
      setPhotos([...photos, ...results.map((r) => r.uri)]);
    }
  };

  const handleRemovePhoto = (index: number) => {
    Alert.alert('사진 삭제', '이 사진을 삭제하시겠습니까?', [
      {
        text: '삭제',
        style: 'destructive',
        onPress: () => {
          const newPhotos = [...photos];
          newPhotos.splice(index, 1);
          setPhotos(newPhotos);
        },
      },
      { text: '취소', style: 'cancel' },
    ]);
  };

  const handleSave = async () => {
    if (!title.trim()) {
      Alert.alert('알림', '책 제목을 입력해주세요.');
      return;
    }

    if (!coverImage) {
      Alert.alert('알림', '책 표지 사진을 추가해주세요.');
      return;
    }

    setIsSaving(true);

    try {
      const bookData: Book = {
        id: bookId || Date.now().toString(),
        title: title.trim(),
        author: author.trim() || undefined,
        readDate: readDate || undefined,
        note: note.trim() || undefined,
        rating: rating || undefined,
        coverImage,
        photos,
        createdAt: isEditMode ? getBookById(bookId!)?.createdAt || new Date().toISOString() : new Date().toISOString(),
        updatedAt: isEditMode ? new Date().toISOString() : undefined,
      };

      if (isEditMode) {
        await updateBook(bookData);
        Alert.alert('성공', '책 정보가 수정되었습니다.', [
          {
            text: '확인',
            onPress: () => router.back(),
          },
        ]);
      } else {
        await addBook(bookData);
        Alert.alert('성공', '새로운 책이 추가되었습니다.', [
          {
            text: '확인',
            onPress: () => router.back(),
          },
        ]);
      }
    } catch (error) {
      Alert.alert('오류', '책을 저장하는 중 오류가 발생했습니다.');
    } finally {
      setIsSaving(false);
    }
  };

  const renderStarRating = () => {
    return (
      <View className="flex-row gap-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <TouchableOpacity key={star} onPress={() => setRating(star)} activeOpacity={0.7}>
            <Text className="text-3xl">{star <= rating ? '⭐' : '☆'}</Text>
          </TouchableOpacity>
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-4 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Text className="text-blue-500 text-base">취소</Text>
        </TouchableOpacity>
        <Text className="text-lg font-bold">{isEditMode ? '책 수정' : '책 추가'}</Text>
        <TouchableOpacity
          onPress={handleSave}
          className="p-2"
          disabled={isSaving}
        >
          {isSaving ? (
            <ActivityIndicator size="small" color="#3B82F6" />
          ) : (
            <Text className="text-blue-500 text-base font-semibold">저장</Text>
          )}
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        {/* Cover Image */}
        <View className="mb-6">
          <Text className="text-base font-semibold text-gray-900 mb-2">
            표지 사진 <Text className="text-red-500">*</Text>
          </Text>
          {coverImage ? (
            <TouchableOpacity onPress={handlePickCoverImage} activeOpacity={0.8}>
              <Image source={{ uri: coverImage }} className="w-32 h-44 rounded-lg" resizeMode="cover" />
              <Text className="text-blue-500 text-sm mt-2">사진 변경</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity
              onPress={handlePickCoverImage}
              className="w-32 h-44 border-2 border-dashed border-gray-300 rounded-lg items-center justify-center"
              activeOpacity={0.7}
            >
              <Text className="text-gray-400 text-3xl mb-2">+</Text>
              <Text className="text-gray-400 text-sm">표지 추가</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Title */}
        <View className="mb-6">
          <Text className="text-base font-semibold text-gray-900 mb-2">
            제목 <Text className="text-red-500">*</Text>
          </Text>
          <TextInput
            value={title}
            onChangeText={setTitle}
            placeholder="책 제목을 입력하세요"
            className="border border-gray-300 rounded-lg px-4 py-3 text-base"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* Author */}
        <View className="mb-6">
          <Text className="text-base font-semibold text-gray-900 mb-2">저자</Text>
          <TextInput
            value={author}
            onChangeText={setAuthor}
            placeholder="저자를 입력하세요"
            className="border border-gray-300 rounded-lg px-4 py-3 text-base"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* Read Date */}
        <View className="mb-6">
          <Text className="text-base font-semibold text-gray-900 mb-2">읽은 날짜</Text>
          <TextInput
            value={readDate}
            onChangeText={setReadDate}
            placeholder="YYYY-MM-DD"
            className="border border-gray-300 rounded-lg px-4 py-3 text-base"
            placeholderTextColor="#9CA3AF"
          />
        </View>

        {/* Rating */}
        <View className="mb-6">
          <Text className="text-base font-semibold text-gray-900 mb-2">별점</Text>
          {renderStarRating()}
        </View>

        {/* Note */}
        <View className="mb-6">
          <Text className="text-base font-semibold text-gray-900 mb-2">메모</Text>
          <TextInput
            value={note}
            onChangeText={setNote}
            placeholder="간단한 메모를 남겨보세요"
            className="border border-gray-300 rounded-lg px-4 py-3 text-base"
            placeholderTextColor="#9CA3AF"
            multiline
            numberOfLines={4}
            textAlignVertical="top"
          />
        </View>

        {/* Content Photos */}
        <View className="mb-6">
          <Text className="text-base font-semibold text-gray-900 mb-2">내용 사진</Text>
          <View className="flex-row flex-wrap -mx-1">
            {photos.map((uri, index) => (
              <TouchableOpacity
                key={`photo-${index}`}
                onPress={() => handleRemovePhoto(index)}
                className="w-1/3 p-1"
                activeOpacity={0.7}
              >
                <View className="relative">
                  <Image source={{ uri }} className="w-full aspect-square rounded-lg" resizeMode="cover" />
                  <View className="absolute top-1 right-1 w-6 h-6 bg-red-500 rounded-full items-center justify-center">
                    <Text className="text-white text-xs font-bold">×</Text>
                  </View>
                </View>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              onPress={handlePickPhotos}
              className="w-1/3 p-1"
              activeOpacity={0.7}
            >
              <View className="w-full aspect-square border-2 border-dashed border-gray-300 rounded-lg items-center justify-center">
                <Text className="text-gray-400 text-2xl">+</Text>
                <Text className="text-gray-400 text-xs mt-1">사진 추가</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};
