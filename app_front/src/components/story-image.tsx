import React, { useState, useEffect } from 'react';
import { View, Image, Text, Pressable, ImageSourcePropType, LayoutChangeEvent } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from 'react-native-reanimated';
import { useVideoPlayer, VideoView } from 'expo-video';
import { playButtonIcon } from '@/constants/images';
import { StoryPoll, StoryPollData } from './story-poll';
import { StoryOpinion, StoryOpinionData } from './story-opinion';

export interface StorySlide {
  image?: ImageSourcePropType;
  video?: ImageSourcePropType;
  poster?: ImageSourcePropType;
  label?: string;
  title?: string;
  isCover?: boolean;
  isAd?: boolean;
  adImage?: ImageSourcePropType;
  poll?: StoryPollData;
  opinion?: StoryOpinionData;
}

interface StoryImageProps {
  slides: StorySlide[];
  className?: string;
  onActiveChange?: (index: number, slide: StorySlide) => void;
}

const SWIPE_DISTANCE_RATIO = 0.2; // fraction of width to drag before committing
const SWIPE_VELOCITY_THRESHOLD = 800;
const SNAP_DURATION = 220;

function SlideCaption({ slide }: { slide: StorySlide }) {
  if (slide.isCover) {
    return (
      <View
        className="absolute inset-0 bg-gradient-to-b from-transparent from-30% to-buttons-primary"
        style={{ pointerEvents: 'none' }}
      >
        <View className="absolute bottom-0 left-0 right-0 px-4 pb-4 gap-1">
          <Text className="text-white text-xs font-medium uppercase tracking-wider">
            {slide.label}
          </Text>
          <Text className="text-white text-xl font-semibold leading-tight">{slide.title}</Text>
        </View>
      </View>
    );
  }
  return (
    <View
      className="absolute bottom-0 left-0 right-0 bg-buttons-primary rounded-tl-[44px] px-4 pt-9 pb-4 gap-1"
      style={{ pointerEvents: 'none' }}
    >
      <Text className="text-white text-xs font-medium uppercase tracking-wider">
        {slide.label}
      </Text>
      <Text className="text-white text-xl font-semibold leading-tight">{slide.title}</Text>
    </View>
  );
}

function VideoSlide({
  source,
  poster,
  width,
  isActive,
}: {
  source: ImageSourcePropType;
  poster?: ImageSourcePropType;
  width: number;
  isActive: boolean;
}) {
  const player = useVideoPlayer(source, (p) => {
    p.loop = false;
  });
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const sub = player.addListener('playingChange', (e) => setIsPlaying(e.isPlaying));
    return () => sub.remove();
  }, [player]);

  useEffect(() => {
    if (!isActive) player.pause();
  }, [isActive, player]);

  return (
    <View style={{ width, height: '100%' }}>
      <VideoView
        player={player}
        style={{ width: '100%', height: '100%' }}
        contentFit="cover"
        nativeControls={false}
      />
      {!isPlaying && (
        <>
          {poster && (
            <Image
              source={poster}
              style={{ position: 'absolute', width: '100%', height: '100%' }}
              resizeMode="cover"
            />
          )}
          <Pressable
            onPress={() => player.play()}
            className="absolute inset-0 items-center justify-center"
          >
            <Image source={playButtonIcon} style={{ width: 88, height: 88 }} resizeMode="contain" />
          </Pressable>
        </>
      )}
    </View>
  );
}

// Horizontal swipe carousel for the T1 hero image — drag-follows the finger and
// snaps between slides like a real image carousel, plus tappable prev/next
// arrows. Each slide's caption travels with its own photo/video (Instagram
// Stories style), not a caption shared across all slides. Stays the same
// size/position, it never opens or enlarges.
export const StoryImage: React.FC<StoryImageProps> = ({ slides, className, onActiveChange }) => {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);
  const translateX = useSharedValue(0);

  useEffect(() => {
    onActiveChange?.(index, slides[index]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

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
              <View key={i} style={{ width, height: '100%' }}>
                {slide.isAd ? (
                  // Ad creative shown as-is (own branding/CTA) — no 20 Minuten chrome
                  // around it, just the swipe dots so it's clear more slides follow.
                  // Filled edge-to-edge (cover) rather than letterboxed so it actually
                  // reads as "bigger", matching the other full-bleed slide photos.
                  <Image
                    source={slide.adImage}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                ) : slide.video ? (
                  <VideoSlide
                    source={slide.video}
                    poster={slide.poster}
                    width={width}
                    isActive={i === index}
                  />
                ) : (
                  <Image
                    source={slide.image}
                    style={{ width: '100%', height: '100%' }}
                    resizeMode="cover"
                  />
                )}
                {slide.poll ? (
                  <StoryPoll question={slide.poll.question} options={slide.poll.options} />
                ) : slide.opinion ? (
                  <StoryOpinion title={slide.opinion.title} statements={slide.opinion.statements} />
                ) : (
                  !slide.video && !slide.isAd && <SlideCaption slide={slide} />
                )}
              </View>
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
      </View>
    </GestureDetector>
  );
};
