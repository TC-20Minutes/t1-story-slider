// Light/dark colors for the native tab bar (app-tabs.tsx). The rest of the
// app's colors come from the `20min` / `content` / `surface` / `buttons`
// tokens in tailwind.config.js instead.
export const Colors = {
  light: {
    text: '#000000',
    background: '#ffffff',
    backgroundElement: '#F0F0F3',
  },
  dark: {
    text: '#ffffff',
    background: '#000000',
    backgroundElement: '#212225',
  },
} as const;
