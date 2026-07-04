import React, { useState } from 'react';
import { View, Pressable } from 'react-native';
import { StoryImage, StorySlide } from './story-image';
import { EngagementRow } from './engagement-row';
import { StoryShadow, StoryRadius } from '@/constants/story-ui';

interface ArticleTeaserProps {
  slides: StorySlide[];
  badge?: string;
  comments: number | string;
  likes: string | number;
  shares: number;
  onPress?: () => void;
}

// Ad slide grows to swallow the engagement row's space (480 + 44px, the row's
// own height) so the total card height never jumps when swiping onto/off of it.
// Tailwind can't see dynamically-built class strings, so both full class names
// need to appear literally in the source for the JIT compiler to generate them.
// The photo clips its OWN corners (StoryImage has overflow:hidden) — non-ad
// slides round only the top (the white card carries the bottom); the ad slide
// fills the whole card, so it rounds all four.
// White (not gray) backdrop: the card-deck's behind card sits slightly scaled,
// so a sliver of this backdrop shows during a swipe — white blends into the
// card/feed, a gray placeholder read as a flash.
const HERO_CLASS = 'w-full bg-white rounded-t-[22px] h-[480px]';
const HERO_CLASS_AD = 'w-full bg-white rounded-[22px] h-[524px]';

export const ArticleTeaser: React.FC<ArticleTeaserProps> = ({
  slides,
  badge,
  comments,
  likes,
  shares,
  onPress,
}) => {
  const [isAdActive, setIsAdActive] = useState(false);

  return (
    // Outer shell carries the big soft lift (no overflow:hidden, so the shadow
    // isn't clipped). Rounding lives on StoryImage's own root rather than on an
    // outer overflow:hidden ancestor — a second such ancestor was interfering
    // with the swipe gesture on real touch devices.
    <View style={{ borderRadius: StoryRadius.slider, boxShadow: StoryShadow.slider }}>
      <Pressable
        onPress={onPress}
        className="w-full bg-white"
        style={{ borderRadius: StoryRadius.slider }}
      >
        {/* Image, horizontally swipeable — each slide carries its own caption,
            which travels with it (Instagram Stories style). The COMMUNITY badge
            is rendered inside StoryImage so it clips flush into the card's
            rounded top-left corner (v2 style). */}
        <StoryImage
          slides={slides}
          badge={badge}
          className={isAdActive ? HERO_CLASS_AD : HERO_CLASS}
          onActiveChange={(_, slide) => setIsAdActive(!!slide.isAd)}
        />

        {/* Engagement metrics, below the image. Hidden while the ad slide is
            active; the image grows into this space instead. */}
        {!isAdActive && (
          <EngagementRow comments={comments} likes={likes} shares={shares} className="gap-3.5 px-3.5 py-3" />
        )}
      </Pressable>
    </View>
  );
};
