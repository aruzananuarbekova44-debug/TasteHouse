import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Animated,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { useOrders } from '../../context/OrderContext';
import { formatPrice } from '../../utils/formatPrice';
import CustomButton from '../../components/CustomButton';
import { RootScreenProps } from '../../navigation/types';

export default function OrderSuccessScreen({
  navigation,
  route,
}: RootScreenProps<'OrderSuccess'>) {
  const { orderId } = route.params;
  const { getOrder } = useOrders();
  const order = getOrder(orderId);

  const scale = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 5,
      tension: 60,
      useNativeDriver: true,
    }).start();
  }, [scale]);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Animated.View
          style={[
            styles.circle,
            { transform: [{ scale }] },
          ]}
        >
          <View style={styles.innerCircle}>
            <Ionicons
              name="checkmark"
              size={75}
              color={COLORS.white}
            />
          </View>
        </Animated.View>

        <Text style={styles.title}>
          Order Successful!
        </Text>

        <Text style={styles.subtitle}>
          Thank you for choosing TasteHouse.
          Your delicious food is on its way!
        </Text>

        <View style={styles.card}>
          <Text style={styles.label}>Order number</Text>
          <Text style={styles.orderId}>
            #{orderId.slice(-8)}
          </Text>

          {order && (
            <>
              <View style={styles.divider} />

              <View style={styles.row}>
                <Text style={styles.label}>Total amount</Text>
                <Text style={styles.value}>
                  {formatPrice(order.total)}
                </Text>
              </View>

              <View style={styles.row}>
                <Text style={styles.label}>Payment</Text>
                <Text style={styles.value}>
                  {order.paymentMethod}
                </Text>
              </View>

              <View style={styles.divider} />

              <Text style={styles.label}>
                Delivery address
              </Text>

              <Text style={styles.address}>
                {order.address}
              </Text>
            </>
          )}
        </View>

        <View style={styles.delivery}>
          <Ionicons
            name="time-outline"
            size={25}
            color={COLORS.primary}
          />

          <Text style={styles.deliveryText}>
            Estimated delivery: 30 - 45 min
          </Text>
        </View>

        <CustomButton
          title="View My Orders"
          onPress={() =>
            navigation.replace('OrderHistory')
          }
          style={{ marginBottom: 14 }}
        />

        <CustomButton
          title="Back to Home"
          variant="outline"
          onPress={() =>
            navigation.reset({
              index: 0,
              routes: [
                {
                  name: 'Main',
                  params: { screen: 'Home' },
                },
              ],
            })
          }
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
    flexGrow: 1,
    justifyContent: 'center',
    padding: 25,
    width: '100%',
    maxWidth: 550,
    alignSelf: 'center',
  },
  circle: {
    width: 160,
    height: 160,
    borderRadius: 80,
    backgroundColor: '#DCFCE7',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 30,
  },
  innerCircle: {
    width: 115,
    height: 115,
    borderRadius: 58,
    backgroundColor: COLORS.success,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 33,
    fontWeight: '900',
    color: COLORS.text,
    textAlign: 'center',
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 25,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 30,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 22,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  label: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  orderId: {
    fontSize: 25,
    fontWeight: '900',
    color: COLORS.primary,
    marginTop: 8,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 18,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
    marginBottom: 12,
  },
  value: {
    color: COLORS.text,
    fontWeight: '700',
    flexShrink: 1,
    textAlign: 'right',
  },
  address: {
    color: COLORS.text,
    fontWeight: '600',
    marginTop: 8,
    lineHeight: 22,
  },
  delivery: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 25,
  },
  deliveryText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});