import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { categories } from '../../data/categories';
import { foods } from '../../data/foods';
import ScreenHeader from '../../components/ScreenHeader';
import { RootScreenProps } from '../../navigation/types';

export default function CategoriesScreen({
  navigation,
}: RootScreenProps<'Categories'>) {
  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Categories"
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>Explore our menu</Text>

        <Text style={styles.subtitle}>
          Choose your favorite food category.
        </Text>

        <View style={styles.grid}>
          {categories.map((category) => (
            <View key={category.id} style={styles.item}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={styles.card}
                onPress={() =>
                  navigation.navigate('Menu', {
                    categoryId: category.id,
                    title: category.name,
                  })
                }
              >
                <Image
                  source={{ uri: category.image }}
                  style={styles.image}
                />

                <View style={styles.info}>
                  <Text style={styles.name}>
                    {category.name}
                  </Text>

                  <View style={styles.bottom}>
                    <Text style={styles.count}>
                      {
                        foods.filter(
                          (food) =>
                            food.categoryId === category.id
                        ).length
                      } items
                    </Text>

                    <Ionicons
                      name="arrow-forward-circle"
                      size={28}
                      color={COLORS.primary}
                    />
                  </View>
                </View>
              </TouchableOpacity>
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
    maxWidth: 900,
    alignSelf: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.text,
  },
  subtitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
    marginTop: 8,
    marginBottom: 25,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -6,
  },
  item: {
    width: '50%',
    padding: 6,
  },
  card: {
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  image: {
    width: '100%',
    height: 160,
    backgroundColor: COLORS.lightGray,
  },
  info: {
    padding: 15,
  },
  name: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.text,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  count: {
    color: COLORS.gray,
    fontSize: 13,
  },
});