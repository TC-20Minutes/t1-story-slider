import React, { useState } from 'react';
import { View, Image, Text, Pressable, ImageSourcePropType, LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';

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

const SWIPE_DISTANCE_RATIO = 0.2; // fraction of width to drag before committing
const SWIPE_VELOCITY_THRESHOLD = 800;
const SNAP_DURATION = 220;

// Horizontal swipe carousel for the T1 hero image — drag-follows the finger and
// snaps between slides like a real image carousel, plus tappable prev/next
// arrows. Stays the same size/position, it never opens or enlarges.
export const StoryImage: React.FC<StoryImageProps> = ({
  images: slides,
  className,
  overlayLabel,
  overlayTitle,
}) => {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const translateX = useSharedValue(0);

  const snapTo = (i: number) => {
    const clamped = Math.max(0, Math.min(i, slides.length - 1));
    translateX.value = withTiming(-clamped * width, { duration: SNAP_DURATION });
    setIndex(clamped);
  };

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w !== width) {
      setWidth(w);
      translateX.value = -index * w;
    }
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-8, 8])
    .failOffsetY([-35, 35])
    .onUpdate((e) => {
      translateX.value = -index * width + e.translationX;
    })
    .onEnd((e) => {
      const commitDistance = width * SWIPE_DISTANCE_RATIO;
      let target = index;
      if (e.translationX <= -commitDistance || e.velocityX <= -SWIPE_VELOCITY_THRESHOLD) {
        target = index + 1;
      } else if (e.translationX >= commitDistance || e.velocityX >= SWIPE_VELOCITY_THRESHOLD) {
        target = index - 1;
      }
      target = Math.max(0, Math.min(target, slides.length - 1));
      translateX.value = withTiming(-target * width, { duration: SNAP_DURATION });
      runOnJS(setIndex)(target);
    });

  const trackStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: translateX.value }],
  }));

  const hasOverlay = overlayLabel && overlayTitle;
  const isCover = index === 0;

  return (
    <GestureDetector gesture={pan}>
      <View
        className={className ?? 'w-full h-72 bg-gray-300'}
        style={{ overflow: 'hidden' }}
        onLayout={onLayout}
      >
        {width > 0 && (
          <Animated.View
            style={[{ flexDirection: 'row', width: width * slides.length, height: '100%' }, trackStyle]}
          >
            {slides.map((slide, i) => (
              // Local require()'d images carry intrinsic pixel dimensions that otherwise
              // override className sizing — an explicit inline style always wins.
              <Image
                key={i}
                source={toSource(slide)}
                style={{ width, height: '100%' }}
                resizeMode="cover"
              />
            ))}
          </Animated.View>
        )}

        {/* Prev/next arrows */}
        {index > 0 && (
          <Pressable
            onPress={() => snapTo(index - 1)}
            className="absolute left-2 top-1/2 -mt-4 w-8 h-8 rounded-full bg-black/35 items-center justify-center"
          >
            <Text className="text-white text-base font-bold">‹</Text>
          </Pressable>
        )}
        {index < slides.length - 1 && (
          <Pressable
            onPress={() => snapTo(index + 1)}
            className="absolute right-2 top-1/2 -mt-4 w-8 h-8 rounded-full bg-black/35 items-center justify-center"
          >
            <Text className="text-white text-base font-bold">›</Text>
          </Pressable>
        )}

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
            <View
              className="absolute bottom-0 left-0 right-0 bg-buttons-primary rounded-tl-[44px] px-4 pt-9 pb-4 gap-1"
              style={{ pointerEvents: 'none' }}
            >
              <Text className="text-white text-xs font-medium uppercase tracking-wider">
                {overlayLabel}
              </Text>
              <Text className="text-white text-xl font-semibold leading-tight">
                {overlayTitle}
              </Text>
            </View>
          ))}
      </View>
    </GestureDetector>
  );
};
