import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Alert,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { useBooksStore } from '../store/useBooksStore';
import { Book } from '../types/book';
import { ImageGrid } from '../components/ImageGrid';
import { FullScreenImageModal } from '../components/FullScreenImageModal';

export const BookDetailScreen: React.FC = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  const bookId = params.id as string;

  const { getBookById, deleteBook, getQuotesByBookId, deleteQuote } = useBooksStore();
  const [book, setBook] = useState<Book | null>(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedPhotoForQuote, setSelectedPhotoForQuote] = useState<string | null>(null);

  useEffect(() => {
    if (bookId) {
      const foundBook = getBookById(bookId);
      if (foundBook) {
        setBook(foundBook);
      } else {
        Alert.alert('오류', '책을 찾을 수 없습니다.', [
          {
            text: '확인',
            onPress: () => router.back(),
          },
        ]);
      }
    }
  }, [bookId, getBookById]);

  const handleEdit = () => {
    router.push(`/add-book?id=${bookId}`);
  };

  const handleDelete = () => {
    Alert.alert('책 삭제', '이 책을 정말 삭제하시겠습니까?', [
      {
        text: '취소',
        style: 'cancel',
      },
      {
        text: '삭제',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteBook(bookId);
            Alert.alert('성공', '책이 삭제되었습니다.', [
              {
                text: '확인',
                onPress: () => router.back(),
              },
            ]);
          } catch (error) {
            Alert.alert('오류', '책을 삭제하는 중 오류가 발생했습니다.');
          }
        },
      },
    ]);
  };

  const handleImagePress = (index: number) => {
    setSelectedImageIndex(index);
    setModalVisible(true);
  };

  const handleCreateQuoteFromPhoto = (photoUri: string) => {
    Alert.alert('독서카드 만들기', '이 사진으로 독서카드를 만드시겠습니까?', [
      {
        text: '취소',
        style: 'cancel',
      },
      {
        text: '만들기',
        onPress: () => {
          router.push(`/create-quote?bookId=${bookId}&imageUri=${encodeURIComponent(photoUri)}`);
        },
      },
    ]);
  };

  const handleDeleteQuote = (quoteId: string) => {
    Alert.alert('독서카드 삭제', '이 독서카드를 삭제하시겠습니까?', [
      {
        text: '취소',
        style: 'cancel',
      },
      {
        text: '삭제',
        style: 'destructive',
        onPress: async () => {
          try {
            await deleteQuote(bookId, quoteId);
            const updatedBook = getBookById(bookId);
            setBook(updatedBook || null);
            Alert.alert('성공', '독서카드가 삭제되었습니다.');
          } catch (error) {
            Alert.alert('오류', '삭제하는 중 오류가 발생했습니다.');
          }
        },
      },
    ]);
  };

  const renderRating = () => {
    if (!book?.rating) return null;
    const stars = '⭐'.repeat(Math.min(book.rating, 5));
    return <Text className="text-2xl mb-2">{stars}</Text>;
  };

  if (!book) {
    return (
      <SafeAreaView className="flex-1 bg-white items-center justify-center">
        <Text className="text-gray-500">로딩 중...</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {/* Header */}
      <View className="flex-row items-center justify-between px-4 py-4 border-b border-gray-200">
        <TouchableOpacity onPress={() => router.back()} className="p-2">
          <Text className="text-blue-500 text-base">← 뒤로</Text>
        </TouchableOpacity>
        <View className="flex-row gap-4">
          <TouchableOpacity onPress={handleEdit} className="p-2">
            <Text className="text-blue-500 text-base">수정</Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={handleDelete} className="p-2">
            <Text className="text-red-500 text-base">삭제</Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 16 }}>
        {/* Cover Image */}
        <View className="items-center mb-6">
          {book.coverImage ? (
            <Image
              source={{ uri: book.coverImage }}
              className="w-48 h-64 rounded-xl shadow-lg"
              resizeMode="cover"
            />
          ) : (
            <View className="w-48 h-64 rounded-xl bg-gray-200 items-center justify-center">
              <Text className="text-gray-400">표지 없음</Text>
            </View>
          )}
        </View>

        {/* Book Info */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900 mb-2">{book.title}</Text>
          {book.author && <Text className="text-lg text-gray-600 mb-4">{book.author}</Text>}

          {renderRating()}

          {book.readDate && (
            <View className="flex-row items-center mb-2">
              <Text className="text-gray-500">읽은 날짜: </Text>
              <Text className="text-gray-700">
                {new Date(book.readDate).toLocaleDateString('ko-KR')}
              </Text>
            </View>
          )}

          <View className="flex-row items-center">
            <Text className="text-gray-500">등록일: </Text>
            <Text className="text-gray-700">
              {new Date(book.createdAt).toLocaleDateString('ko-KR')}
            </Text>
          </View>
        </View>

        {/* Note */}
        {book.note && (
          <View className="mb-6 bg-gray-50 rounded-lg p-4">
            <Text className="text-base font-semibold text-gray-900 mb-2">메모</Text>
            <Text className="text-gray-700 leading-6">{book.note}</Text>
          </View>
        )}

        {/* Content Photos */}
        <View className="mb-6">
          <View className="flex-row items-center justify-between mb-4">
            <Text className="text-base font-semibold text-gray-900">내용 사진</Text>
            {book.photos.length > 0 && (
              <Text className="text-xs text-gray-500">사진을 길게 눌러 독서카드 만들기</Text>
            )}
          </View>
          <ImageGrid
            images={book.photos}
            onImagePress={handleImagePress}
            onImageLongPress={(index, uri) => handleCreateQuoteFromPhoto(uri)}
          />
        </View>

        {/* 독서카드 */}
        {book.quotes && book.quotes.length > 0 && (
          <View className="mb-6">
            <Text className="text-base font-semibold text-gray-900 mb-4">
              독서카드 ({book.quotes.length})
            </Text>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              <View className="flex-row gap-3">
                {book.quotes.map((quote) => (
                  <TouchableOpacity
                    key={quote.id}
                    onPress={() =>
                      router.push(
                        `/create-quote?bookId=${bookId}&quoteId=${quote.id}`
                      )
                    }
                    onLongPress={() => handleDeleteQuote(quote.id)}
                    className="w-64 bg-white rounded-lg shadow-md overflow-hidden"
                    activeOpacity={0.7}
                  >
                    <View className="p-4">
                      <Text className="text-gray-700 leading-6" numberOfLines={5}>
                        "{quote.text}"
                      </Text>
                      <View className="mt-3 pt-3 border-t border-gray-200">
                        <Text className="text-xs text-gray-500">
                          {quote.template === 'minimal' && '◻️ 미니멀'}
                          {quote.template === 'vintage' && '📜 빈티지'}
                          {quote.template === 'modern' && '⚡ 모던'}
                          {quote.template === 'instagram' && '📸 인스타'}
                        </Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            </ScrollView>
          </View>
        )}
      </ScrollView>

      {/* Full Screen Image Modal */}
      {book.photos.length > 0 && (
        <FullScreenImageModal
          visible={modalVisible}
          images={book.photos}
          initialIndex={selectedImageIndex}
          onClose={() => setModalVisible(false)}
        />
      )}
    </SafeAreaView>
  );
};
