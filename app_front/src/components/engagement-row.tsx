import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { images } from '@/constants/images';

interface EngagementRowProps {
  comments: number | string;
  likes: number | string;
  shares: number;
  iconClassName?: string;
  className?: string;
}

function Stat({ icon, value, iconClassName }: { icon: string; value: number | string; iconClassName: string }) {
  return (
    <View className="flex-row items-center gap-1">
      <Image source={{ uri: icon }} className={iconClassName} resizeMode="contain" />
      <Text className="text-xs font-matter-medium text-content-secondary">{value}</Text>
    </View>
  );
}

// Comment/like/share counts + bookmark button, shared by the T1 teaser and
// the medium article cards (only the icon size and outer spacing differ).
export function EngagementRow({
  comments,
  likes,
  shares,
  iconClassName = 'w-5 h-5',
  className = 'gap-3',
}: EngagementRowProps) {
  return (
    <View className={`flex-row items-center ${className}`}>
      <Stat icon={images.commentIcon} value={comments} iconClassName={iconClassName} />
      <View className="w-px h-3 bg-content-outline" />
      <Stat icon={images.likeIcon} value={likes} iconClassName={iconClassName} />
      <View className="w-px h-3 bg-content-outline" />
      <Stat icon={images.shareIcon} value={shares} iconClassName={iconClassName} />
      <View className="flex-1" />
      <TouchableOpacity>
        <Image source={{ uri: images.bookmarkIcon }} className={iconClassName} resizeMode="contain" />
      </TouchableOpacity>
    </View>
  );
}
