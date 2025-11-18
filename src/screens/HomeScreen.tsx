import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  TextInput,
  SafeAreaView,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { useRouter } from 'expo-router';
import { BookCard } from '../components/BookCard';
import { useBooksStore } from '../store/useBooksStore';
import { Book } from '../types/book';

export const HomeScreen: React.FC = () => {
  const router = useRouter();
  const { books, isLoading, loadBooks, searchBooks } = useBooksStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [displayBooks, setDisplayBooks] = useState<Book[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  useEffect(() => {
    setDisplayBooks(searchBooks(searchQuery));
  }, [searchQuery, books]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadBooks();
    setRefreshing(false);
  };

  const handleBookPress = (bookId: string) => {
    router.push(`/book/${bookId}`);
  };

  const handleAddBook = () => {
    router.push('/add-book');
  };

  const renderEmptyState = () => {
    if (isLoading) {
      return (
        <View className="flex-1 items-center justify-center py-20">
          <ActivityIndicator size="large" color="#3B82F6" />
          <Text className="text-gray-500 mt-4">책 목록을 불러오는 중...</Text>
        </View>
      );
    }

    if (searchQuery && displayBooks.length === 0) {
      return (
        <View className="flex-1 items-center justify-center py-20">
          <Text className="text-gray-400 text-lg">검색 결과가 없습니다</Text>
          <Text className="text-gray-400 text-sm mt-2">다른 키워드로 검색해보세요</Text>
        </View>
      );
    }

    return (
      <View className="flex-1 items-center justify-center py-20">
        <Text className="text-gray-400 text-lg mb-4">아직 저장된 책이 없습니다</Text>
        <TouchableOpacity
          onPress={handleAddBook}
          className="bg-blue-500 px-6 py-3 rounded-lg"
          activeOpacity={0.8}
        >
          <Text className="text-white font-semibold">첫 번째 책 추가하기</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      {/* Header */}
      <View className="bg-white px-4 py-4 border-b border-gray-200">
        <Text className="text-2xl font-bold text-gray-900 mb-4">또북</Text>

        {/* Search Bar */}
        <TextInput
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholder="책 제목이나 저자로 검색..."
          className="bg-gray-100 rounded-lg px-4 py-3 text-base"
          placeholderTextColor="#9CA3AF"
        />
      </View>

      {/* Book List */}
      <FlatList
        data={displayBooks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <BookCard book={item} onPress={() => handleBookPress(item.id)} />}
        contentContainerStyle={{ padding: 16, flexGrow: 1 }}
        ListEmptyComponent={renderEmptyState}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
      />

      {/* Floating Action Button */}
      <TouchableOpacity
        onPress={handleAddBook}
        className="absolute bottom-6 right-6 w-14 h-14 bg-blue-500 rounded-full items-center justify-center shadow-lg"
        activeOpacity={0.8}
        style={{
          shadowColor: '#3B82F6',
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 8,
        }}
      >
        <Text className="text-white text-3xl font-light">+</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};
