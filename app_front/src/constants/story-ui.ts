// Shared design tokens for the T1 story slider and its overlays. Centralised so
// spacing, shadow, radius and motion read as ONE system across the poll,
// opinion, infographic and caption panels — instead of each component
// eyeballing its own values. Colors stay on the `20min` / `content` / `buttons`
// brand tokens (see tailwind.config.js / brand-colors.ts); this file adds only
// the motion + elevation language, never new brand colors.
import { Easing, ReduceMotion } from 'react-native-reanimated';

// Two easing curves, reused everywhere:
// - settle: confident, no-bounce settle for the carousel snap and panel reveals.
// - grow:   slightly softer ease for value/length growth (poll bars, columns).
export const StoryEasing = {
  settle: Easing.bezier(0.16, 1, 0.3, 1),
  grow: Easing.bezier(0.22, 1, 0.36, 1),
} as const;

// Named timing configs — honour the platform "reduce motion" setting per
// PRODUCT.md's a11y note (Reanimated jumps to the end value when it's on).
export const StoryTiming = {
  snap: { duration: 280, easing: StoryEasing.settle, reduceMotion: ReduceMotion.System },
  enter: { duration: 440, easing: StoryEasing.settle, reduceMotion: ReduceMotion.System },
  fill: { duration: 540, easing: StoryEasing.grow, reduceMotion: ReduceMotion.System },
} as const;

// One press-pop spring pair for every tappable control (poll rows, reaction
// buttons) so tactile feedback is uniform — a firm dip in, a calmer settle out.
export const StorySpring = {
  pressIn: { damping: 18, stiffness: 480, reduceMotion: ReduceMotion.System },
  pressOut: { damping: 13, stiffness: 240, reduceMotion: ReduceMotion.System },
} as const;

// Soft, brand-night-tinted (#07184D) shadows — never harsh black. One scale,
// reused, so every lifted surface shares the same light.
export const StoryShadow = {
  // Soft, low-contrast lifts — the finer, editorial feel comes from restraint
  // here (Emil: unseen details compound; a heavy shadow reads as "hard").
  // Bottom sheets (poll, opinion) lifting off the photo below them.
  sheet: '0px -6px 18px rgba(7,24,77,0.10)',
  // The floating infographic card (shadow on every side).
  card: '0px 10px 30px rgba(7,24,77,0.16)',
  // The whole T1 slider card — a gentle two-layer lift so it detaches from the
  // flat feed without shouting.
  slider: '0px 1px 2px rgba(7,24,77,0.05), 0px 14px 34px -12px rgba(7,24,77,0.24)',
} as const;

// Concentric radii: a panel's inner element is one step tighter than its shell.
export const StoryRadius = {
  slider: 22, // the outer T1 card
  sheet: 22,
  card: 20,
  inner: 12,
} as const;
