import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { Book } from '../types/book';

interface BookCardProps {
  book: Book;
  onPress: () => void;
}

export const BookCard: React.FC<BookCardProps> = ({ book, onPress }) => {
  const renderRating = () => {
    if (!book.rating) return null;
    const stars = '⭐'.repeat(Math.min(book.rating, 5));
    return <Text className="text-sm">{stars}</Text>;
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      className="bg-white rounded-xl shadow-md p-4 mb-4 flex-row"
      activeOpacity={0.7}
    >
      {/* Cover Image */}
      <View className="mr-4">
        {book.coverImage ? (
          <Image
            source={{ uri: book.coverImage }}
            className="w-20 h-28 rounded-lg"
            resizeMode="cover"
          />
        ) : (
          <View className="w-20 h-28 rounded-lg bg-gray-200 items-center justify-center">
            <Text className="text-gray-400 text-xs text-center">표지\n없음</Text>
          </View>
        )}
      </View>

      {/* Book Info */}
      <View className="flex-1 justify-between">
        <View>
          <Text className="text-lg font-bold text-gray-900 mb-1" numberOfLines={2}>
            {book.title}
          </Text>
          {book.author && (
            <Text className="text-sm text-gray-600 mb-2" numberOfLines={1}>
              {book.author}
            </Text>
          )}
        </View>

        <View>
          {renderRating()}
          {book.readDate && (
            <Text className="text-xs text-gray-500 mt-1">
              {new Date(book.readDate).toLocaleDateString('ko-KR')}
            </Text>
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};
