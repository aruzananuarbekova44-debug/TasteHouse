import React, { useState } from 'react';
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
import { useOrders } from '../../context/OrderContext';
import { useCart } from '../../context/CartContext';
import { formatPrice } from '../../utils/formatPrice';
import ScreenHeader from '../../components/ScreenHeader';
import EmptyState from '../../components/EmptyState';
import CustomButton from '../../components/CustomButton';
import { RootScreenProps } from '../../navigation/types';
import { Order } from '../../types';

const statusColors: Record<Order['status'], string> = {
  pending: '#F59E0B',
  preparing: '#2563EB',
  delivering: '#8B5CF6',
  completed: '#22C55E',
};

export default function OrderHistoryScreen({
  navigation,
}: RootScreenProps<'OrderHistory'>) {
  const { orders } = useOrders();
  const { addToCart } = useCart();

  const [filter, setFilter] = useState('all');

  const filtered = orders.filter((order) => {
    if (filter === 'active') {
      return order.status !== 'completed';
    }

    if (filter === 'completed') {
      return order.status === 'completed';
    }

    return true;
  });

  const reorder = (order: Order) => {
    order.items.forEach(({ food, quantity }) => {
      addToCart(food, quantity);
    });

    navigation.navigate('Main', {
      screen: 'Cart',
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="My Orders"
        onBack={() => navigation.goBack()}
      />

      <View style={styles.content}>
        <View style={styles.filters}>
          {[
            { id: 'all', name: 'All' },
            { id: 'active', name: 'Active' },
            { id: 'completed', name: 'Completed' },
          ].map((item) => (
            <TouchableOpacity
              key={item.id}
              onPress={() => setFilter(item.id)}
              style={[
                styles.filter,
                filter === item.id && styles.activeFilter,
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  filter === item.id && styles.activeText,
                ]}
              >
                {item.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {filtered.length === 0 ? (
          <EmptyState
            icon="receipt-outline"
            title="No orders yet"
            description="Your orders will appear here."
            buttonTitle="Order Food"
            onPress={() =>
              navigation.navigate('Main', {
                screen: 'Home',
              })
            }
          />
        ) : (
          <ScrollView
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 25 }}
          >
            {filtered.map((order) => (
              <View key={order.id} style={styles.card}>
                <View style={styles.header}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.orderId}>
                      Order #{order.id.slice(-8)}
                    </Text>

                    <Text style={styles.date}>
                      {new Date(order.date).toLocaleString()}
                    </Text>
                  </View>

                  <View
                    style={[
                      styles.status,
                      {
                        backgroundColor:
                          `${statusColors[order.status]}20`,
                      },
                    ]}
                  >
                    <Text
                      style={{
                        color: statusColors[order.status],
                        fontWeight: '700',
                        fontSize: 12,
                        textTransform: 'capitalize',
                      }}
                    >
                      {order.status}
                    </Text>
                  </View>
                </View>

                <View style={styles.divider} />

                {order.items.map(({ food, quantity }) => (
                  <View key={food.id} style={styles.foodRow}>
                    <Image
                      source={{ uri: food.image }}
                      style={styles.image}
                    />

                    <View style={{ flex: 1 }}>
                      <Text style={styles.foodName}>
                        {food.name}
                      </Text>

                      <Text style={styles.date}>
                        Quantity: {quantity}
                      </Text>
                    </View>

                    <Text style={styles.price}>
                      {formatPrice(food.price * quantity)}
                    </Text>
                  </View>
                ))}

                <View style={styles.divider} />

                <View style={styles.addressRow}>
                  <Ionicons
                    name="location-outline"
                    size={20}
                    color={COLORS.primary}
                  />

                  <Text style={styles.address}>
                    {order.address}
                  </Text>
                </View>

                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>
                    Total amount
                  </Text>

                  <Text style={styles.total}>
                    {formatPrice(order.total)}
                  </Text>
                </View>

                <CustomButton
                  title="Order Again"
                  variant="outline"
                  onPress={() => reorder(order)}
                  style={{ marginTop: 18 }}
                />
              </View>
            ))}
          </ScrollView>
        )}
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
    flex: 1,
    paddingHorizontal: 18,
    width: '100%',
    maxWidth: 750,
    alignSelf: 'center',
  },
  filters: {
    flexDirection: 'row',
    gap: 8,
    marginVertical: 20,
  },
  filter: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  activeFilter: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  filterText: {
    color: COLORS.text,
    fontWeight: '700',
    fontSize: 13,
  },
  activeText: {
    color: COLORS.white,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  orderId: {
    fontSize: 17,
    fontWeight: '800',
    color: COLORS.text,
  },
  date: {
    fontSize: 12,
    color: COLORS.gray,
    marginTop: 5,
  },
  status: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 16,
  },
  foodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: COLORS.lightGray,
  },
  foodName: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  price: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.primary,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  address: {
    flex: 1,
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  totalLabel: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },
  total: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.primary,
  },
});