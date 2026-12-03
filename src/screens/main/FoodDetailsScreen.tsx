import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { foods } from '../../data/foods';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';
import { formatPrice } from '../../utils/formatPrice';
import ScreenHeader from '../../components/ScreenHeader';
import CustomButton from '../../components/CustomButton';
import QuantitySelector from '../../components/QuantitySelector';
import RatingStars from '../../components/RatingStars';
import EmptyState from '../../components/EmptyState';
import { RootScreenProps } from '../../navigation/types';

export default function FoodDetailsScreen({
  navigation,
  route,
}: RootScreenProps<'FoodDetails'>) {
  const food = foods.find(
    (item) => item.id === route.params.foodId
  );

  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const { addToCart } = useCart();
  const { toggleFavorite, isFavorite } = useFavorites();

  if (!food) {
    return (
      <SafeAreaView style={styles.container}>
        <EmptyState
          title="Food not found"
          description="This meal is unavailable."
          buttonTitle="Go Back"
          onPress={() => navigation.goBack()}
        />
      </SafeAreaView>
    );
  }

  const favorite = isFavorite(food.id);

  const handleAdd = () => {
    addToCart(food, quantity);
    setAdded(true);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Food Details"
        onBack={() => navigation.goBack()}
        rightIcon={favorite ? 'heart' : 'heart-outline'}
        onRightPress={() => toggleFavorite(food)}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.imageBox}>
          <Image
            source={{ uri: food.image }}
            style={styles.image}
          />

          {food.isPopular && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>POPULAR</Text>
            </View>
          )}
        </View>

        <View style={styles.titleRow}>
          <Text style={styles.title}>{food.name}</Text>

          <TouchableOpacity
            style={styles.heart}
            onPress={() => toggleFavorite(food)}
          >
            <Ionicons
              name={favorite ? 'heart' : 'heart-outline'}
              size={28}
              color={COLORS.error}
            />
          </TouchableOpacity>
        </View>

        <RatingStars
          rating={food.rating}
          reviews={food.reviews}
          showStars
          size={18}
        />

        <View style={styles.infoRow}>
          <View style={styles.infoBox}>
            <Ionicons
              name="time-outline"
              size={27}
              color={COLORS.primary}
            />
            <Text style={styles.infoValue}>
              {food.preparationTime}
            </Text>
            <Text style={styles.infoLabel}>Time</Text>
          </View>

          <View style={styles.infoBox}>
            <Ionicons
              name="flame-outline"
              size={27}
              color={COLORS.primary}
            />
            <Text style={styles.infoValue}>
              {food.calories} kcal
            </Text>
            <Text style={styles.infoLabel}>Calories</Text>
          </View>

          <View style={styles.infoBox}>
            <Ionicons
              name="star"
              size={27}
              color={COLORS.star}
            />
            <Text style={styles.infoValue}>
              {food.rating}
            </Text>
            <Text style={styles.infoLabel}>Rating</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Description</Text>

        <Text style={styles.description}>
          {food.description}
        </Text>

        <Text style={styles.sectionTitle}>Ingredients</Text>

        <View style={styles.ingredients}>
          {food.ingredients.map((item) => (
            <View key={item} style={styles.ingredient}>
              <Text style={styles.ingredientText}>
                {item}
              </Text>
            </View>
          ))}
        </View>

        <View style={styles.quantityRow}>
          <Text style={styles.sectionTitle}>Quantity</Text>

          <QuantitySelector
            quantity={quantity}
            onIncrease={() => {
              setQuantity(quantity + 1);
              setAdded(false);
            }}
            onDecrease={() => {
              setQuantity(Math.max(1, quantity - 1));
              setAdded(false);
            }}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <View style={styles.priceRow}>
          <View>
            <Text style={styles.infoLabel}>Total price</Text>

            <Text style={styles.price}>
              {formatPrice(food.price * quantity)}
            </Text>
          </View>

          {!!food.oldPrice && (
            <Text style={styles.oldPrice}>
              {formatPrice(food.oldPrice * quantity)}
            </Text>
          )}
        </View>

        <CustomButton
          title={added ? 'Added! View Cart' : 'Add to Cart'}
          onPress={
            added
              ? () =>
                  navigation.navigate('Main', {
                    screen: 'Cart',
                  })
              : handleAdd
          }
        />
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
    padding: 18,
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
  },
  imageBox: {
    borderRadius: 28,
    overflow: 'hidden',
    backgroundColor: COLORS.lightGray,
  },
  image: {
    width: '100%',
    height: 290,
  },
  badge: {
    position: 'absolute',
    top: 15,
    left: 15,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  badgeText: {
    color: COLORS.white,
    fontSize: 12,
    fontWeight: '800',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginVertical: 20,
  },
  title: {
    flex: 1,
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.text,
  },
  heart: {
    width: 48,
    height: 48,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoRow: {
    flexDirection: 'row',
    gap: 10,
    marginVertical: 25,
  },
  infoBox: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    paddingVertical: 17,
    alignItems: 'center',
    gap: 7,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: '700',
    color: COLORS.text,
  },
  infoLabel: {
    fontSize: 12,
    color: COLORS.gray,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 12,
  },
  description: {
    fontSize: 15,
    lineHeight: 25,
    color: COLORS.textSecondary,
    marginBottom: 25,
  },
  ingredients: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 25,
  },
  ingredient: {
    backgroundColor: COLORS.primaryLight,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
  },
  ingredientText: {
    color: COLORS.primary,
    fontWeight: '600',
    fontSize: 13,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  footer: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  price: {
    fontSize: 27,
    fontWeight: '900',
    color: COLORS.primary,
    marginTop: 5,
  },
  oldPrice: {
    fontSize: 16,
    color: COLORS.gray,
    textDecorationLine: 'line-through',
  },
});