import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { images } from "../constants/images";

interface ArticleTeaserProps {
  category: string;
  title: string;
  image: string;
  badge?: string;
  comments: number | string;
  likes: string | number;
  shares: number;
  onPress?: () => void;
}

export const ArticleTeaser: React.FC<ArticleTeaserProps> = ({
  category,
  title,
  image,
  badge,
  comments,
  likes,
  shares,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="w-full bg-white rounded-lg overflow-hidden"
    >
      {/* Image with badge */}
      <View className="relative">
        <Image
          source={{ uri: image }}
          className="w-full h-52 bg-gray-300"
          resizeMode="cover"
        />
        {badge && (
          <View className="absolute top-0 left-0 bg-purple-600 px-2 py-1">
            <Text className="text-white text-xs font-bold tracking-wider">
              {badge}
            </Text>
          </View>
        )}
      </View>

      {/* Content */}
      <View className="p-4 gap-3">
        {/* Headline */}
        <View className="gap-1">
          <Text className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
            {category}
          </Text>
          <Text className="text-2xl font-bold text-gray-900 leading-tight">
            {title}
          </Text>
        </View>

        {/* Engagement metrics */}
        <View className="flex-row items-center gap-3">
          <View className="flex-row items-center gap-1">
            <Image
              source={{ uri: images.commentIcon }}
              className="w-5 h-5"
              resizeMode="contain"
            />
            <Text className="text-xs text-gray-600">{comments}</Text>
          </View>

          <View className="w-px h-3 bg-gray-400" />

          <View className="flex-row items-center gap-1">
            <Image
              source={{ uri: images.likeIcon }}
              className="w-5 h-5"
              resizeMode="contain"
            />
            <Text className="text-xs text-gray-600">{likes}</Text>
          </View>

          <View className="w-px h-3 bg-gray-400" />

          <View className="flex-row items-center gap-1">
            <Image
              source={{ uri: images.shareIcon }}
              className="w-5 h-5"
              resizeMode="contain"
            />
            <Text className="text-xs text-gray-600">{shares}</Text>
          </View>

          <View className="flex-1" />

          <TouchableOpacity>
            <Image
              source={{ uri: images.bookmarkIcon }}
              className="w-5 h-5"
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};
