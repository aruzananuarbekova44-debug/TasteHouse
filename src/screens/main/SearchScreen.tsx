import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { COLORS } from '../../theme/colors';
import { foods } from '../../data/foods';
import SearchBar from '../../components/SearchBar';
import FoodCard from '../../components/FoodCard';
import EmptyState from '../../components/EmptyState';
import ScreenHeader from '../../components/ScreenHeader';
import {
  BottomTabParamList,
  RootStackParamList,
} from '../../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Search'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function SearchScreen({ navigation }: Props) {
  const [query, setQuery] = useState('');
  const { width } = useWindowDimensions();

  const columns = width >= 900 ? 4 : width >= 600 ? 3 : 2;

  const results = foods.filter((food) => {
    const search = query.toLowerCase().trim();

    return (
      food.name.toLowerCase().includes(search) ||
      food.description.toLowerCase().includes(search) ||
      food.ingredients.some((ingredient) =>
        ingredient.toLowerCase().includes(search)
      )
    );
  });

  const suggestions = [
    'Burger',
    'Pizza',
    'Sushi',
    'Salad',
    'Coffee',
    'Cake',
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="Search Food" />

      <View style={styles.content}>
        <SearchBar
          value={query}
          onChangeText={setQuery}
        />

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {!query.trim() && (
            <>
              <Text style={styles.title}>Popular Searches</Text>

              <View style={styles.suggestions}>
                {suggestions.map((item) => (
                  <TouchableOpacity
                    key={item}
                    style={styles.chip}
                    onPress={() => setQuery(item)}
                  >
                    <Text style={styles.chipText}>{item}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}

          <Text style={styles.title}>
            {query.trim()
              ? `${results.length} results found`
              : 'Explore Food'}
          </Text>

          {results.length === 0 ? (
            <EmptyState
              icon="search-outline"
              title="No food found"
              description="Try searching with another keyword."
              buttonTitle="Clear Search"
              onPress={() => setQuery('')}
            />
          ) : (
            <View style={styles.grid}>
              {results.map((food) => (
                <View
                  key={food.id}
                  style={{
                    width: `${100 / columns}%`,
                    padding: 5,
                  }}
                >
                  <FoodCard
                    food={food}
                    onPress={() =>
                      navigation.navigate('FoodDetails', {
                        foodId: food.id,
                      })
                    }
                  />
                </View>
              ))}
            </View>
          )}
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 18,
    width: '100%',
    maxWidth: 1100,
    alignSelf: 'center',
  },
  title: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
    marginTop: 25,
    marginBottom: 16,
  },
  suggestions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  chip: {
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 22,
    backgroundColor: COLORS.primaryLight,
  },
  chipText: {
    color: COLORS.primary,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
    paddingBottom: 20,
  },
});