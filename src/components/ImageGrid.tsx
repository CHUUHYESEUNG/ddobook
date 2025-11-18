import React from 'react';
import { View, Image, TouchableOpacity, Text } from 'react-native';

interface ImageGridProps {
  images: string[];
  onImagePress: (index: number) => void;
  onImageLongPress?: (index: number, uri: string) => void;
}

export const ImageGrid: React.FC<ImageGridProps> = ({
  images,
  onImagePress,
  onImageLongPress,
}) => {
  if (!images || images.length === 0) {
    return (
      <View className="bg-gray-100 rounded-lg p-8 items-center justify-center">
        <Text className="text-gray-400 text-center">저장된 사진이 없습니다</Text>
      </View>
    );
  }

  return (
    <View className="flex-row flex-wrap -mx-1">
      {images.map((uri, index) => (
        <TouchableOpacity
          key={`image-${index}`}
          onPress={() => onImagePress(index)}
          onLongPress={() => onImageLongPress?.(index, uri)}
          className="w-1/3 p-1"
          activeOpacity={0.7}
        >
          <Image
            source={{ uri }}
            className="w-full aspect-square rounded-lg"
            resizeMode="cover"
          />
        </TouchableOpacity>
      ))}
    </View>
  );
};
