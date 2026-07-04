import React, { useState } from 'react';
import { View, Text, Image, Pressable } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSequence, withSpring } from 'react-native-reanimated';
import { images } from '@/constants/images';
import { BrandColors } from '@/constants/brand-colors';
import { StoryProgressBar, ProgressBarProps } from './story-progress-bar';
import { StoryEyebrow } from './story-eyebrow';
import { StorySpring, StoryShadow } from '@/constants/story-ui';
import { useSlideEntrance } from './use-slide-entrance';

export interface OpinionStatement {
  id: string;
  label: string;
}

export interface StoryOpinionData {
  title: string;
  statements: OpinionStatement[];
}

type Reaction = 'up' | 'down' | null;

const THUMB_ICON_URIS = {
  blue: images.thumbIconBlue,
  white: images.thumbIconWhite,
  dark: images.thumbIconDark,
};

function ThumbIcon({ direction, color }: { direction: 'up' | 'down'; color: keyof typeof THUMB_ICON_URIS }) {
  return (
    <Image
      source={{ uri: THUMB_ICON_URIS[color] }}
      style={{
        width: 16,
        height: 16,
        transform: direction === 'down' ? [{ rotate: '180deg' }] : undefined,
      }}
      resizeMode="contain"
    />
  );
}

function ReactionButton({
  direction,
  active,
  onPress,
}: {
  direction: 'up' | 'down';
  active: boolean;
  onPress: () => void;
}) {
  const scale = useSharedValue(1);
  const scaleStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));

  return (
    <Pressable
      onPress={() => {
        // A subtle press-pop, not just an instant color swap — withSequence
        // rather than a withSpring completion callback that re-assigns
        // .value, since that chains into itself and blows the call stack on
        // react-native-web (see story-poll.tsx).
        // eslint-disable-next-line react-hooks/immutability -- Reanimated shared values are designed to be mutated via `.value`.
        scale.value = withSequence(
          withSpring(1.12, StorySpring.pressIn),
          withSpring(1, StorySpring.pressOut)
        );
        onPress();
      }}
    >
      <Animated.View
        style={[
          {
            width: 34,
            height: 34,
            borderRadius: 17,
            alignItems: 'center',
            justifyContent: 'center',
            // White fill when inactive so the buttons read as tappable on the
            // pale ice glass (a faint blue tint would vanish against it).
            backgroundColor: active ? BrandColors.buttonsPrimary : '#ffffff',
            borderWidth: active ? 0 : 1,
            borderColor: 'rgba(7,24,77,0.12)',
          },
          scaleStyle,
        ]}
      >
        <ThumbIcon direction={direction} color={active ? 'white' : 'blue'} />
      </Animated.View>
    </Pressable>
  );
}

// "Deine Meinung zählt" feedback overlay, styled after
// assets/design-references/hero-image_element/ — thumbs up/down per statement
// (icons match assets/design-references/hero-image_element/Status=*.png),
// each reactable independently. Sits on top of the slide's photo, which stays
// visible above it.
export function StoryOpinion({
  title,
  statements,
  progressBar,
  isActive = false,
}: StoryOpinionData & { progressBar: ProgressBarProps; isActive?: boolean }) {
  const [reactions, setReactions] = useState<Record<string, Reaction>>({});
  const entrance = useSlideEntrance(isActive);

  const toggle = (id: string, value: Reaction) => {
    setReactions((prev) => ({ ...prev, [id]: prev[id] === value ? null : value }));
  };

  // Animated.View carries ONLY absolute positioning + the entrance transform,
  // both inline: NativeWind classNames don't reach Animated.View (see
  // story-poll.tsx), so layout/blur classes must live on the plain inner View.
  return (
    <Animated.View
      style={[{ position: 'absolute', left: 0, right: 0, bottom: 0 }, entrance]}
    >
      <View
        className="backdrop-blur-2xl px-4 pt-5 pb-4"
        style={{
          // Square top edge (no radius), matching the bar slides (slide 2).
          backgroundColor: 'rgba(237,244,255,0.82)',
          boxShadow: `${StoryShadow.sheet}, inset 0px 1px 0px rgba(255,255,255,0.5)`,
        }}
      >
        {/* Title matches the bar slides' "DARUM GEHTS" eyebrow exactly (blue,
            Bold, text-base, tracked) — same StoryEyebrow. Bare icon beside it. */}
        <View className="flex-row items-center gap-2.5 mb-3">
          <ThumbIcon direction="up" color="blue" />
          <StoryEyebrow label={title} bold large tone="ink" />
        </View>

        {/* No inner box — the statements sit directly on the outer glass panel.
            Text matches the bar bullets (15px Regular, leading-[1.22], gap-1.5). */}
        <View className="gap-1.5">
          {statements.map((statement) => {
            const reaction = reactions[statement.id] ?? null;
            return (
              <View
                key={statement.id}
                className="flex-row items-center gap-2.5 pr-1"
              >
                <Text className="text-[15px] font-matter text-content-primary leading-[1.22] flex-1">
                  {statement.label}
                </Text>
                <ReactionButton
                  direction="up"
                  active={reaction === 'up'}
                  onPress={() => toggle(statement.id, 'up')}
                />
                <ReactionButton
                  direction="down"
                  active={reaction === 'down'}
                  onPress={() => toggle(statement.id, 'down')}
                />
              </View>
            );
          })}
        </View>

        <View className="mt-3.5">
          <StoryProgressBar {...progressBar} variant="light" />
        </View>
      </View>
    </Animated.View>
  );
}
