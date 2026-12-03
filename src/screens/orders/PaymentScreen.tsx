import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { useCart } from '../../context/CartContext';
import { useOrders } from '../../context/OrderContext';
import { formatPrice } from '../../utils/formatPrice';
import ScreenHeader from '../../components/ScreenHeader';
import CustomButton from '../../components/CustomButton';
import { RootScreenProps } from '../../navigation/types';

type PaymentMethod = {
  id: string;
  name: string;
  description: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
};

const methods: PaymentMethod[] = [
  {
    id: 'card',
    name: 'Bank Card',
    description: 'Visa / Mastercard • Demo',
    icon: 'card-outline',
    color: '#2563EB',
  },
  {
    id: 'kaspi',
    name: 'Kaspi Pay',
    description: 'Kaspi payment simulation',
    icon: 'phone-portrait-outline',
    color: '#EF4444',
  },
  {
    id: 'cash',
    name: 'Cash on Delivery',
    description: 'Pay when your order arrives',
    icon: 'cash-outline',
    color: '#22C55E',
  },
];

export default function PaymentScreen({
  navigation,
  route,
}: RootScreenProps<'Payment'>) {
  const { address } = route.params;
  const { cartItems, total, clearCart } = useCart();
  const { placeOrder } = useOrders();

  const [selected, setSelected] = useState('card');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const submitted = useRef(false);

  const handlePayment = () => {
    if (submitted.current) return;

    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    const method = methods.find(
      (item) => item.id === selected
    );

    if (!method) return;

    submitted.current = true;
    setLoading(true);

    try {
      const order = placeOrder(
        cartItems,
        total,
        address,
        method.name
      );

      clearCart();

      navigation.reset({
        index: 1,
        routes: [
          { name: 'Main' },
          {
            name: 'OrderSuccess',
            params: { orderId: order.id },
          },
        ],
      });
    } catch {
      submitted.current = false;
      setLoading(false);
      setError('Unable to place your order.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Payment"
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.amountBox}>
          <Ionicons
            name="wallet-outline"
            size={42}
            color={COLORS.white}
          />

          <Text style={styles.amountLabel}>
            Total amount
          </Text>

          <Text style={styles.amount}>
            {formatPrice(total)}
          </Text>
        </View>

        <Text style={styles.title}>
          Payment Method
        </Text>

        <Text style={styles.subtitle}>
          Choose your preferred payment method.
        </Text>

        {methods.map((method) => (
          <TouchableOpacity
            key={method.id}
            activeOpacity={0.8}
            onPress={() => setSelected(method.id)}
            style={[
              styles.method,
              selected === method.id && styles.selected,
            ]}
          >
            <View
              style={[
                styles.iconBox,
                { backgroundColor: `${method.color}18` },
              ]}
            >
              <Ionicons
                name={method.icon}
                size={28}
                color={method.color}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.methodName}>
                {method.name}
              </Text>

              <Text style={styles.description}>
                {method.description}
              </Text>
            </View>

            <Ionicons
              name={
                selected === method.id
                  ? 'radio-button-on'
                  : 'radio-button-off'
              }
              size={24}
              color={
                selected === method.id
                  ? COLORS.primary
                  : COLORS.gray
              }
            />
          </TouchableOpacity>
        ))}

        <View style={styles.secure}>
          <Ionicons
            name="information-circle-outline"
            size={28}
            color={COLORS.primary}
          />

          <Text style={styles.secureText}>
            This is a demo checkout. No real money will
            be charged.
          </Text>
        </View>

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <CustomButton
          title="Confirm Order"
          onPress={handlePayment}
          loading={loading}
          style={{ marginTop: 25 }}
        />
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
    padding: 20,
    width: '100%',
    maxWidth: 600,
    alignSelf: 'center',
  },
  amountBox: {
    backgroundColor: COLORS.primary,
    borderRadius: 25,
    padding: 30,
    alignItems: 'center',
    marginBottom: 30,
  },
  amountLabel: {
    color: COLORS.white,
    fontSize: 15,
    marginTop: 15,
  },
  amount: {
    color: COLORS.white,
    fontSize: 38,
    fontWeight: '900',
    marginTop: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.text,
  },
  subtitle: {
    color: COLORS.textSecondary,
    marginTop: 8,
    marginBottom: 25,
  },
  method: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
    marginBottom: 15,
  },
  selected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  iconBox: {
    width: 52,
    height: 52,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  methodName: {
    fontSize: 16,
    fontWeight: '800',
    color: COLORS.text,
  },
  description: {
    fontSize: 12,
    color: COLORS.textSecondary,
    marginTop: 6,
  },
  secure: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    marginTop: 15,
  },
  secureText: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 13,
    lineHeight: 20,
  },
  error: {
    color: COLORS.error,
    marginTop: 15,
  },
});