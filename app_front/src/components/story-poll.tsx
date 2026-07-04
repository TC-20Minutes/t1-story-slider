import React, { useEffect, useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { StoryProgressBar, ProgressBarProps } from './story-progress-bar';
import { BrandColors } from '@/constants/brand-colors';
import { StoryTiming, StorySpring, StoryShadow } from '@/constants/story-ui';
import { useSlideEntrance } from './use-slide-entrance';

// Tailwind's blue-100 — the answer-fill tint has no dedicated brand token, it
// just needs to read as "a light wash of the accent color".
const FILL_TINT = '#dbeafe';

export interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export interface StoryPollData {
  question: string;
  options: PollOption[];
}

function PollOptionRow({
  option,
  pct,
  voted,
  isSelected,
  onSelect,
}: {
  option: PollOption;
  pct: number;
  voted: boolean;
  isSelected: boolean;
  onSelect: () => void;
}) {
  const fill = useSharedValue(0);
  const scale = useSharedValue(1);
  const percentOpacity = useSharedValue(0);

  useEffect(() => {
    fill.value = withTiming(voted ? pct : 0, StoryTiming.fill);
    percentOpacity.value = withTiming(voted ? 1 : 0, { duration: voted ? 350 : 0 });
  }, [pct, voted, fill, percentOpacity]);

  // NativeWind's className doesn't reach Animated.View/Animated.Text (it only
  // instruments plain RN primitives), so every animated element here is
  // styled inline — a className on any of these silently renders unstyled.
  const fillStyle = useAnimatedStyle(() => ({ width: `${fill.value}%` }));
  const rowStyle = useAnimatedStyle(() => ({ transform: [{ scale: scale.value }] }));
  const percentStyle = useAnimatedStyle(() => ({
    opacity: percentOpacity.value,
    transform: [{ scale: 0.7 + percentOpacity.value * 0.3 }],
  }));
  const radioStyle = useAnimatedStyle(() => ({
    opacity: 1 - percentOpacity.value,
    transform: [{ scale: 1 - percentOpacity.value * 0.3 }],
  }));

  return (
    <Pressable
      onPress={() => {
        if (voted) return;
        // Quick, decisive press-pop — no bounce/elastic, just a firm tap
        // acknowledgment before the fill bar animates in. withSequence, not a
        // withSpring completion callback that re-assigns .value: chaining via
        // the callback recurses into itself on react-native-web and blows the
        // call stack.
        // eslint-disable-next-line react-hooks/immutability -- Reanimated shared values are designed to be mutated via `.value`.
        scale.value = withSequence(
          withSpring(0.96, StorySpring.pressIn),
          withSpring(1, StorySpring.pressOut)
        );
        onSelect();
      }}
      // Visible keyboard focus ring (web).
      style={({ focused }: { pressed: boolean; focused?: boolean }) =>
        focused
          ? ({
              outlineColor: BrandColors.buttonsPrimary,
              outlineStyle: 'solid',
              outlineWidth: 2,
              outlineOffset: 2,
              borderRadius: 7,
            } as object)
          : undefined
      }
    >
      <Animated.View
        style={[
          {
            backgroundColor: 'white',
            borderRadius: 5,
            overflow: 'hidden',
            borderWidth: 1,
            borderColor: 'rgba(7,24,77,0.10)',
            // A very fine lift so the white cards sit above the pale ice glass.
            boxShadow: '0px 1px 3px rgba(7,24,77,0.12)',
          },
          isSelected && { borderWidth: 1.5, borderColor: BrandColors.buttonsPrimary },
          rowStyle,
        ]}
      >
        <View className="relative px-3.5 py-3">
          <Animated.View
            style={[
              { position: 'absolute', top: 0, bottom: 0, left: 0, backgroundColor: FILL_TINT },
              fillStyle,
            ]}
          />
          <View className="flex-row items-center gap-3">
            <View style={{ width: 36, height: 16, justifyContent: 'center' }}>
              <Animated.Text
                style={[
                  { position: 'absolute', fontSize: 12, fontFamily: 'Matter-Bold', color: BrandColors.buttonsPrimary },
                  percentStyle,
                ]}
              >
                {pct}%
              </Animated.Text>
              <Animated.View
                style={[
                  {
                    position: 'absolute',
                    width: 16,
                    height: 16,
                    borderRadius: 8,
                    borderWidth: 2,
                    borderColor: BrandColors.contentOutline,
                  },
                  radioStyle,
                ]}
              />
            </View>
            <Text className="text-[15px] font-matter text-content-primary leading-[1.22] flex-1">{option.label}</Text>
          </View>
        </View>
      </Animated.View>
    </Pressable>
  );
}

// Interactive poll overlay, styled after
// assets/design-references/hero-image_element/ (blue question header, light
// answer cards). Sits on top of the slide's photo, which stays visible above it.
export function StoryPoll({
  question,
  options,
  progressBar,
  isActive = false,
}: StoryPollData & { progressBar: ProgressBarProps; isActive?: boolean }) {
  const [selected, setSelected] = useState<string | null>(null);
  const voted = selected !== null;
  const totalVotes = options.reduce((sum, o) => sum + o.votes, 0) + (voted ? 1 : 0);
  const entrance = useSlideEntrance(isActive);

  // Poll is meant to be tapped, unlike the read-only caption overlays elsewhere.
  // Outer view carries the shadow + entrance; inner clips the header's top
  // corners (overflow:hidden would otherwise clip the shadow too).
  return (
    <Animated.View
      style={[
        {
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 0,
          borderTopLeftRadius: 5,
          borderTopRightRadius: 5,
          boxShadow: StoryShadow.sheet,
        },
        entrance,
      ]}
    >
      <View
        style={{
          borderTopLeftRadius: 5,
          borderTopRightRadius: 5,
          overflow: 'hidden',
        }}
      >
        <View className="bg-buttons-primary px-5 py-4">
          <Text className="text-white text-base font-matter-bold text-center tracking-[0.02em] leading-snug">
            {question}
          </Text>
        </View>
        <View
          className="backdrop-blur-2xl px-4 pt-4 pb-4 gap-1.5"
          style={{
            backgroundColor: 'rgba(237,244,255,0.72)',
            boxShadow: 'inset 0px 1px 0px rgba(255,255,255,0.5)',
          }}
        >
          {options.map((option) => {
          const count = option.votes + (selected === option.id ? 1 : 0);
          const pct = voted ? Math.round((count / totalVotes) * 100) : 0;
          return (
            <PollOptionRow
              key={option.id}
              option={option}
              pct={pct}
              voted={voted}
              isSelected={selected === option.id}
              onSelect={() => setSelected(option.id)}
            />
          );
        })}
        <Text className="text-xs font-matter text-content-secondary mt-1">
          📊 {totalVotes.toLocaleString('de-CH')} Abstimmungen
        </Text>
          <View className="mt-1.5">
            <StoryProgressBar {...progressBar} variant="light" />
          </View>
        </View>
      </View>
    </Animated.View>
  );
}
