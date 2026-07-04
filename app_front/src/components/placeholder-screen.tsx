import React from 'react';
import { SafeAreaView, StatusBar, Text, View } from 'react-native';
import { BrandColors } from '@/constants/brand-colors';

// Shared shell for tabs that aren't built out yet (Video, Profil).
export function PlaceholderScreen({ title }: { title: string }) {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor={BrandColors.surfaceNav} />
      <View className="flex-1 items-center justify-center px-8 gap-2">
        <Text className="text-2xl font-matter-bold text-content-primary">{title}</Text>
        <Text className="text-sm text-content-secondary text-center">
          Platzhalter — dieser Tab ist noch nicht implementiert.
        </Text>
      </View>
    </SafeAreaView>
  );
}
