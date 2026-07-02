import React, { useState } from 'react';
import { View, Image, Text, ImageSourcePropType } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';

type StorySource = string | ImageSourcePropType;

interface StoryImageProps {
  images: StorySource[];
  className?: string;
  overlayLabel?: string;
  overlayTitle?: string;
}

function toSource(source: StorySource): ImageSourcePropType {
  return typeof source === 'string' ? { uri: source } : source;
}

const SWIPE_THRESHOLD = 40;

// Content-bar top edge for slides after the cover — traced from
// assets/design-references/hero-image_element/CONTENT_BALKEN.png (a rounded
// top-left corner easing into a shallow diagonal toward the right edge).
const CONTENT_BALKEN_CLIP =
  '[clip-path:polygon(0%_89%,10%_0%,20%_8%,30%_19%,50%_43%,70%_66%,90%_89%,100%_100%,100%_100%,0%_100%)]';

// Horizontal swipe story on the T1 hero image — swipe left/right to move between
// slides, like an Instagram multi-photo post. Stays the same size/position, it
// never opens or enlarges.
export const StoryImage: React.FC<StoryImageProps> = ({
  images: slides,
  className,
  overlayLabel,
  overlayTitle,
}) => {
  const [index, setIndex] = useState(0);

  const goNext = () => setIndex((i) => Math.min(i + 1, slides.length - 1));
  const goPrev = () => setIndex((i) => Math.max(i - 1, 0));

  const pan = Gesture.Pan()
    .activeOffsetX([-8, 8])
    .failOffsetY([-35, 35])
    .onEnd((e) => {
      if (e.translationX <= -SWIPE_THRESHOLD) {
        runOnJS(goNext)();
      } else if (e.translationX >= SWIPE_THRESHOLD) {
        runOnJS(goPrev)();
      }
    });

  const hasOverlay = overlayLabel && overlayTitle;
  const isCover = index === 0;

  return (
    <GestureDetector gesture={pan}>
      <View className={className ?? 'w-full h-72 bg-gray-300'} style={{ overflow: 'hidden' }}>
        {/* Local require()'d images carry intrinsic pixel dimensions that otherwise
            override className sizing — an explicit inline style always wins. */}
        <Image
          source={toSource(slides[index])}
          style={{ width: '100%', height: '100%' }}
          resizeMode="cover"
        />

        {/* Horizontal dot indicator, top edge — purely decorative, must not intercept
            touches meant for the swipe gesture underneath */}
        <View
          className="absolute top-2 left-0 right-0 flex-row items-center justify-center gap-1.5"
          style={{ pointerEvents: 'none' }}
        >
          {slides.map((_, i) => (
            <View
              key={i}
              className={
                i === index
                  ? 'h-1.5 w-4 rounded-full bg-white'
                  : 'h-1.5 w-1.5 rounded-full bg-white/60'
              }
            />
          ))}
        </View>

        {/* Caption stays fixed while the photo underneath is swiped through — only the
            background treatment differs: a soft fade on the cover slide, a solid content
            bar on the following slides (see assets/design-references/hero-image_element/). */}
        {hasOverlay &&
          (isCover ? (
            <View
              className="absolute inset-0 bg-gradient-to-b from-transparent from-30% to-buttons-primary"
              style={{ pointerEvents: 'none' }}
            >
              <View className="absolute bottom-0 left-0 right-0 px-4 pb-4 gap-1">
                <Text className="text-white text-xs font-medium uppercase tracking-wider">
                  {overlayLabel}
                </Text>
                <Text className="text-white text-xl font-semibold leading-tight">
                  {overlayTitle}
                </Text>
              </View>
            </View>
          ) : (
            <View className="absolute bottom-0 left-0 right-0" style={{ pointerEvents: 'none' }}>
              <View className={`h-11 bg-buttons-primary ${CONTENT_BALKEN_CLIP}`} />
              <View className="bg-buttons-primary px-4 pb-4 gap-1 -mt-px">
                <Text className="text-white text-xs font-medium uppercase tracking-wider">
                  {overlayLabel}
                </Text>
                <Text className="text-white text-xl font-semibold leading-tight">
                  {overlayTitle}
                </Text>
              </View>
            </View>
          ))}
      </View>
    </GestureDetector>
  );
};
