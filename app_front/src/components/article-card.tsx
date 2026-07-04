import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { EngagementRow } from './engagement-row';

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
    // Pressable, not TouchableOpacity — see article-teaser.tsx for why (the
    // default opacity dip on any touch inside it briefly exposed the white
    // page background at the card edges).
    <Pressable onPress={onPress} className="flex-row gap-3 w-full bg-white">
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
          <Text className="text-xs font-matter-medium text-content-secondary uppercase tracking-[0.02em]">
            {category}
          </Text>
          <Text
            className="text-base font-matter-semibold text-content-primary leading-snug"
            numberOfLines={2}
          >
            {title}
          </Text>
        </View>

        {/* Engagement metrics */}
        <EngagementRow comments={comments} likes={likes} shares={shares} iconClassName="w-4 h-4" className="gap-2" />
      </View>
    </Pressable>
  );
};
