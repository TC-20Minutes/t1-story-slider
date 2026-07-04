import React from 'react';
import { Text } from 'react-native';

// A plain kicker line. Size/tracking match the feed's category labels (article 2
// "SOCIAL-MEDIA-STRESS"): text-xs, uppercase, tracking-[0.02em]. Weight varies by
// slide — the cover uses Medium; the bar slides use Bold (with a Medium title).
export function StoryEyebrow({
  label,
  bold = false,
  large = false,
  tone = 'light',
}: {
  label: string;
  bold?: boolean;
  large?: boolean;
  // 'light' = white (over photo/blue); 'ink' = brand blue (over the pale ice glass).
  tone?: 'light' | 'ink';
}) {
  const weight = bold ? 'font-matter-bold' : 'font-matter-medium';
  const size = large ? 'text-base' : 'text-xs';
  const color = tone === 'ink' ? 'text-buttons-primary' : 'text-white/90';
  return (
    <Text className={`${color} ${size} ${weight} uppercase tracking-[0.02em]`}>
      {label}
    </Text>
  );
}
