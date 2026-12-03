import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

interface Props {
  rating: number;
  reviews?: number;
  size?: number;
  showStars?: boolean;
}

export default function RatingStars({
  rating,
  reviews,
  size = 16,
  showStars = false,
}: Props) {
  return (
    <View style={styles.container}>
      {showStars ? (
        <View style={styles.stars}>
          {[1, 2, 3, 4, 5].map((star) => (
            <Ionicons
              key={star}
              name={
                rating >= star
                  ? 'star'
                  : rating >= star - 0.5
                  ? 'star-half'
                  : 'star-outline'
              }
              size={size}
              color={COLORS.star}
            />
          ))}
        </View>
      ) : (
        <Ionicons
          name="star"
          size={size}
          color={COLORS.star}
        />
      )}

      <Text style={styles.rating}>
        {rating.toFixed(1)}
      </Text>

      {reviews !== undefined && (
        <Text style={styles.reviews}>
          ({reviews})
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  stars: {
    flexDirection: 'row',
    gap: 2,
  },
  rating: {
    color: COLORS.text,
    fontSize: 13,
    fontWeight: '700',
  },
  reviews: {
    color: COLORS.gray,
    fontSize: 12,
  },
});