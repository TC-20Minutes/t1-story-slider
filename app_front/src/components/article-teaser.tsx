import React from 'react';
import { View, Text, Image, TouchableOpacity, ImageSourcePropType } from 'react-native';
import { images } from '@/constants/images';
import { StoryImage } from './story-image';

interface ArticleTeaserProps {
  category: string;
  title: string;
  image: string | (string | ImageSourcePropType)[];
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
  const slides = Array.isArray(image) ? image : [image];

  return (
    <TouchableOpacity
      onPress={onPress}
      className="w-full bg-white rounded-lg overflow-hidden"
    >
      {/* Image, horizontally swipeable when there's more than one slide */}
      <View className="relative">
        <StoryImage images={slides} className="w-full h-[432px] bg-gray-300" />

        {badge && (
          <View className="absolute top-0 left-0 bg-purple-600 px-2 py-1">
            <Text className="text-white text-xs font-bold tracking-wider">
              {badge}
            </Text>
          </View>
        )}

        {/* Category + headline stay pinned in the image (constant across slides,
            like an Instagram post caption) on a blue panel that hugs the text height. */}
        <View className="absolute bottom-0 left-0 right-0" style={{ pointerEvents: 'none' }}>
          <View className="h-8 bg-buttons-primary [clip-path:polygon(0%_70%,20%_45%,40%_15%,58%_0%,75%_10%,100%_35%,100%_100%,0%_100%)]" />
          <View className="bg-buttons-primary px-4 pb-4 gap-1 -mt-px">
            <Text className="text-white text-xs font-medium uppercase tracking-wider">
              {category}
            </Text>
            <Text className="text-white text-xl font-semibold leading-tight">
              {title}
            </Text>
          </View>
        </View>
      </View>

      {/* Engagement metrics, below the image */}
      <View className="flex-row items-center gap-3 px-4 py-3">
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
    </TouchableOpacity>
  );
};
