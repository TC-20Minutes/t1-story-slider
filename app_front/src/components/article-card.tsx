import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { images } from '@/constants/images';

interface ArticleCardProps {
  category: string;
  title: string;
  image: string;
  comments: number | string;
  likes: string | number;
  shares: number;
  onPress?: () => void;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({
  category,
  title,
  image,
  comments,
  likes,
  shares,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="flex-row gap-3 w-full bg-white"
    >
      {/* Thumbnail */}
      <Image
        source={{ uri: image }}
        className="w-[100px] h-[80px] rounded-lg bg-gray-300"
        resizeMode="cover"
      />

      {/* Content */}
      <View className="flex-1 justify-center gap-2">
        {/* Headline */}
        <View className="gap-1">
          <Text className="text-xs font-medium text-gray-500 uppercase tracking-wider">
            {category}
          </Text>
          <Text
            className="text-base font-semibold text-gray-900 leading-snug"
            numberOfLines={2}
          >
            {title}
          </Text>
        </View>

        {/* Engagement metrics */}
        <View className="flex-row items-center gap-2">
          <View className="flex-row items-center gap-1">
            <Image
              source={{ uri: images.commentIcon }}
              className="w-4 h-4"
              resizeMode="contain"
            />
            <Text className="text-xs text-gray-600">{comments}</Text>
          </View>

          <View className="w-px h-3 bg-gray-400" />

          <View className="flex-row items-center gap-1">
            <Image
              source={{ uri: images.likeIcon }}
              className="w-4 h-4"
              resizeMode="contain"
            />
            <Text className="text-xs text-gray-600">{likes}</Text>
          </View>

          <View className="w-px h-3 bg-gray-400" />

          <View className="flex-row items-center gap-1">
            <Image
              source={{ uri: images.shareIcon }}
              className="w-4 h-4"
              resizeMode="contain"
            />
            <Text className="text-xs text-gray-600">{shares}</Text>
          </View>

          <View className="flex-1" />

          <TouchableOpacity>
            <Image
              source={{ uri: images.bookmarkIcon }}
              className="w-4 h-4"
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};
