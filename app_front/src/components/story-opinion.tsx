import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';

export interface OpinionStatement {
  id: string;
  label: string;
}

export interface StoryOpinionData {
  title: string;
  statements: OpinionStatement[];
}

type Reaction = 'up' | 'down' | null;

// "Deine Meinung zählt" feedback overlay, styled after
// assets/design-references/hero-image_element/ — thumbs up/down per statement,
// each reactable independently. Sits on top of the slide's photo, which stays
// visible above it.
export function StoryOpinion({ title, statements }: StoryOpinionData) {
  const [reactions, setReactions] = useState<Record<string, Reaction>>({});

  const toggle = (id: string, value: Reaction) => {
    setReactions((prev) => ({ ...prev, [id]: prev[id] === value ? null : value }));
  };

  return (
    <View className="absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl px-4 pt-4 pb-4 gap-3">
      <View className="flex-row items-center gap-2">
        <Text className="text-base">👍</Text>
        <Text className="text-base font-bold text-gray-900">{title}</Text>
      </View>

      {statements.map((statement) => {
        const reaction = reactions[statement.id] ?? null;
        return (
          <View key={statement.id} className="flex-row items-center gap-2">
            <Text className="text-sm text-gray-800 flex-1">{statement.label}</Text>
            <Pressable
              onPress={() => toggle(statement.id, 'up')}
              className={
                reaction === 'up'
                  ? 'w-9 h-9 rounded-full bg-buttons-primary items-center justify-center'
                  : 'w-9 h-9 rounded-full border border-blue-200 items-center justify-center'
              }
            >
              <Text className={reaction === 'up' ? 'text-white text-sm' : 'text-buttons-primary text-sm'}>
                👍
              </Text>
            </Pressable>
            <Pressable
              onPress={() => toggle(statement.id, 'down')}
              className={
                reaction === 'down'
                  ? 'w-9 h-9 rounded-full bg-buttons-primary items-center justify-center'
                  : 'w-9 h-9 rounded-full border border-blue-200 items-center justify-center'
              }
            >
              <Text className={reaction === 'down' ? 'text-white text-sm' : 'text-buttons-primary text-sm'}>
                👎
              </Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}
