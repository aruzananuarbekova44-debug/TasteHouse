import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { COLORS } from '../../theme/colors';
import { useFavorites } from '../../context/FavoritesContext';
import ScreenHeader from '../../components/ScreenHeader';
import FoodCard from '../../components/FoodCard';
import EmptyState from '../../components/EmptyState';
import {
  BottomTabParamList,
  RootStackParamList,
} from '../../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Favorites'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function FavoritesScreen({
  navigation,
}: Props) {
  const { favorites } = useFavorites();
  const { width } = useWindowDimensions();

  const columns = width >= 900 ? 4 : width >= 600 ? 3 : 2;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader title="My Favorites" />

      {favorites.length === 0 ? (
        <EmptyState
          icon="heart-outline"
          title="No favorites yet"
          description="Save the food you love by tapping the heart icon."
          buttonTitle="Explore Menu"
          onPress={() => navigation.navigate('Home')}
        />
      ) : (
        <ScrollView contentContainerStyle={styles.content}>
          <Text style={styles.title}>Your favorite meals</Text>

          <Text style={styles.subtitle}>
            {favorites.length} saved items
          </Text>

          <View style={styles.grid}>
            {favorites.map((food) => (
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
        </ScrollView>
      )}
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
    fontSize: 25,
    fontWeight: '900',
    color: COLORS.text,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 14,
    marginTop: 8,
    marginBottom: 22,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
});