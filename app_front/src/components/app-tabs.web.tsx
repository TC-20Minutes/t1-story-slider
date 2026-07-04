import {
  Tabs,
  TabList,
  TabTrigger,
  TabSlot,
  TabTriggerSlotProps,
  TabListProps,
} from 'expo-router/ui';
import { Image, Pressable, Text, View } from 'react-native';

import { images } from '@/constants/images';

// `as const` keeps each `href` a literal route path instead of widening to
// `string`, which is what expo-router's typed `<TabTrigger href>` expects.
const TAB_ITEMS = [
  { name: 'news', href: '/', label: 'News', icon: images.newsIcon },
  { name: 'video', href: '/video', label: 'Video', icon: images.videoIcon },
  { name: 'profil', href: '/profil', label: 'Profil', icon: images.profileAvatar },
] as const;

export default function AppTabs() {
  return (
    <Tabs>
      <TabSlot style={{ height: '100%' }} />
      <TabList asChild>
        <BottomTabBar>
          {TAB_ITEMS.map((item) => (
            <TabTrigger key={item.name} name={item.name} href={item.href} asChild>
              <TabButton icon={item.icon} label={item.label} />
            </TabTrigger>
          ))}
        </BottomTabBar>
      </TabList>
    </Tabs>
  );
}

function TabButton({
  icon,
  label,
  isFocused,
  ...props
}: TabTriggerSlotProps & { icon: string; label: string }) {
  return (
    // expo-router/ui renders TabTrigger's asChild as a plain <a> on web, which comes
    // with its own flexDirection: row — an inner View with an explicit column direction
    // is needed, otherwise the icon and label end up side by side instead of stacked.
    <Pressable {...props} className="relative flex-1 items-center justify-center py-3">
      {/* Active indicator sits FLUSH at the very top edge of the tab bar
          (on the divider), centred over the column — per the reference, not
          floating above the icon. Absolute so it never shifts the icon/label. */}
      {isFocused && (
        <View pointerEvents="none" className="absolute top-0 left-0 right-0 items-center">
          <View className="h-[3px] w-14 rounded-b-full bg-buttons-primary" />
        </View>
      )}
      <View className="items-center justify-center gap-1.5" style={{ flexDirection: 'column' }}>
        <Image source={{ uri: icon }} className="w-6 h-6" resizeMode="contain" />
        {/* All labels share one medium weight (matching the reference); the
            active tab is set apart only by the blue colour + the top indicator,
            not by a heavier weight. */}
        <Text
          className={`text-sm font-matter-medium ${
            isFocused ? 'text-buttons-primary' : 'text-content-secondary'
          }`}
        >
          {label}
        </Text>
      </View>
    </Pressable>
  );
}

function BottomTabBar(props: TabListProps) {
  return (
    <View
      {...props}
      className="fixed bottom-0 left-0 right-0 flex-row bg-white border-t border-content-divider"
    />
  );
}
