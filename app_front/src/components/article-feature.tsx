import React from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import { EngagementRow } from './engagement-row';

interface ArticleFeatureProps {
  category: string;
  title: string;
  image: string;
  comments: number | string;
  likes: string | number;
  shares: number;
  badge?: string;
  onPress?: () => void;
}

// A normal LARGE teaser article — the regular front-page big story (big image,
// category kicker, large headline, engagement row). This is ordinary editorial
// layout, NOT the special T1 story slider; the two alternate down the feed.
const IMAGE_RADIUS = 12;

export const ArticleFeature: React.FC<ArticleFeatureProps> = ({
  category,
  title,
  image,
  comments,
  likes,
  shares,
  badge,
  onPress,
}) => {
  return (
    <Pressable onPress={onPress} className="w-full bg-white gap-3">
      {/* Big teaser image with an optional COMMUNITY corner tab (same flush
          top-left style as the story slider, so the feed reads as one family). */}
      <View style={{ borderRadius: IMAGE_RADIUS, overflow: 'hidden' }}>
        <Image source={{ uri: image }} className="w-full h-[230px] bg-gray-300" resizeMode="cover" />
        {badge && (
          <View
            pointerEvents="none"
            className="absolute top-0 left-0 bg-20min-purple"
            style={{
              borderTopLeftRadius: IMAGE_RADIUS,
              borderBottomRightRadius: 8,
              paddingLeft: 12,
              paddingRight: 11,
              paddingTop: 6,
              paddingBottom: 7,
            }}
          >
            <Text className="text-white text-[11px] font-matter-medium tracking-normal">{badge}</Text>
          </View>
        )}
      </View>

      {/* Kicker + large headline. */}
      <View className="gap-1.5">
        <Text className="text-xs font-matter-medium text-content-secondary uppercase tracking-[0.02em]">
          {category}
        </Text>
        <Text className="text-[26px] font-matter-bold text-content-primary leading-[1.12] tracking-[-0.01em]">
          {title}
        </Text>
      </View>

      <EngagementRow comments={comments} likes={likes} shares={shares} className="gap-3.5" />
    </Pressable>
  );
};
