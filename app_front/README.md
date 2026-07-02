# 20 Minuten — App Prototype

Expo / React Native app prototyping the 20 Minuten mobile news feed, generated from
the Figma design and built out from there. Runs as a real mobile app (iOS/Android)
and, for this prototype, primarily as a web build for quick iteration and review.

## Stack

- **Expo Router** (file-based routing) — screens live in `src/app/`
- **NativeWind** (Tailwind for React Native) — see `tailwind.config.js` for the
  20 Minuten color/spacing tokens
- **react-native-gesture-handler** + **react-native-reanimated** — powers the T1
  story swipe (`src/components/story-image.tsx`)

## Run it

```bash
npm install   # first time only
npm run web
```

Opens at `http://localhost:8081`. On a phone (same Wi-Fi), use your machine's LAN
IP instead of `localhost`.

For native: `npm run ios` / `npm run android` (untested this round — the web build
is what's been actively developed and verified so far).

## Structure

```
src/
├── app/            # routes (Expo Router): index (News feed), video, profil, _layout
├── components/     # article-teaser (T1), article-card, story-image (swipe), app-tabs, category-chip
└── constants/      # images.ts (Figma asset URLs + local story photos), theme.ts
assets/
└── images/story/   # real photos for the T1 swipe story (see root ../assets/story-content/
                     # for the original, uncropped source files)
```

## Known gaps / next steps

- The T1 story has 3 real photos wired in; 4 slides are still placeholder images
  (see the comment in `src/constants/images.ts`, `storySlides`).
- Real 20 Minuten brand fonts ("Matter") are supplied at
  `../assets/brand/fonts/` but not yet wired into the app (still using a system
  font fallback via NativeWind).
- Native (iOS/Android) build hasn't been tested — only the web target has been
  actively developed and verified.
