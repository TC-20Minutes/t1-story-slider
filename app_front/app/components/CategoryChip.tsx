import React from "react";
import { View, Text, Image, TouchableOpacity } from "react-native";
import { images } from "../constants/images";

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
      className="border border-blue-200 rounded-full px-3 py-2 flex-row items-center gap-2"
    >
      <Image
        source={{ uri: images.leadingIcon }}
        className="w-5 h-5"
        resizeMode="contain"
      />
      <Text className="text-xs font-medium text-gray-600 tracking-wider">
        {label}
      </Text>
    </TouchableOpacity>
  );
};
