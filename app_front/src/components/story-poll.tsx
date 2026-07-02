import React, { useState } from 'react';
import { View, Text, Pressable } from 'react-native';

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface StoryPollData {
  question: string;
  options: PollOption[];
}

// Interactive poll overlay, styled after
// assets/design-references/hero-image_element/ (blue question header, light
// answer cards). Sits on top of the slide's photo, which stays visible above it.
export function StoryPoll({ question, options }: StoryPollData) {
  const [selected, setSelected] = useState<string | null>(null);
  const voted = selected !== null;
  const totalVotes = options.reduce((sum, o) => sum + o.votes, 0) + (voted ? 1 : 0);

  return (
    <View
      className="absolute bottom-0 left-0 right-0 rounded-t-2xl overflow-hidden"
      // Poll is meant to be tapped, unlike the read-only caption overlays elsewhere.
    >
      <View className="bg-buttons-primary px-4 py-4">
        <Text className="text-white text-base font-bold text-center leading-snug">
          {question}
        </Text>
      </View>
      <View className="bg-[#eef2ff] px-3 pt-3 pb-2 gap-2">
        {options.map((option) => {
          const count = option.votes + (selected === option.id ? 1 : 0);
          const pct = voted ? Math.round((count / totalVotes) * 100) : 0;
          return (
            <Pressable
              key={option.id}
              onPress={() => !voted && setSelected(option.id)}
              className="bg-white rounded-xl overflow-hidden"
            >
              <View className="relative px-3 py-2.5">
                {voted && (
                  <View
                    className="absolute inset-y-0 left-0 bg-blue-100"
                    style={{ width: `${pct}%` }}
                  />
                )}
                <View className="flex-row items-center gap-2.5">
                  {voted ? (
                    <Text className="text-xs font-bold text-buttons-primary w-9">{pct}%</Text>
                  ) : (
                    <View className="w-4 h-4 rounded-full border-2 border-gray-400" />
                  )}
                  <Text className="text-sm text-gray-800 flex-1">{option.label}</Text>
                </View>
              </View>
            </Pressable>
          );
        })}
        <Text className="text-[11px] text-gray-500 mt-0.5">
          📊 {totalVotes.toLocaleString('de-CH')} Abstimmungen
        </Text>
      </View>
    </View>
  );
}
