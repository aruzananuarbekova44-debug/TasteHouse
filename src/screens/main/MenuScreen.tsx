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
import { COLORS } from '../../theme/colors';
import { foods } from '../../data/foods';
import { categories } from '../../data/categories';
import FoodCard from '../../components/FoodCard';
import ScreenHeader from '../../components/ScreenHeader';
import { RootScreenProps } from '../../navigation/types';

type SortType = 'default' | 'low' | 'high' | 'rating';

export default function MenuScreen({
  navigation,
  route,
}: RootScreenProps<'Menu'>) {
  const [selected, setSelected] = useState(
    route.params?.categoryId || 'all'
  );

  const [sort, setSort] = useState<SortType>('default');

  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 4 : width >= 600 ? 3 : 2;

  const filtered = foods.filter(
    (food) =>
      selected === 'all' || food.categoryId === selected
  );

  const sorted = [...filtered].sort((a, b) => {
    if (sort === 'low') return a.price - b.price;
    if (sort === 'high') return b.price - a.price;
    if (sort === 'rating') return b.rating - a.rating;
    return 0;
  });

  const sorts: { id: SortType; label: string }[] = [
    { id: 'default', label: 'All' },
    { id: 'low', label: 'Price ↑' },
    { id: 'high', label: 'Price ↓' },
    { id: 'rating', label: 'Top rated' },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Restaurant Menu"
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Fresh & Delicious</Text>

        <Text style={styles.subtitle}>
          Discover something tasty today.
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.filters}
        >
          {[{ id: 'all', name: 'All Food' }, ...categories].map(
            (category) => (
              <TouchableOpacity
                key={category.id}
                onPress={() => setSelected(category.id)}
                style={[
                  styles.chip,
                  selected === category.id && styles.active,
                ]}
              >
                <Text
                  style={[
                    styles.chipText,
                    selected === category.id && styles.activeText,
                  ]}
                >
                  {category.name}
                </Text>
              </TouchableOpacity>
            )
          )}
        </ScrollView>

        <View style={styles.sortRow}>
          {sorts.map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => setSort(item.id)}
              style={[
                styles.sortButton,
                sort === item.id && styles.sortActive,
              ]}
            >
              <Text
                style={{
                  color:
                    sort === item.id
                      ? COLORS.primary
                      : COLORS.textSecondary,
                  fontWeight: '600',
                  fontSize: 12,
                }}
              >
                {item.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.results}>
          {sorted.length} delicious meals
        </Text>

        <View style={styles.grid}>
          {sorted.map((food) => (
            <View
              key={food.id}
              style={{ width: `${100 / columns}%`, padding: 5 }}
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
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 18,
    width: '100%',
    maxWidth: 1100,
    alignSelf: 'center',
  },
  title: {
    fontSize: 29,
    fontWeight: '900',
    color: COLORS.text,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 15,
    marginTop: 8,
  },
  filters: {
    gap: 10,
    paddingVertical: 20,
  },
  chip: {
    backgroundColor: COLORS.white,
    borderRadius: 24,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  active: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  chipText: {
    fontWeight: '600',
    color: COLORS.text,
  },
  activeText: {
    color: COLORS.white,
  },
  sortRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  sortButton: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: COLORS.white,
  },
  sortActive: {
    backgroundColor: COLORS.primaryLight,
  },
  results: {
    color: COLORS.gray,
    fontSize: 13,
    marginVertical: 20,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
});