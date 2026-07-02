import React from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { images } from '@/constants/images';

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
        source={{ uri: images.leadingIcon }}
        className="w-4 h-4"
        resizeMode="contain"
      />
      <Text className="text-[13px] font-normal text-content-secondary">
        {label}
      </Text>
    </TouchableOpacity>
  );
};
