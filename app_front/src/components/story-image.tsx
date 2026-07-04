import React, { useState, useEffect } from 'react';
import { View, Image, Text, Pressable, ImageSourcePropType, LayoutChangeEvent, AccessibilityInfo } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  ReduceMotion,
  useSharedValue,
  useDerivedValue,
  useAnimatedStyle,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
  runOnJS,
  SharedValue,
} from 'react-native-reanimated';
import { useVideoPlayer, VideoView, VideoSource } from 'expo-video';
import { playButtonIcon } from '@/constants/images';
import { StoryPoll, StoryPollData } from './story-poll';
import { StoryOpinion, StoryOpinionData } from './story-opinion';
import { StoryInfographic, StoryInfographicData } from './story-infographic';
import { StoryProgressBar, ProgressBarProps } from './story-progress-bar';
import { StoryEyebrow } from './story-eyebrow';
import { useSlideEntrance } from './use-slide-entrance';
import { StoryRadius } from '@/constants/story-ui';

export interface StorySlide {
  image?: ImageSourcePropType;
  video?: VideoSource;
  poster?: ImageSourcePropType;
  label?: string;
  title?: string;
  bullets?: string[];
  isCover?: boolean;
  isAd?: boolean;
  adImage?: ImageSourcePropType;
  poll?: StoryPollData;
  opinion?: StoryOpinionData;
  infographic?: StoryInfographicData;
}

interface StoryImageProps {
  slides: StorySlide[];
  className?: string;
  badge?: string;
  onActiveChange?: (index: number, slide: StorySlide) => void;
}

const SWIPE_DISTANCE_RATIO = 0.2; // fraction of width to drag before committing
const SWIPE_VELOCITY_THRESHOLD = 800;
// Tinder-style card-deck throw: the top card tilts + drops diagonally as it's
// dragged and flings off in the swipe direction, revealing the next card that
// scales up from behind the stack.
const CARD_ROT = 7; // deg of tilt at a full-width drag
const CARD_DIP = 40; // px the card sinks (diagonally down) at a full-width drag
const PEEK_SCALE = 0.95; // the resting size of the card sitting behind the deck
const THROW_RATIO = 1.35; // how far off-screen (× width) the thrown card flies
// Snap timing/easing is the shared "settle" from story-ui (no bounce/elastic),
// so the carousel snap matches every panel reveal.

// Label (eyebrow pill) + title + progress, shared by both caption variants.
// Text content is unchanged; only weight/size/spacing are tuned per variant.
function CaptionText({
  slide,
  progressBar,
  variant,
}: {
  slide: StorySlide;
  progressBar: ProgressBarProps;
  variant: 'cover' | 'bar';
}) {
  // Cover: hero title (26px SemiBold), Medium eyebrow (matches the feed).
  // Bar slides (2,3): the emphasis is inverted — Bold eyebrow, Medium title.
  const titleClass =
    variant === 'cover'
      ? 'text-[26px] font-matter-semibold'
      : 'text-lg font-matter';
  // Bar slides now sit on the pale ice glass (like the poll), so their text is
  // dark ink instead of white; the eyebrow becomes the brand-blue accent.
  const isBar = variant === 'bar';
  return (
    <View>
      {/* Eyebrow + title/bullets as one tight group (gap-1, like the feed's
          category + headline on article 2); the progress sits below with air. */}
      <View className="gap-1">
        {slide.label ? (
          <StoryEyebrow
            label={slide.label}
            bold={isBar}
            large={isBar}
            tone={isBar ? 'ink' : 'light'}
          />
        ) : null}
        {slide.bullets ? (
          <View className="gap-1.5 mt-0.5">
            {slide.bullets.map((b, i) => (
              <View key={i} className="flex-row gap-2">
                <Text className="text-content-secondary text-[15px] leading-[1.22]">•</Text>
                <Text className="text-content-primary text-[15px] font-matter leading-[1.22] flex-1">{b}</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text className={`text-white ${titleClass} leading-[1.16] tracking-[-0.01em]`}>
            {slide.title}
          </Text>
        )}
      </View>
      <View className="mt-3">
        <StoryProgressBar {...progressBar} variant={isBar ? 'light' : 'dark'} />
      </View>
    </View>
  );
}

function SlideCaption({
  slide,
  progressBar,
  isActive,
}: {
  slide: StorySlide;
  progressBar: ProgressBarProps;
  isActive: boolean;
}) {
  const entrance = useSlideEntrance(isActive);

  // Cover (title slide): a full-bleed brand-blue scrim, dark blue at the bottom
  // fading up through the hero blue to the photo — exact CI/CD blues (Dark Blue
  // #07184D → Blue #2659FF), no purple.
  if (slide.isCover) {
    return (
      <View
        className="absolute inset-0 bg-gradient-to-b from-transparent from-25% via-buttons-primary via-[80%] to-[#0D2880]"
        style={{ pointerEvents: 'box-none' }}
      >
        <Animated.View style={[{ position: 'absolute', left: 0, right: 0, bottom: 0 }, entrance]}>
          <View className="px-4 pb-5">
            <CaptionText slide={slide} progressBar={progressBar} variant="cover" />
          </View>
        </Animated.View>
      </View>
    );
  }

  // Bar slides (2, 3): a defined frosted-glass box — full width, clearly bounded
  // (rounded top edge + soft shadow), roughly a third of the image tall — rather
  // than a fade. The photo shows softly through the dark-blue glass; text stays
  // white. (Inline styles: NativeWind classNames don't reach Animated.View.)
  return (
    <Animated.View style={[{ position: 'absolute', left: 0, right: 0, bottom: 0 }, entrance]}>
      <View
        // Frosted CD "ice" glass (Cool Grey #EDF4FF), same as the poll body.
        // SOLID inline tint + backdrop-blur — NOT a NativeWind `bg-gradient-*`
        // (those don't render reliably across browsers; they showed blank on
        // the user's browser). Full-width, square top edge (no radius), hugs
        // its content.
        className="backdrop-blur-2xl px-4 pt-4 pb-4"
        style={{
          backgroundColor: 'rgba(237,244,255,0.72)',
          // Fine inner top highlight — reads as a real frosted-glass edge.
          boxShadow: 'inset 0px 1px 0px rgba(255,255,255,0.5)',
        }}
      >
        <CaptionText slide={slide} progressBar={progressBar} variant="bar" />
      </View>
    </Animated.View>
  );
}

// Nav for slides with no caption of their own (video, ad): the segmented
// progress sits directly on a soft bottom scrim — no glass pill, keeping it
// clean and letting the thin segments do the work.
function BottomScrimNav({ progressBar }: { progressBar: ProgressBarProps }) {
  return (
    <View
      className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/40 to-transparent px-4 pt-12 pb-4"
      style={{ pointerEvents: 'box-none' }}
    >
      <StoryProgressBar {...progressBar} variant="dark" />
    </View>
  );
}

function VideoSlide({
  source,
  poster,
  width,
  isActive,
  progressBar,
}: {
  source: VideoSource;
  poster?: ImageSourcePropType;
  width: number;
  isActive: boolean;
  progressBar: ProgressBarProps;
}) {
  const player = useVideoPlayer(source, (p) => {
    p.loop = false;
  });
  const [isPlaying, setIsPlaying] = useState(false);
  // Once playback has started at least once, pausing should freeze on the
  // video's own last frame (VideoView keeps showing it) rather than snapping
  // back to the static poster thumbnail — the poster only makes sense before
  // the video has ever played.
  const [hasStarted, setHasStarted] = useState(false);
  // Idle breathing loop on the button; overridden by exitProgress once tapped.
  const pulse = useSharedValue(1);
  // One-shot fade+grow when the video starts, so the poster/button dissolve
  // away instead of hard-cutting out the instant playback begins.
  const exitProgress = useSharedValue(0);

  useEffect(() => {
    const sub = player.addListener('playingChange', (e) => {
      setIsPlaying(e.isPlaying);
      if (e.isPlaying) setHasStarted(true);
    });
    return () => sub.remove();
  }, [player]);

  useEffect(() => {
    if (!isActive) player.pause();
  }, [isActive, player]);

  useEffect(() => {
    pulse.value = withRepeat(
      withSequence(
        withTiming(1.08, { duration: 900, easing: Easing.inOut(Easing.quad) }),
        withTiming(1, { duration: 900, easing: Easing.inOut(Easing.quad) })
      ),
      -1
    );
  }, [pulse]);

  useEffect(() => {
    exitProgress.value = withTiming(isPlaying ? 1 : 0, {
      duration: 320,
      easing: Easing.out(Easing.quad),
    });
  }, [isPlaying, exitProgress]);

  const overlayStyle = useAnimatedStyle(() => ({
    opacity: 1 - exitProgress.value,
  }));
  const buttonStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pulse.value * (1 + exitProgress.value * 0.4) }],
  }));

  return (
    <View style={{ width, height: '100%' }}>
      {/* The overlay below goes pointerEvents:'none' once playing, so taps
          land here instead — pausing brings isPlaying back to false, which
          fades the poster/dark-tint/button back in via the same animation
          that hid them. */}
      <Pressable onPress={() => player.pause()} style={{ width: '100%', height: '100%' }}>
        <VideoView
          player={player}
          style={{ width: '100%', height: '100%' }}
          contentFit="cover"
          nativeControls={false}
        />
      </Pressable>
      <Animated.View
        style={[
          { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 },
          overlayStyle,
          { pointerEvents: isPlaying ? 'none' : 'auto' },
        ]}
      >
        {poster && !hasStarted && (
          <Image
            source={poster}
            style={{ position: 'absolute', width: '100%', height: '100%' }}
            resizeMode="cover"
          />
        )}
        {/* Cool-Grey "ice" (CD #EDF4FF) wash over the paused video/poster with a
            very fine glass blur — subtle enough that the video stays clearly
            visible behind it. Matches the bar/poll glass (not the blue wash).
            Sits inside the same fading group as the poster/button, so it
            dissolves together once playback starts. */}
        <View
          className="backdrop-blur-[2px]"
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(237,244,255,0.3)',
          }}
        />
        <Pressable onPress={() => player.play()} className="absolute inset-0 items-center justify-center">
          {/* A fine glow around the play mark, in the 20-Minuten light blue
              (#2659FF) to match the icon's own edge/mark. CSS `drop-shadow`
              filters trace the PNG's alpha silhouette (NOT its rectangular box),
              so no SVG conversion is needed — the glow hugs the icon's shape.
              Two layered zero-offset shadows: a tight bright core + a wider soft
              halo. `filter` isn't in RN's style resolver, so it's a NativeWind
              className on a plain wrapper; the pulse stays on the inner
              Animated.View. */}
          <View className="[filter:drop-shadow(0_0_4px_rgba(38,89,255,0.75))_drop-shadow(0_0_11px_rgba(38,89,255,0.4))]">
            <Animated.View style={buttonStyle}>
              <Image source={playButtonIcon} style={{ width: 68, height: 68 }} resizeMode="contain" />
            </Animated.View>
          </View>
        </Pressable>
      </Animated.View>
      {/* Nav stays available while a video plays too. */}
      <BottomScrimNav progressBar={progressBar} />
    </View>
  );
}

// One card in the deck, positioned purely from the continuous `pos` (the
// fractional active-card position). Its offset `o = i - pos` is 0 at the top,
// negative while being thrown off, positive while sitting behind the stack.
// Because every card is a smooth function of one shared value, there is no
// discrete reset when the active card changes — nothing snaps, nothing flashes.
// NativeWind classNames don't reach Animated.View, so the transform is inline.
function StackCard({
  i,
  pos,
  width,
  active,
  zIndex,
  reduceMotion,
  children,
}: {
  i: number;
  pos: SharedValue<number>;
  width: number;
  active: boolean;
  // STATIC stacking order (set in React from the card's position, never inside
  // the worklet): a per-frame zIndex flip is what made real browsers flicker.
  zIndex: number;
  // When the OS "reduce motion" setting is on, the card just slides + fades —
  // no tilt or diagonal dip (rotation is the motion-sickness trigger).
  reduceMotion: boolean;
  children: React.ReactNode;
}) {
  const style = useAnimatedStyle(() => {
    const o = i - pos.value;
    if (o <= 0) {
      // Top card / the card being thrown off (tilts + sinks diagonally away).
      const t = Math.min(-o, 1); // 0 = centred, 1 = fully off-screen
      return {
        transform: [
          { translateX: -t * THROW_RATIO * width },
          { translateY: reduceMotion ? 0 : t * CARD_DIP },
          { rotateZ: reduceMotion ? '0deg' : `${-t * CARD_ROT}deg` },
        ],
        // Fade the last stretch of the exit so nothing pops at the edge.
        opacity: Math.max(0, Math.min(1, 1 - (t - 0.8) / 0.2)),
      };
    }
    // Cards resting behind the stack — scale up toward the top as o → 0, and
    // fade in gently between o≈1.5 and o=1 so a deeper card never hard-pops.
    const b = Math.min(o, 1);
    return {
      transform: [{ scale: 1 - b * (1 - PEEK_SCALE) }],
      opacity: Math.max(0, Math.min(1, 1 - (o - 1) / 0.5)),
    };
  });

  return (
    <Animated.View
      pointerEvents={active ? 'auto' : 'none'}
      style={[{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex }, style]}
    >
      <View
        style={{
          flex: 1,
          borderTopLeftRadius: StoryRadius.slider,
          borderTopRightRadius: StoryRadius.slider,
          overflow: 'hidden',
        }}
      >
        {children}
      </View>
    </Animated.View>
  );
}

// Tinder-style card-deck for the T1 hero — the top card drag-follows the finger
// with a tilt, flings off diagonally in the swipe direction, and the next card
// scales up from behind the stack. Tappable prev/next arrows do the same throw.
// Each slide's caption travels with its own card, not shared across all slides.
export const StoryImage: React.FC<StoryImageProps> = ({ slides, className, badge, onActiveChange }) => {
  const [index, setIndex] = useState(0);
  const [width, setWidth] = useState(0);
  // `pos` is the single source of truth for the deck: the fractional active-card
  // position. Every card's transform is a continuous function of it, so nothing
  // snaps when the active index commits. The progress dots read a logical scroll
  // offset derived from it (so their live morph keeps working unchanged).
  const pos = useSharedValue(0);
  const dotsTranslateX = useDerivedValue(() => -pos.value * width, [width]);
  const commitDistance = width * SWIPE_DISTANCE_RATIO;

  // Honour the OS "reduce motion" setting for the drag itself (the timing/spring
  // configs already do via ReduceMotion.System; this covers the live tilt/dip).
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((v) => mounted && setReduceMotion(v));
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  useEffect(() => {
    onActiveChange?.(index, slides[index]);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  // Settle onto `target` with a spring — it carries the fling's momentum and
  // stays interruptible, so it feels lighter than a fixed-duration tween. The
  // spring is over-damped (no overshoot): a pos overshoot past the target would
  // briefly throw the just-landed card the wrong way. `velocity` is in pos units
  // (1 = one card width); arrow taps pass 0.
  const animateTo = (target: number, velocity = 0) => {
    const clamped = Math.max(0, Math.min(target, slides.length - 1));
    pos.value = withSpring(clamped, {
      velocity,
      damping: 30,
      stiffness: 240,
      mass: 1,
      overshootClamping: true,
      reduceMotion: ReduceMotion.System,
    });
    // Commit the index right away: positions are driven by `pos`, so updating
    // which slides mount / the counter / isActive can't cause a visual jump.
    if (clamped !== index) setIndex(clamped);
  };

  const onLayout = (e: LayoutChangeEvent) => {
    const w = e.nativeEvent.layout.width;
    if (w !== width) {
      setWidth(w);
      pos.value = index;
    }
  };

  const pan = Gesture.Pan()
    .activeOffsetX([-8, 8])
    .failOffsetY([-35, 35])
    .onUpdate((e) => {
      // Drag-follow: left drag pushes pos toward the next card, right toward prev.
      pos.value = index - e.translationX / width;
    })
    .onEnd((e) => {
      let target = index;
      if (e.translationX <= -commitDistance || e.velocityX <= -SWIPE_VELOCITY_THRESHOLD) {
        target = index + 1;
      } else if (e.translationX >= commitDistance || e.velocityX >= SWIPE_VELOCITY_THRESHOLD) {
        target = index - 1;
      }
      // Feed the fling's momentum into the spring (pos units: 1 = one width).
      // pos moves opposite to the finger, hence the negative sign.
      const velocity = width > 0 ? -e.velocityX / width : 0;
      runOnJS(animateTo)(target, velocity);
    });

  return (
    <GestureDetector gesture={pan}>
      <View
        className={className ?? 'w-full h-72 bg-gray-300'}
        style={{ overflow: 'hidden' }}
        onLayout={onLayout}
      >
        {width > 0 &&
          slides.map((slide, i) => {
            // Every slide stays mounted and is positioned purely by `pos`, so
            // swapping the active card never remounts an Image (which caused the
            // brief flashes of other slides). Off-deck cards sit at opacity 0.
            const progressBar: ProgressBarProps = {
              index,
              total: slides.length,
              translateX: dotsTranslateX,
              trackWidth: width,
              onPrev: () => animateTo(index - 1),
              onNext: () => animateTo(index + 1),
            };

            const active = i === index;
            const rel = i - index;
            // Static stacking (never changes mid-animation): the card leaving to
            // the left (forward) OR flying in from the left (backward) is rel -1
            // and must ride on top; the current top is next, upcoming sits under.
            const zIndex = rel === -1 ? 30 : rel === 0 ? 20 : rel === 1 ? 10 : 0;
            return (
              <StackCard key={i} i={i} pos={pos} width={width} active={active} zIndex={zIndex} reduceMotion={reduceMotion}>
                {/* Base layer — always mounted (images preloaded, never remount).
                    The video player mounts only for the active card; otherwise
                    its poster stands in. */}
                {slide.isAd ? (
                  <Image source={slide.adImage} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                ) : slide.video ? (
                  active ? (
                    <VideoSlide
                      source={slide.video}
                      poster={slide.poster}
                      width={width}
                      isActive
                      progressBar={progressBar}
                    />
                  ) : slide.poster ? (
                    <Image source={slide.poster} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                  ) : null
                ) : (
                  <Image source={slide.image} style={{ width: '100%', height: '100%' }} resizeMode="cover" />
                )}

                {/* Glass/blur overlays render ONLY for the active card. All 8
                    cards share one position in the stack, so every mounted
                    backdrop-blur would composite over the same region each frame
                    — that GPU thrash is what flickered on real browsers. Behind
                    cards stay as plain images and their caption fades in once they
                    land (become active). */}
                {active &&
                  (slide.poll ? (
                    <StoryPoll
                      question={slide.poll.question}
                      options={slide.poll.options}
                      progressBar={progressBar}
                      isActive
                    />
                  ) : slide.infographic ? (
                    <>
                      <StoryInfographic
                        title={slide.infographic.title}
                        unit={slide.infographic.unit}
                        stats={slide.infographic.stats}
                        isActive
                      />
                      <BottomScrimNav progressBar={progressBar} />
                    </>
                  ) : slide.opinion ? (
                    <StoryOpinion
                      title={slide.opinion.title}
                      statements={slide.opinion.statements}
                      progressBar={progressBar}
                      isActive
                    />
                  ) : slide.isAd ? (
                    <BottomScrimNav progressBar={progressBar} />
                  ) : slide.video ? null : (
                    <SlideCaption slide={slide} progressBar={progressBar} isActive />
                  ))}
              </StackCard>
            );
          })}

        {/* Fixed chrome over the whole carousel (does not travel with the
            slides). The badge sits flush in the top-left corner (rectangular,
            v2 style) — clipped to the card's rounded corner by this container's
            own overflow:hidden. Hidden on the ad slide. */}
        {badge && !slides[index]?.isAd && (
          <View
            pointerEvents="none"
            className="absolute top-0 left-0 bg-20min-purple"
            style={{
              // Flush in the corner: the top-left rounds exactly with the card
              // corner (seamless), the free inner corner gets a small rounding,
              // and generous left/top padding keeps the text clear of the curve.
              borderTopLeftRadius: StoryRadius.slider,
              borderBottomRightRadius: 8,
              paddingLeft: 14,
              paddingRight: 11,
              paddingTop: 7,
              paddingBottom: 8,
              // Above the whole card deck (cards carry a static zIndex up to 30).
              zIndex: 40,
            }}
          >
            <Text className="text-white text-[11px] font-matter-medium tracking-normal">{badge}</Text>
          </View>
        )}
        <View pointerEvents="none" style={{ position: 'absolute', top: 12, right: 12, zIndex: 40 }}>
          <View
            style={{
              backgroundColor: 'rgba(7,24,77,0.42)',
              borderRadius: 999,
              paddingHorizontal: 9,
              paddingVertical: 3,
            }}
          >
            <Text style={{ color: '#ffffff', fontSize: 12, fontFamily: 'Matter-Medium' }}>
              {index + 1}/{slides.length}
            </Text>
          </View>
        </View>
      </View>
    </GestureDetector>
  );
};
