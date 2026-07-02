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
      {/* Image, horizontally swipeable when there's more than one slide.
          Rounding lives on StoryImage's own root (which already clips via
          overflow:hidden) rather than on an extra wrapper — a second, outer
          overflow:hidden ancestor was interfering with the swipe gesture on
          real touch devices. */}
      <View className="relative">
        <StoryImage
          images={slides}
          className="w-full h-[480px] bg-gray-300 rounded-lg"
          overlayLabel={category}
          overlayTitle={title}
        />

        {badge && (
          <View className="absolute top-0 left-0 bg-purple-600 px-1.5 py-0.5">
            <Text className="text-white text-[10px] font-bold tracking-wider">
              {badge}
            </Text>
          </View>
        )}
      </View>

      {/* Engagement metrics, below the image — flush with the image edges, no inset */}
      <View className="flex-row items-center gap-3 py-3">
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
