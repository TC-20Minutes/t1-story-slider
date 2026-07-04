import React, { useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { images, baseArticles, storySlides, storyMeta, roestiSlides, roestiMeta } from '@/constants/images';
import { CategoryChip } from '@/components/category-chip';
import { ArticleTeaser } from '@/components/article-teaser';
import { ArticleFeature } from '@/components/article-feature';
import { ArticleCard } from '@/components/article-card';
import type { StorySlide } from '@/components/story-image';
import { BrandColors } from '@/constants/brand-colors';

type Article = (typeof baseArticles)[number];
type StoryMeta = typeof storyMeta;
type FeedItem =
  | { key: string; type: 'feature'; article: Article }
  | { key: string; type: 'teaser'; article: Article }
  | { key: string; type: 'special'; slides: StorySlide[]; meta: StoryMeta };

// A normal editorial front: large + small teaser articles run throughout, and
// the special T1 story-slider element only surfaces every so often — not always,
// not at the top. Two different stories appear: the first higher up, the second
// (Rösti/Klimaanlagen) further down the feed.
const feed: FeedItem[] = [
  { key: 'f0', type: 'feature', article: baseArticles[0] },
  { key: 't0', type: 'teaser', article: baseArticles[1] },
  { key: 't1', type: 'teaser', article: baseArticles[2] },
  { key: 's0', type: 'special', slides: storySlides, meta: storyMeta },
  { key: 'f1', type: 'feature', article: baseArticles[3] },
  { key: 't2', type: 'teaser', article: baseArticles[4] },
  { key: 't3', type: 'teaser', article: baseArticles[1] },
  { key: 'f2', type: 'feature', article: baseArticles[2] },
  { key: 't4', type: 'teaser', article: baseArticles[3] },
  { key: 't5', type: 'teaser', article: baseArticles[4] },
  { key: 's1', type: 'special', slides: roestiSlides, meta: roestiMeta },
  { key: 'f3', type: 'feature', article: baseArticles[0] },
  { key: 't6', type: 'teaser', article: baseArticles[1] },
  { key: 't7', type: 'teaser', article: baseArticles[2] },
];

export default function NewsScreen() {
  const [activeCategory, setActiveCategory] = useState('Front');
  const categories = [
    'Entdecken',
    'Front',
    'Schweiz',
    'Regionen',
    'Wirtschaft',
    'Ausland',
    'People',
  ];

  const trendingTopics = ['Iran Krieg', 'Katastrophe in Crans-Montana'];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor={BrandColors.surfaceNav} />

      {/* Navigation Bar with Logo */}
      <View className="px-4 py-3 flex-row justify-between items-center">
        <Image
          source={{ uri: images.logo }}
          className="w-28 h-10"
          resizeMode="contain"
        />
        <TouchableOpacity>
          <Image
            source={{ uri: images.searchIcon }}
            className="w-8 h-8"
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Category Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="grow-0 shrink-0 border-b border-content-divider bg-white"
      >
        <View className="flex-row px-3 py-2">
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setActiveCategory(category)}
              className={`px-3 py-2 border-b-2 ${
                activeCategory === category
                  ? 'border-buttons-primary'
                  : 'border-transparent'
              }`}
            >
              <Text
                className={`text-sm ${
                  activeCategory === category
                    ? 'font-matter-bold text-buttons-primary'
                    : 'font-matter text-content-secondary'
                }`}
              >
                {category}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Main Content */}
      <ScrollView
        showsVerticalScrollIndicator={false}
        className="flex-1 bg-white"
      >
        {/* Trending Section */}
        <View className="px-4 py-2 gap-2">
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            className="grow-0 shrink-0"
          >
            <View className="flex-row items-center gap-2">
              {trendingTopics.map((topic, idx) => (
                <CategoryChip key={idx} label={topic} />
              ))}
            </View>
          </ScrollView>
        </View>

        {/* Articles — normal editorial feed with the special T1 element mixed in. */}
        <View className="px-4 py-3 gap-3">
          {feed.map((item, i) => (
            <View key={item.key} className={item.type === 'special' ? 'gap-3 py-2.5' : 'gap-3'}>
              {item.type === 'feature' && (
                <ArticleFeature
                  category={item.article.category}
                  title={item.article.title}
                  image={item.article.image}
                  comments={item.article.comments}
                  likes={item.article.likes}
                  shares={item.article.shares}
                  badge={item.article.badge}
                />
              )}
              {item.type === 'teaser' && (
                <ArticleCard
                  category={item.article.category}
                  title={item.article.title}
                  image={item.article.image}
                  comments={item.article.comments}
                  likes={item.article.likes}
                  shares={item.article.shares}
                />
              )}
              {item.type === 'special' && (
                <ArticleTeaser
                  slides={item.slides}
                  badge={item.meta.badge}
                  comments={item.meta.comments}
                  likes={item.meta.likes}
                  shares={item.meta.shares}
                />
              )}
              {/* Divider between items — but never touching the special slider:
                  it already detaches itself with its drop shadow. */}
              {i < feed.length - 1 &&
                item.type !== 'special' &&
                feed[i + 1].type !== 'special' && <View className="h-px bg-content-divider" />}
            </View>
          ))}
        </View>

        {/* Keeps the last article clear of the fixed bottom tab bar */}
        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}
