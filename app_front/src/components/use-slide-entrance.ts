import { useEffect } from 'react';
import {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
} from 'react-native-reanimated';
import { StoryTiming } from '@/constants/story-ui';

// Gentle fade + rise for an overlay panel the first time its slide becomes
// active, so the poll / opinion / infographic resolve into place instead of
// being "already there". Shared by all three for one consistent entrance.
//
// Latching: it animates in once and stays put (no fade-out when the slide
// scrolls away) — a panel already seen must not blink out mid-swipe; a panel
// not yet reached rises in only after the swipe lands on it, Stories-style.
export function useSlideEntrance(isActive: boolean, delay = 0) {
  const progress = useSharedValue(0);

  useEffect(() => {
    if (isActive && progress.value < 1) {
      progress.value = withDelay(delay, withTiming(1, StoryTiming.enter));
    }
  }, [isActive, delay, progress]);

  return useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * 14 }],
  }));
}
