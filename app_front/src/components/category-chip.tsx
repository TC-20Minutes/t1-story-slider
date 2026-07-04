import React from 'react';
import { Text, Image, TouchableOpacity } from 'react-native';

// The trending "arrow up" mark from the design reference
// (assets/design-references/trending-chip/Icon/General.png) — the correct chip
// leading icon, replacing the earlier bookmark glyph.
const trendingIcon = require('../../assets/images/trending-icon.png');

interface CategoryChipProps {
  label: string;
  onPress?: () => void;
}

export const CategoryChip: React.FC<CategoryChipProps> = ({
  label,
  onPress,
}) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      className="border border-blue-100 rounded-full pl-2.5 pr-3 py-1.5 flex-row items-center gap-1.5 bg-white"
    >
      <Image
        source={trendingIcon}
        className="w-4 h-4"
        resizeMode="contain"
      />
      <Text className="text-xs font-matter-medium text-content-secondary">
        {label}
      </Text>
    </TouchableOpacity>
  );
};
