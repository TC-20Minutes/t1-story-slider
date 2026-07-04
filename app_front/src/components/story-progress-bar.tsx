import React, { useState } from 'react';
import { View, Pressable } from 'react-native';
import Animated, { SharedValue, useAnimatedStyle } from 'react-native-reanimated';
import { BrandColors } from '@/constants/brand-colors';

export interface ProgressBarProps {
  index: number;
  total: number;
  translateX: SharedValue<number>;
  trackWidth: number;
  onPrev: () => void;
  onNext: () => void;
}

type Variant = 'light' | 'dark';

// Fill color by placement: blue on the light poll/opinion panels, white over
// photos / caption scrims.
const VARIANT_FILL: Record<Variant, string> = {
  light: BrandColors.buttonsPrimary,
  dark: '#ffffff',
};

// Windowed Instagram-carousel dots (active morphs to a pill; dots shrink with
// distance so a long story stays compact), driven off the live drag position.
function Dot({
  i,
  index,
  translateX,
  trackWidth,
  fill,
}: {
  i: number;
  index: number;
  translateX: SharedValue<number>;
  trackWidth: number;
  fill: string;
}) {
  const dist = Math.abs(i - index);
  const diameter = dist === 0 ? 7 : dist === 1 ? 6 : dist === 2 ? 5 : dist === 3 ? 4 : 3;
  const style = useAnimatedStyle(() => {
    if (trackWidth === 0) return { width: diameter, opacity: 0.4 };
    const progress = -translateX.value / trackWidth;
    const prox = Math.max(0, 1 - Math.min(1, Math.abs(progress - i)));
    return { width: diameter + prox * (20 - diameter), opacity: 0.32 + prox * 0.68 };
  });
  return (
    <Animated.View style={[{ height: diameter, borderRadius: 999, backgroundColor: fill }, style]} />
  );
}

// A bare chevron (no circle) — two rounded strokes meeting at a point; "prev"
// mirrors it.
function ChevronMark({ direction, color }: { direction: 'prev' | 'next'; color: string }) {
  const bar = {
    position: 'absolute' as const,
    width: 7,
    height: 2,
    borderRadius: 2,
    left: 2,
    backgroundColor: color,
  };
  return (
    <View style={{ width: 11, height: 11, transform: direction === 'prev' ? [{ scaleX: -1 }] : undefined }}>
      <View style={[bar, { top: 2.5, transform: [{ rotate: '45deg' }] }]} />
      <View style={[bar, { top: 6.5, transform: [{ rotate: '-45deg' }] }]} />
    </View>
  );
}

// Just the arrow, no circle — sits at the ends of the progress row, on the same
// line as the dots. Hover brightens it; press gives a subtle scale. At a
// boundary it's replaced by an equal-width spacer so the dots stay centered.
function ArrowMark({
  direction,
  color,
  disabled,
  onPress,
}: {
  direction: 'prev' | 'next';
  color: string;
  disabled: boolean;
  onPress: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  if (disabled) return <View style={{ width: 20 }} />;
  return (
    <Pressable
      onPress={onPress}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      hitSlop={14}
      accessibilityLabel={direction === 'prev' ? 'Vorheriges Bild' : 'Nächstes Bild'}
      style={({ pressed, focused }: { pressed: boolean; focused?: boolean }) => [
        {
          width: 20,
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          opacity: hovered || focused ? 1 : 0.8,
          transform: [{ scale: pressed ? 0.85 : 1 }],
        },
        // Visible keyboard focus ring (web).
        focused &&
          ({ outlineColor: color, outlineStyle: 'solid', outlineWidth: 2, outlineOffset: 3, borderRadius: 6 } as object),
      ]}
    >
      <ChevronMark direction={direction} color={color} />
    </Pressable>
  );
}

export function StoryProgressBar({
  index,
  total,
  translateX,
  trackWidth,
  onPrev,
  onNext,
  variant,
}: ProgressBarProps & { variant: Variant }) {
  const fill = VARIANT_FILL[variant];
  // Bare arrows sit directly beside the dots as one centered cluster (numeric
  // position lives as a pill in the slider's top-right corner — see StoryImage).
  // A boundary arrow becomes an equal-width spacer so the cluster stays centered.
  return (
    <View className="flex-row items-center justify-center gap-2" style={{ pointerEvents: 'box-none' }}>
      <ArrowMark direction="prev" color={fill} disabled={index <= 0} onPress={onPrev} />
      <View className="flex-row items-center gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <Dot key={i} i={i} index={index} translateX={translateX} trackWidth={trackWidth} fill={fill} />
        ))}
      </View>
      <ArrowMark direction="next" color={fill} disabled={index >= total - 1} onPress={onNext} />
    </View>
  );
}
