import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from "react-native";
import { images, mockArticles } from "../constants/images";
import { CategoryChip } from "../components/CategoryChip";
import { ArticleTeaser } from "../components/ArticleTeaser";
import { ArticleCard } from "../components/ArticleCard";

const { width } = Dimensions.get("window");

export const NewsScreen: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("Front");
  const categories = [
    "Entdecken",
    "Front",
    "Schweiz",
    "Regionen",
    "Wirtschaft",
    "Ausland",
    "People",
  ];

  const trendingTopics = ["Iran Krieg", "Katastrophe in Crans-Montana"];

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" backgroundColor="#fffefc" />

      {/* Status Bar */}
      <View className="px-3 py-2 flex-row justify-between items-center bg-white">
        <Text className="text-xl font-semibold text-gray-900">09:41</Text>
        <View className="flex-row gap-1">
          <Image
            source={{ uri: images.logo }}
            className="w-6 h-6"
            resizeMode="contain"
          />
          <Image
            source={{ uri: images.searchIcon }}
            className="w-6 h-6"
            resizeMode="contain"
          />
        </View>
      </View>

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
        className="border-b border-gray-200 bg-white"
      >
        <View className="flex-row px-3 py-2">
          {categories.map((category) => (
            <TouchableOpacity
              key={category}
              onPress={() => setActiveCategory(category)}
              className={`px-3 py-2 border-b-2 ${
                activeCategory === category
                  ? "border-blue-500"
                  : "border-transparent"
              }`}
            >
              <Text
                className={`text-sm font-${
                  activeCategory === category ? "bold" : "normal"
                } ${
                  activeCategory === category
                    ? "text-blue-500"
                    : "text-gray-600"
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
            className="gap-2"
          >
            {trendingTopics.map((topic, idx) => (
              <CategoryChip key={idx} label={topic} />
            ))}
          </ScrollView>
        </View>

        {/* Articles */}
        <View className="px-4 py-4 gap-6">
          {/* Featured Article */}
          <ArticleTeaser
            category={mockArticles[0].category}
            title={mockArticles[0].title}
            image={mockArticles[0].image}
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
      </ScrollView>
    </SafeAreaView>
  );
};
