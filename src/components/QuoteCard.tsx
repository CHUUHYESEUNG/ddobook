import React from 'react';
import { View, Text } from 'react-native';
import { Quote, QuoteTemplate } from '../types/book';

interface QuoteCardProps {
  quote: Quote;
  bookTitle?: string;
  bookAuthor?: string;
}

export const QuoteCard: React.FC<QuoteCardProps> = ({ quote, bookTitle, bookAuthor }) => {
  const renderTemplate = () => {
    switch (quote.template) {
      case 'minimal':
        return <MinimalTemplate quote={quote} bookTitle={bookTitle} bookAuthor={bookAuthor} />;
      case 'vintage':
        return <VintageTemplate quote={quote} bookTitle={bookTitle} bookAuthor={bookAuthor} />;
      case 'modern':
        return <ModernTemplate quote={quote} bookTitle={bookTitle} bookAuthor={bookAuthor} />;
      case 'instagram':
        return <InstagramTemplate quote={quote} bookTitle={bookTitle} bookAuthor={bookAuthor} />;
      default:
        return <MinimalTemplate quote={quote} bookTitle={bookTitle} bookAuthor={bookAuthor} />;
    }
  };

  return <View>{renderTemplate()}</View>;
};

// 미니멀 템플릿
const MinimalTemplate: React.FC<QuoteCardProps> = ({ quote, bookTitle, bookAuthor }) => {
  const customization = quote.customization;
  const includeBookInfo = customization?.includeBookInfo ?? true;

  return (
    <View
      className="w-full aspect-square p-8 justify-center"
      style={{
        backgroundColor: customization?.backgroundColor || '#FFFFFF',
      }}
    >
      {/* 인용 부호 */}
      <Text className="text-gray-300 text-6xl font-serif mb-4">"</Text>

      {/* 인용문 */}
      <Text
        className="text-center leading-8 mb-8"
        style={{
          color: customization?.textColor || '#1F2937',
          fontSize: customization?.fontSize || 18,
          fontFamily: customization?.fontFamily || 'System',
        }}
      >
        {quote.text}
      </Text>

      {/* 책 정보 */}
      {includeBookInfo && (bookTitle || bookAuthor) && (
        <View className="border-t border-gray-200 pt-4">
          {bookTitle && (
            <Text className="text-center text-gray-700 font-semibold">{bookTitle}</Text>
          )}
          {bookAuthor && <Text className="text-center text-gray-500 text-sm">{bookAuthor}</Text>}
        </View>
      )}
    </View>
  );
};

// 빈티지 템플릿
const VintageTemplate: React.FC<QuoteCardProps> = ({ quote, bookTitle, bookAuthor }) => {
  const customization = quote.customization;
  const includeBookInfo = customization?.includeBookInfo ?? true;

  return (
    <View
      className="w-full aspect-square p-8 justify-center"
      style={{
        backgroundColor: customization?.backgroundColor || '#FDF6E3',
      }}
    >
      {/* 장식 상단 */}
      <View className="border-t-2 border-b-2 border-amber-700 py-2 mb-6">
        <Text className="text-center text-amber-700 text-xs">✦ ✦ ✦</Text>
      </View>

      {/* 인용문 */}
      <Text
        className="text-center leading-8 mb-6 italic"
        style={{
          color: customization?.textColor || '#7C2D12',
          fontSize: customization?.fontSize || 18,
          fontFamily: customization?.fontFamily || 'serif',
        }}
      >
        {quote.text}
      </Text>

      {/* 장식 하단 */}
      <View className="border-t-2 border-b-2 border-amber-700 py-2">
        <Text className="text-center text-amber-700 text-xs">✦ ✦ ✦</Text>
      </View>

      {/* 책 정보 */}
      {includeBookInfo && (bookTitle || bookAuthor) && (
        <View className="mt-6">
          {bookTitle && (
            <Text className="text-center text-amber-900 font-semibold italic">{bookTitle}</Text>
          )}
          {bookAuthor && (
            <Text className="text-center text-amber-800 text-sm mt-1">- {bookAuthor}</Text>
          )}
        </View>
      )}
    </View>
  );
};

// 모던 템플릿
const ModernTemplate: React.FC<QuoteCardProps> = ({ quote, bookTitle, bookAuthor }) => {
  const customization = quote.customization;
  const includeBookInfo = customization?.includeBookInfo ?? true;

  return (
    <View
      className="w-full aspect-square p-8 justify-center"
      style={{
        backgroundColor: customization?.backgroundColor || '#0F172A',
      }}
    >
      {/* 강조 라인 */}
      <View className="w-16 h-1 bg-blue-500 mb-8" />

      {/* 인용문 */}
      <Text
        className="leading-8 mb-8 font-light"
        style={{
          color: customization?.textColor || '#F1F5F9',
          fontSize: customization?.fontSize || 20,
          fontFamily: customization?.fontFamily || 'System',
        }}
      >
        {quote.text}
      </Text>

      {/* 책 정보 */}
      {includeBookInfo && (bookTitle || bookAuthor) && (
        <View className="mt-auto">
          {bookTitle && (
            <Text className="text-gray-300 font-bold text-lg mb-1">{bookTitle}</Text>
          )}
          {bookAuthor && <Text className="text-gray-400 text-sm">{bookAuthor}</Text>}
        </View>
      )}

      {/* 강조 라인 */}
      <View className="w-16 h-1 bg-blue-500 mt-8 ml-auto" />
    </View>
  );
};

// 인스타그램 템플릿 (정사각형, 그라데이션)
const InstagramTemplate: React.FC<QuoteCardProps> = ({ quote, bookTitle, bookAuthor }) => {
  const customization = quote.customization;
  const includeBookInfo = customization?.includeBookInfo ?? true;

  return (
    <View className="w-full aspect-square p-10 justify-center items-center bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500">
      {/* 카드 내부 */}
      <View className="bg-white/95 rounded-3xl p-8 w-full h-full justify-center shadow-2xl">
        {/* 이모지 */}
        <Text className="text-center text-4xl mb-6">📖</Text>

        {/* 인용문 */}
        <Text
          className="text-center leading-7 mb-6"
          style={{
            color: customization?.textColor || '#1F2937',
            fontSize: customization?.fontSize || 17,
            fontFamily: customization?.fontFamily || 'System',
          }}
        >
          {quote.text}
        </Text>

        {/* 책 정보 */}
        {includeBookInfo && (bookTitle || bookAuthor) && (
          <View className="items-center">
            <View className="w-12 h-0.5 bg-gray-300 mb-4" />
            {bookTitle && (
              <Text className="text-center text-gray-800 font-bold mb-1">{bookTitle}</Text>
            )}
            {bookAuthor && <Text className="text-center text-gray-600 text-sm">{bookAuthor}</Text>}
          </View>
        )}

        {/* 하단 태그 */}
        <Text className="text-center text-gray-400 text-xs mt-6">#또북 #독서기록</Text>
      </View>
    </View>
  );
};
