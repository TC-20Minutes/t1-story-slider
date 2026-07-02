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

const TAB_ITEMS = [
  { name: 'news', href: '/', label: 'News', icon: images.newsIcon },
  { name: 'video', href: '/video', label: 'Video', icon: images.videoIcon },
  { name: 'profil', href: '/profil', label: 'Profil', icon: images.profileAvatar },
];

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
    <Pressable {...props} className="flex-1 items-center justify-center py-2.5">
      <View className="items-center justify-center gap-1" style={{ flexDirection: 'column' }}>
        <View className={isFocused ? 'h-[3px] w-6 rounded-full bg-buttons-primary mb-0.5' : 'h-[3px] w-6 mb-0.5'} />
        <Image source={{ uri: icon }} className="w-6 h-6" resizeMode="contain" />
        <Text
          className={
            isFocused
              ? 'text-[11px] font-bold text-buttons-primary'
              : 'text-[11px] text-content-secondary'
          }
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
