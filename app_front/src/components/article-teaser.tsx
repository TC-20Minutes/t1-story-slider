import React, { useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { images } from '@/constants/images';
import { StoryImage, StorySlide } from './story-image';

interface ArticleTeaserProps {
  slides: StorySlide[];
  badge?: string;
  comments: number | string;
  likes: string | number;
  shares: number;
  onPress?: () => void;
}

// Ad slide grows to swallow the engagement row's space (480 + 44px, the row's
// own height) so the total card height never jumps when swiping onto/off of it.
// Tailwind can't see dynamically-built class strings, so both full class names
// need to appear literally in the source for the JIT compiler to generate them.
const HERO_CLASS = 'w-full bg-gray-300 rounded-lg h-[480px]';
const HERO_CLASS_AD = 'w-full bg-gray-300 rounded-lg h-[524px]';

export const ArticleTeaser: React.FC<ArticleTeaserProps> = ({
  slides,
  badge,
  comments,
  likes,
  shares,
  onPress,
}) => {
  const [isAdActive, setIsAdActive] = useState(false);

  return (
    <TouchableOpacity
      onPress={onPress}
      className="w-full bg-white rounded-lg overflow-hidden"
    >
      {/* Image, horizontally swipeable — each slide carries its own caption, which
          travels with it (Instagram Stories style). Rounding lives on StoryImage's
          own root (which already clips via overflow:hidden) rather than on an extra
          wrapper — a second, outer overflow:hidden ancestor was interfering with the
          swipe gesture on real touch devices. An ad slide grows to swallow the
          engagement row's space instead, dropping all 20-Minuten chrome except the
          swipe dots so it's clear the story continues after it. */}
      <View className="relative">
        <StoryImage
          slides={slides}
          className={isAdActive ? HERO_CLASS_AD : HERO_CLASS}
          onActiveChange={(_, slide) => setIsAdActive(!!slide.isAd)}
        />

        {badge && !isAdActive && (
          <View className="absolute top-0 left-0 bg-purple-600 px-1.5 py-0.5">
            <Text className="text-white text-[10px] font-bold tracking-wider">
              {badge}
            </Text>
          </View>
        )}
      </View>

      {/* Engagement metrics, below the image — flush with the image edges, no inset.
          Hidden while the ad slide is active; the image grows into this space instead. */}
      {!isAdActive && (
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
      )}
    </TouchableOpacity>
  );
};
