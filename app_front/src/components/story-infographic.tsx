import React, { useEffect } from 'react';
import { View, Text } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { BrandColors } from '@/constants/brand-colors';
import { StoryTiming, StoryShadow } from '@/constants/story-ui';
import { useSlideEntrance } from './use-slide-entrance';

export interface InfographicStat {
  label: string;
  value: number;
}

export interface StoryInfographicData {
  title: string;
  // Unit label under the title (e.g. "Fälle pro Jahr"); defaults if omitted.
  unit?: string;
  stats: InfographicStat[];
}

// Horizontal-bar geometry. The value sits just after each bar's end, so the
// longest bar maps to a fraction of the track (MAX_PCT) to leave room for it.
const BAR_HEIGHT = 16;
const MAX_PCT = 78; // largest value → 78% of the track; the value label fills the rest
const LABEL_W = 56; // year-label column, right-aligned (never wraps)

// Single-series data → ONE solid brand hue (dataviz: color follows the entity,
// one hue per series). The 20min blue is used at full strength for every bar —
// no tints/alpha ramp, since the brand guidelines forbid tinting the core
// colours. The rising trend is carried by the bar lengths + the delta chip.
const SERIES = BrandColors.buttonsPrimary; // #2659ff

function Bar({
  stat,
  maxValue,
  index,
  isActive,
}: {
  stat: InfographicStat;
  maxValue: number;
  index: number;
  isActive: boolean;
}) {
  // Each bar grows from the left (anchored start), staggered after the card's
  // own entrance so the trend reads as it draws in.
  const grow = useSharedValue(0);
  useEffect(() => {
    if (isActive && grow.value < 1) {
      grow.value = withDelay(220 + index * 90, withTiming(1, StoryTiming.fill));
    }
  }, [isActive, index, grow]);

  const barStyle = useAnimatedStyle(() => ({ transform: [{ scaleX: grow.value }] }));
  const valueStyle = useAnimatedStyle(() => ({
    opacity: grow.value,
    transform: [{ translateX: (1 - grow.value) * -6 }],
  }));

  const pct = maxValue > 0 ? (stat.value / maxValue) * MAX_PCT : 0;

  return (
    <View className="flex-row items-center" style={{ height: 30 }}>
      <Text
        style={{ width: LABEL_W }}
        className="text-[13px] font-matter-medium text-content-secondary text-right tracking-[0.02em]"
      >
        {stat.label}
      </Text>
      {/* Track: the bar and its value share a row so the value always follows
          the bar's end. The bar scales in from the left; its layout width is
          final, so the value stays anchored at the finished position. */}
      <View className="flex-1 flex-row items-center" style={{ marginLeft: 12 }}>
        <Animated.View
          style={[
            {
              width: `${pct}%`,
              height: BAR_HEIGHT,
              backgroundColor: SERIES,
              // Slight rounding at the data-end; near-square at the axis.
              borderTopLeftRadius: 2,
              borderBottomLeftRadius: 2,
              borderTopRightRadius: 4,
              borderBottomRightRadius: 4,
              transformOrigin: 'left',
            },
            barStyle,
          ]}
        />
        <Animated.Text
          style={[
            { fontSize: 13, fontFamily: 'Matter-Semibold', color: SERIES, marginLeft: 8 },
            valueStyle,
          ]}
        >
          {stat.value}
        </Animated.Text>
      </View>
    </View>
  );
}

// A compact "story in numbers" card floating over the slide photo. Unlike the
// poll/opinion sheets (full-bleed, bottom-anchored), this one floats as a
// centered card with margin on every side — a deliberate visual break so the
// slider doesn't read as "every overlay is a bottom sheet".
// The slide's progress bar/chevrons are NOT rendered here — StoryImage overlays
// its own BottomScrimNav below this card, keeping the nav in the same bottom
// position as every other slide instead of riding along with the floating card.
export function StoryInfographic({
  title,
  unit = 'Fälle pro Jahr',
  stats,
  isActive = false,
}: StoryInfographicData & { isActive?: boolean }) {
  const maxValue = Math.max(...stats.map((s) => s.value));
  const entrance = useSlideEntrance(isActive);

  // One honest headline delta for the whole series (dataviz: a single trend is a
  // number, not a second color) — first → last, as a percentage.
  const first = stats[0]?.value ?? 0;
  const last = stats[stats.length - 1]?.value ?? 0;
  const delta = first > 0 ? Math.round(((last - first) / first) * 100) : 0;

  return (
    <View className="absolute inset-0 items-center justify-center px-6" style={{ pointerEvents: 'box-none' }}>
      {/* One clean card: solid blue header + a frosted "ice" glass body (Cool
          Grey #EDF4FF), same glass style as the bar/poll slides. The container
          paints no opaque backdrop, so the body glass shows the photo through
          it. overflow:hidden clips the corners without clipping the shadow. */}
      <Animated.View style={[{ width: '100%' }, entrance]}>
        <View
          style={{
            borderRadius: 5,
            overflow: 'hidden',
            boxShadow: StoryShadow.card,
          }}
        >
          <View className="bg-buttons-primary px-4 py-3">
            <Text className="text-white text-lg font-matter-semibold text-center leading-snug">{title}</Text>
          </View>

          <View
            className="backdrop-blur-2xl px-4 pt-4 pb-4"
            style={{
              backgroundColor: 'rgba(237,244,255,0.72)',
              boxShadow: 'inset 0px 1px 0px rgba(255,255,255,0.5)',
            }}
          >
            {/* Unit label + the headline delta as a compact brand chip. */}
            <View className="flex-row items-center justify-between mb-3">
              <Text className="text-xs font-matter text-content-secondary">{unit}</Text>
              {delta > 0 && (
                <View className="bg-buttons-primary rounded-full px-2 py-0.5">
                  <Text className="text-white text-[11px] font-matter-bold tracking-[0.02em]">
                    ▲ +{delta} % seit {stats[0]?.label}
                  </Text>
                </View>
              )}
            </View>

            {/* Horizontal bars — one row per year. */}
            <View className="gap-1.5">
              {stats.map((stat, i) => (
                <Bar key={i} stat={stat} maxValue={maxValue} index={i} isActive={isActive} />
              ))}
            </View>
          </View>
        </View>
      </Animated.View>
    </View>
  );
}
