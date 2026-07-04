// Raw hex mirrors of the `20min` / `content` / `surface` / `buttons` tokens in
// tailwind.config.js, for the handful of spots that need a literal color
// value instead of a className: Animated-component styles (className doesn't
// reach react-native-reanimated's Animated.View/Animated.Text), gradients,
// and native props like StatusBar's `backgroundColor`.
export const BrandColors = {
  buttonsPrimary: '#2659ff',
  contentPrimary: '#202020',
  contentSecondary: '#4c4c4c',
  contentDivider: '#e8e8e8',
  contentOutline: '#a3a3a3',
  surfaceBg: '#f9f9f9',
  surfaceNav: '#fffefc',
} as const;
