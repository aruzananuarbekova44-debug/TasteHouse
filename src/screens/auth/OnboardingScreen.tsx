import React, { useState } from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../theme/colors';
import CustomButton from '../../components/CustomButton';
import { RootScreenProps } from '../../navigation/types';

const slides = [
  {
    title: 'Delicious food, every day',
    description:
      'Discover your favorite meals prepared with fresh ingredients and lots of love.',
    image:
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1000',
  },
  {
    title: 'Order your favorites',
    description:
      'Explore our restaurant menu and order delicious meals in just a few taps.',
    image:
      'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=1000',
  },
  {
    title: 'Fast and fresh delivery',
    description:
      'Enjoy restaurant-quality food delivered straight to your doorstep.',
    image:
      'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1000',
  },
];

export default function OnboardingScreen({
  navigation,
}: RootScreenProps<'Onboarding'>) {
  const [index, setIndex] = useState(0);
  const slide = slides[index];

  const next = () => {
    if (index < slides.length - 1) {
      setIndex(index + 1);
    } else {
      navigation.replace('Login');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity
        style={styles.skip}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      <View style={styles.imageContainer}>
        <Image
          source={{ uri: slide.image }}
          style={styles.image}
        />
      </View>

      <View style={styles.content}>
        <View style={styles.dots}>
          {slides.map((_, i) => (
            <View
              key={i}
              style={[
                styles.dot,
                i === index && styles.activeDot,
              ]}
            />
          ))}
        </View>

        <Text style={styles.title}>{slide.title}</Text>

        <Text style={styles.description}>
          {slide.description}
        </Text>

        <CustomButton
          title={
            index === slides.length - 1
              ? 'Get Started'
              : 'Continue'
          }
          onPress={next}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
    padding: 22,
  },
  skip: {
    alignSelf: 'flex-end',
    padding: 12,
  },
  skipText: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 16,
  },
  imageContainer: {
    flex: 1,
    borderRadius: 35,
    overflow: 'hidden',
    backgroundColor: COLORS.primaryLight,
    minHeight: 180,
  },
  image: {
    width: '100%',
    height: '100%',
  },
  content: {
    paddingTop: 25,
    paddingBottom: 15,
  },
  dots: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 7,
    marginBottom: 20,
  },
  dot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: COLORS.border,
  },
  activeDot: {
    width: 28,
    backgroundColor: COLORS.primary,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    textAlign: 'center',
    color: COLORS.text,
  },
  description: {
    fontSize: 16,
    lineHeight: 25,
    textAlign: 'center',
    color: COLORS.textSecondary,
    marginTop: 14,
    marginBottom: 30,
  },
});