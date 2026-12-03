import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import ScreenHeader from '../../components/ScreenHeader';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { RootScreenProps } from '../../navigation/types';

export default function CheckoutScreen({
  navigation,
}: RootScreenProps<'Checkout'>) {
  const { user, updateUser } = useAuth();
  const { cartItems, subtotal, deliveryFee, total } = useCart();

  const [name, setName] = useState(user?.name || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');
  const [comment, setComment] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleContinue = async () => {
    if (!name.trim() || !phone.trim() || !address.trim()) {
      setError('Please fill in all required fields.');
      return;
    }

    if (cartItems.length === 0) {
      setError('Your cart is empty.');
      return;
    }

    setError('');
    setLoading(true);

    try {
      await updateUser({
        name: name.trim(),
        phone: phone.trim(),
        address: address.trim(),
      });

      const deliveryAddress = comment.trim()
        ? `${address.trim()} (Note: ${comment.trim()})`
        : address.trim();

      navigation.navigate('Payment', {
        address: deliveryAddress,
      });
    } catch {
      setError('Unable to save your details.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Checkout"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.banner}>
          <Ionicons
            name="bicycle-outline"
            size={40}
            color={COLORS.primary}
          />

          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>
              Estimated delivery
            </Text>
            <Text style={styles.bannerText}>
              30 - 45 minutes
            </Text>
          </View>
        </View>

        <Text style={styles.title}>
          Contact Information
        </Text>

        <CustomInput
          label="Full name"
          icon="person-outline"
          value={name}
          onChangeText={setName}
          placeholder="Your name"
        />

        <CustomInput
          label="Phone number"
          icon="call-outline"
          value={phone}
          onChangeText={setPhone}
          placeholder="+7 700 000 00 00"
          keyboardType="phone-pad"
        />

        <Text style={styles.title}>Delivery Address</Text>

        <CustomInput
          label="Full address"
          icon="location-outline"
          value={address}
          onChangeText={setAddress}
          placeholder="City, street, house"
          multiline
        />

        <CustomInput
          label="Delivery instructions (optional)"
          icon="chatbubble-outline"
          value={comment}
          onChangeText={setComment}
          placeholder="Entrance, floor, door code..."
          multiline
        />

        <Text style={styles.title}>Order Summary</Text>

        <View style={styles.summary}>
          {cartItems.map(({ food, quantity }) => (
            <View key={food.id} style={styles.row}>
              <Text style={styles.foodName}>
                {quantity} × {food.name}
              </Text>

              <Text style={styles.value}>
                {formatPrice(food.price * quantity)}
              </Text>
            </View>
          ))}

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.label}>Subtotal</Text>
            <Text style={styles.value}>
              {formatPrice(subtotal)}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>Delivery</Text>
            <Text style={styles.value}>
              {formatPrice(deliveryFee)}
            </Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.title}>Total</Text>
            <Text style={styles.total}>
              {formatPrice(total)}
            </Text>
          </View>
        </View>

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <CustomButton
          title="Continue to Payment"
          onPress={handleContinue}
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
    paddingBottom: 35,
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
  },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 15,
    backgroundColor: COLORS.primaryLight,
    padding: 20,
    borderRadius: 20,
    marginBottom: 25,
  },
  bannerTitle: {
    fontSize: 15,
    color: COLORS.textSecondary,
  },
  bannerText: {
    fontSize: 23,
    fontWeight: '900',
    color: COLORS.primary,
    marginTop: 5,
  },
  title: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 15,
  },
  summary: {
    backgroundColor: COLORS.white,
    padding: 20,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 15,
    marginBottom: 15,
  },
  foodName: {
    flex: 1,
    color: COLORS.text,
    fontSize: 14,
  },
  label: {
    color: COLORS.textSecondary,
    fontSize: 15,
  },
  value: {
    color: COLORS.text,
    fontWeight: '700',
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginBottom: 18,
  },
  total: {
    fontSize: 25,
    fontWeight: '900',
    color: COLORS.primary,
  },
  error: {
    color: COLORS.error,
    marginTop: 15,
  },
});