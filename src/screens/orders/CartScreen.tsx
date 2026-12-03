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
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { COLORS } from '../../theme/colors';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import ScreenHeader from '../../components/ScreenHeader';
import CustomButton from '../../components/CustomButton';
import QuantitySelector from '../../components/QuantitySelector';
import EmptyState from '../../components/EmptyState';
import {
  BottomTabParamList,
  RootStackParamList,
} from '../../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Cart'>,
  NativeStackScreenProps<RootStackParamList>
>;

export default function CartScreen({ navigation }: Props) {
  const {
    cartItems,
    cartCount,
    subtotal,
    deliveryFee,
    total,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="My Cart"
        rightIcon={cartItems.length ? 'trash-outline' : undefined}
        onRightPress={clearCart}
      />

      {cartItems.length === 0 ? (
        <EmptyState
          icon="cart-outline"
          title="Your cart is empty"
          description="Add your favorite meals and enjoy delicious food."
          buttonTitle="Explore Menu"
          onPress={() => navigation.navigate('Home')}
        />
      ) : (
        <>
          <ScrollView contentContainerStyle={styles.content}>
            <Text style={styles.title}>Your order</Text>

            <Text style={styles.subtitle}>
              {cartCount} items in your cart
            </Text>

            {cartItems.map(({ food, quantity }) => (
              <View key={food.id} style={styles.card}>
                <TouchableOpacity
                  onPress={() =>
                    navigation.navigate('FoodDetails', {
                      foodId: food.id,
                    })
                  }
                >
                  <Image
                    source={{ uri: food.image }}
                    style={styles.image}
                  />
                </TouchableOpacity>

                <View style={styles.info}>
                  <Text style={styles.name}>
                    {food.name}
                  </Text>

                  <Text style={styles.price}>
                    {formatPrice(food.price * quantity)}
                  </Text>

                  <QuantitySelector
                    quantity={quantity}
                    min={0}
                    onIncrease={() =>
                      increaseQuantity(food.id)
                    }
                    onDecrease={() =>
                      decreaseQuantity(food.id)
                    }
                  />
                </View>

                <TouchableOpacity
                  onPress={() => removeFromCart(food.id)}
                >
                  <Ionicons
                    name="close-circle-outline"
                    size={24}
                    color={COLORS.gray}
                  />
                </TouchableOpacity>
              </View>
            ))}

            <View style={styles.deliveryBanner}>
              <Ionicons
                name="bicycle-outline"
                size={32}
                color={COLORS.primary}
              />

              <Text style={styles.deliveryText}>
                {subtotal >= 10000
                  ? 'Congratulations! You have free delivery.'
                  : `Add ${formatPrice(
                      10000 - subtotal
                    )} more for free delivery.`}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.addMore}
              onPress={() => navigation.navigate('Menu')}
            >
              <Ionicons
                name="add-circle-outline"
                size={23}
                color={COLORS.primary}
              />
              <Text style={styles.addMoreText}>
                Add more food
              </Text>
            </TouchableOpacity>

            <View style={styles.summary}>
              <Text style={styles.summaryTitle}>
                Order Summary
              </Text>

              <View style={styles.row}>
                <Text style={styles.label}>Subtotal</Text>
                <Text style={styles.value}>
                  {formatPrice(subtotal)}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>Delivery fee</Text>
                <Text style={styles.value}>
                  {deliveryFee === 0
                    ? 'Free'
                    : formatPrice(deliveryFee)}
                </Text>
              </View>

              <View style={styles.divider} />

              <View style={styles.row}>
                <Text style={styles.summaryTitle}>Total</Text>
                <Text style={styles.total}>
                  {formatPrice(total)}
                </Text>
              </View>
            </View>
          </ScrollView>

          <View style={styles.footer}>
            <CustomButton
              title={`Checkout • ${formatPrice(total)}`}
              onPress={() => navigation.navigate('Checkout')}
            />
          </View>
        </>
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
    maxWidth: 750,
    alignSelf: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: '900',
    color: COLORS.text,
  },
  subtitle: {
    color: COLORS.gray,
    marginTop: 8,
    marginBottom: 25,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 14,
  },
  image: {
    width: 90,
    height: 105,
    borderRadius: 15,
    backgroundColor: COLORS.lightGray,
  },
  info: {
    flex: 1,
    gap: 10,
  },
  name: {
    fontSize: 16,
    fontWeight: '700',
    color: COLORS.text,
  },
  price: {
    fontSize: 18,
    fontWeight: '800',
    color: COLORS.primary,
  },
  deliveryBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: COLORS.primaryLight,
    padding: 16,
    borderRadius: 16,
    marginVertical: 15,
  },
  deliveryText: {
    flex: 1,
    color: COLORS.primaryDark,
    fontWeight: '600',
    lineHeight: 21,
  },
  addMore: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
    padding: 15,
  },
  addMoreText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  summary: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    marginTop: 15,
  },
  summaryTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 17,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 15,
  },
  value: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 15,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginTop: 20,
  },
  total: {
    color: COLORS.primary,
    fontSize: 25,
    fontWeight: '900',
  },
  footer: {
    padding: 18,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderColor: COLORS.border,
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
  },
});