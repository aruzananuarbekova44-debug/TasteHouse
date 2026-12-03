import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Food } from '../types';
import { COLORS } from '../theme/colors';
import { formatPrice } from '../utils/formatPrice';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import RatingStars from './RatingStars';

interface Props {
  food: Food;
  onPress: () => void;
}

export default function FoodCard({
  food,
  onPress,
}: Props) {
  const { addToCart } = useCart();
  const { isFavorite, toggleFavorite } = useFavorites();

  const favorite = isFavorite(food.id);

  const discount = food.oldPrice
    ? Math.round(
        (1 - food.price / food.oldPrice) * 100
      )
    : 0;

  return (
    <View style={styles.card}>
      <TouchableOpacity
        activeOpacity={0.9}
        onPress={onPress}
      >
        <Image
          source={{ uri: food.image }}
          style={styles.image}
        />

        {discount > 0 && (
          <View style={styles.discount}>
            <Text style={styles.discountText}>
              -{discount}%
            </Text>
          </View>
        )}
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.favoriteButton}
        onPress={() => toggleFavorite(food)}
      >
        <Ionicons
          name={favorite ? 'heart' : 'heart-outline'}
          size={23}
          color={favorite ? COLORS.error : COLORS.text}
        />
      </TouchableOpacity>

      <View style={styles.content}>
        <TouchableOpacity onPress={onPress}>
          <Text style={styles.name} numberOfLines={2}>
            {food.name}
          </Text>
        </TouchableOpacity>

        <RatingStars
          rating={food.rating}
          reviews={food.reviews}
        />

        <View style={styles.timeRow}>
          <Ionicons
            name="time-outline"
            size={15}
            color={COLORS.gray}
          />
          <Text style={styles.time}>
            {food.preparationTime}
          </Text>
        </View>

        <View style={styles.bottom}>
          <View style={{ flex: 1 }}>
            {!!food.oldPrice && (
              <Text style={styles.oldPrice}>
                {formatPrice(food.oldPrice)}
              </Text>
            )}

            <Text style={styles.price}>
              {formatPrice(food.price)}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.addButton}
            onPress={() => addToCart(food)}
          >
            <Ionicons
              name="add"
              size={25}
              color={COLORS.white}
            />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
  },
  image: {
    width: '100%',
    height: 150,
    backgroundColor: COLORS.lightGray,
  },
  favoriteButton: {
    position: 'absolute',
    top: 10,
    right: 10,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  discount: {
    position: 'absolute',
    top: 10,
    left: 10,
    backgroundColor: COLORS.primary,
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 8,
  },
  discountText: {
    color: COLORS.white,
    fontWeight: '700',
    fontSize: 12,
  },
  content: {
    padding: 12,
    gap: 8,
  },
  name: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    minHeight: 38,
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  time: {
    color: COLORS.textSecondary,
    fontSize: 12,
  },
  bottom: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  price: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.primary,
  },
  oldPrice: {
    fontSize: 11,
    color: COLORS.gray,
    textDecorationLine: 'line-through',
  },
  addButton: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});