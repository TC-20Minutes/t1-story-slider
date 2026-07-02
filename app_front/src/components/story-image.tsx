import React, { useState } from 'react';
import { View, Image, ImageSourcePropType } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import { runOnJS } from 'react-native-reanimated';

type StorySource = string | ImageSourcePropType;

interface StoryImageProps {
  images: StorySource[];
  className?: string;
}

function toSource(source: StorySource): ImageSourcePropType {
  return typeof source === 'string' ? { uri: source } : source;
}

const SWIPE_THRESHOLD = 40;

// Horizontal swipe story on the T1 hero image — swipe left/right to move between
// slides, like an Instagram multi-photo post. Stays the same size/position, it
// never opens or enlarges.
export const StoryImage: React.FC<StoryImageProps> = ({ images: slides, className }) => {
  const [index, setIndex] = useState(0);

  const goNext = () => setIndex((i) => Math.min(i + 1, slides.length - 1));
  const goPrev = () => setIndex((i) => Math.max(i - 1, 0));

  const pan = Gesture.Pan()
    .activeOffsetX([-8, 8])
    .failOffsetY([-20, 20])
    .onEnd((e) => {
      if (e.translationX <= -SWIPE_THRESHOLD) {
        runOnJS(goNext)();
      } else if (e.translationX >= SWIPE_THRESHOLD) {
        runOnJS(goPrev)();
      }
    });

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

        {/* Horizontal dot indicator, top edge */}
        <View className="absolute top-2 left-0 right-0 flex-row items-center justify-center gap-1.5">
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
      </View>
    </GestureDetector>
  );
};
