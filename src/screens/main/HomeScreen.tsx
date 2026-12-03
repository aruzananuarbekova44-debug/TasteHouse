import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { COLORS } from '../../theme/colors';
import { foods } from '../../data/foods';
import { categories } from '../../data/categories';
import { useAuth } from '../../context/AuthContext';
import FoodCard from '../../components/FoodCard';
import CategoryCard from '../../components/CategoryCard';
import {
  BottomTabParamList,
  RootStackParamList,
} from '../../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function HomeScreen({ navigation }: Props) {
  const { user } = useAuth();
  const { width } = useWindowDimensions();

  const columns = width >= 900 ? 4 : width >= 600 ? 3 : 2;

  const popularFoods = foods.filter(
    (food) => food.isPopular
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.header}>
          <TouchableOpacity
            style={{ flex: 1 }}
            onPress={() => navigation.navigate('Location')}
          >
            <Text style={styles.smallText}>Deliver to</Text>

            <View style={styles.location}>
              <Ionicons
                name="location"
                size={20}
                color={COLORS.primary}
              />

              <Text style={styles.address} numberOfLines={1}>
                {user?.address || 'Choose location'}
              </Text>

              <Ionicons
                name="chevron-down"
                size={16}
                color={COLORS.text}
              />
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.avatar}
            onPress={() => navigation.navigate('Profile')}
          >
            <Ionicons
              name="person"
              size={24}
              color={COLORS.primary}
            />
          </TouchableOpacity>
        </View>

        <Text style={styles.greeting}>
          Hello, {user?.name || 'Food lover'}!
        </Text>

        <Text style={styles.title}>
          What would you like to eat today?
        </Text>

        <TouchableOpacity
          style={styles.search}
          onPress={() => navigation.navigate('Search')}
        >
          <Ionicons
            name="search-outline"
            size={23}
            color={COLORS.gray}
          />

          <Text style={styles.searchText}>
            Search your favorite food...
          </Text>
        </TouchableOpacity>

        <View style={styles.banner}>
          <View style={styles.bannerContent}>
            <Text style={styles.offer}>SPECIAL OFFER</Text>

            <Text style={styles.bannerTitle}>
              Delicious deals
            </Text>

            <Text style={styles.bannerText}>
              Up to 20% off selected meals
            </Text>

            <TouchableOpacity
              style={styles.orderButton}
              onPress={() => navigation.navigate('Menu')}
            >
              <Text style={styles.orderText}>Order Now</Text>
            </TouchableOpacity>
          </View>

          <Image
            source={{
              uri: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600',
            }}
            style={styles.bannerImage}
          />
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Categories</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Categories')}
          >
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
        >
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onPress={() =>
                navigation.navigate('Menu', {
                  categoryId: category.id,
                  title: category.name,
                })
              }
            />
          ))}
        </ScrollView>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Popular Food</Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Menu')}
          >
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.grid}>
          {popularFoods.map((food) => (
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

        <View style={styles.delivery}>
          <Ionicons
            name="bicycle-outline"
            size={38}
            color={COLORS.primary}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.deliveryTitle}>
              Free Delivery
            </Text>

            <Text style={styles.smallText}>
              On orders over 10,000 ₸
            </Text>
          </View>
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
    paddingBottom: 30,
    width: '100%',
    maxWidth: 1100,
    alignSelf: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    marginBottom: 25,
  },
  smallText: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  location: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 5,
  },
  address: {
    flexShrink: 1,
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  greeting: {
    color: COLORS.primary,
    fontSize: 16,
    fontWeight: '700',
    marginBottom: 8,
  },
  title: {
    fontSize: 29,
    fontWeight: '900',
    color: COLORS.text,
    maxWidth: 450,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.white,
    padding: 17,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginVertical: 22,
  },
  searchText: {
    color: COLORS.gray,
    fontSize: 14,
  },
  banner: {
    flexDirection: 'row',
    backgroundColor: COLORS.primary,
    borderRadius: 24,
    overflow: 'hidden',
    minHeight: 190,
  },
  bannerContent: {
    flex: 1.2,
    padding: 18,
    justifyContent: 'center',
  },
  offer: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1,
  },
  bannerTitle: {
    color: COLORS.white,
    fontSize: 26,
    fontWeight: '900',
    marginVertical: 8,
  },
  bannerText: {
    color: COLORS.white,
    fontSize: 13,
    lineHeight: 19,
  },
  bannerImage: {
    flex: 1,
    minWidth: 100,
    height: '100%',
  },
  orderButton: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginTop: 15,
  },
  orderText: {
    color: COLORS.primary,
    fontWeight: '800',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 28,
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: COLORS.text,
  },
  seeAll: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -5,
  },
  delivery: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    padding: 20,
    borderRadius: 20,
    backgroundColor: COLORS.primaryLight,
    marginTop: 15,
  },
  deliveryTitle: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 5,
  },
});