import React from 'react';
import { SafeAreaView, StatusBar, Text, View } from 'react-native';

export default function ProfilScreen() {
  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#fffefc" />
      <View className="flex-1 items-center justify-center px-8 gap-2">
        <Text className="text-2xl font-bold text-content-primary">Profil</Text>
        <Text className="text-sm text-content-secondary text-center">
          Platzhalter — dieser Tab ist noch nicht implementiert.
        </Text>
      </View>
    </SafeAreaView>
  );
}
