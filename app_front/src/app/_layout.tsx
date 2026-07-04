import { DarkTheme, DefaultTheme, ThemeProvider } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useColorScheme } from 'react-native';
import { useFonts } from 'expo-font';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

// The root layout, not a specific screen, is the one place every route is
// guaranteed to load through — the right spot to pull in Tailwind's base/
// component/utility layers once for the whole app.
import '@/global.css';
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();
  // Matter is 20 Minuten's brand typeface (per the brand guidelines). Loaded as
  // five explicit weight families so each type role can pick its exact weight;
  // registering these makes both native (fontFamily) and web (@font-face,
  // injected by expo-font) resolve them.
  useFonts({
    'Matter-Light': require('../../assets/fonts/Matter-Light.otf'),
    'Matter-Regular': require('../../assets/fonts/Matter-Regular.otf'),
    'Matter-Medium': require('../../assets/fonts/Matter-Medium.otf'),
    'Matter-SemiBold': require('../../assets/fonts/Matter-SemiBold.otf'),
    'Matter-Bold': require('../../assets/fonts/Matter-Bold.otf'),
  });

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
        <AnimatedSplashOverlay />
        <AppTabs />
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
