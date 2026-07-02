import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from 'react-native';
import { images, mockArticles, storySlides, storyOverlay } from '@/constants/images';
import { CategoryChip } from '@/components/category-chip';
import { ArticleTeaser } from '@/components/article-teaser';
import { ArticleCard } from '@/components/article-card';

const { width } = Dimensions.get('window');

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
      <StatusBar barStyle="dark-content" backgroundColor="#fffefc" />

      {/* Navigation Bar with Logo */}
      <View className="px-4 py-3 flex-row justify-between items-center border-b border-gray-200">
        <Image
          source={{ uri: images.logo }}
          className="w-28 h-10"
          resizeMode="contain"
        />
        <TouchableOpacity>
          <Image
            source={{ uri: images.searchIcon }}
            className="w-6 h-6"
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Category Tabs */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="grow-0 shrink-0 border-b border-gray-200 bg-white"
      >
        <View className="flex-row px-3 py-2">
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setActiveCategory(category)}
              className={`px-3 py-2 border-b-2 ${
                activeCategory === category
                  ? 'border-blue-500'
                  : 'border-transparent'
              }`}
            >
              <Text
                className={`text-sm ${
                  activeCategory === category
                    ? 'font-bold text-blue-500'
                    : 'font-normal text-gray-600'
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
        className="flex-1 bg-gray-50"
      >
        {/* Trending Section */}
        <View className="px-4 py-3 gap-2">
          <Text className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
            Trending
          </Text>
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

        {/* Articles */}
        <View className="px-4 py-4 gap-6">
          {/* Featured Article */}
          <ArticleTeaser
            category={storyOverlay.label}
            title={storyOverlay.title}
            image={storySlides}
            badge={mockArticles[0].badge}
            comments={mockArticles[0].comments}
            likes={mockArticles[0].likes}
            shares={mockArticles[0].shares}
          />

          <View className="h-px bg-gray-200" />

          {/* Medium Articles */}
          {mockArticles.slice(1).map((article) => (
            <View key={article.id}>
              <ArticleCard
                category={article.category}
                title={article.title}
                image={article.image}
                comments={article.comments}
                likes={article.likes}
                shares={article.shares}
              />
              <View className="h-px bg-gray-200 mt-4" />
            </View>
          ))}
        </View>

        {/* Keeps the last article clear of the fixed bottom tab bar */}
        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}
