import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Order, CartItem } from '../types';

interface OrderContextType {
  orders: Order[];
  placeOrder: (
    items: CartItem[],
    total: number,
    address: string,
    paymentMethod: string
  ) => Order;
  getOrder: (orderId: string) => Order | undefined;
  updateOrderStatus: (
    orderId: string,
    status: Order['status']
  ) => void;
  clearOrders: () => void;
}

const OrderContext = createContext<
  OrderContextType | undefined
>(undefined);

export const OrderProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadOrders = async () => {
      try {
        const saved = await AsyncStorage.getItem(
          'tastehouse_orders'
        );

        if (saved) {
          setOrders(JSON.parse(saved));
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoaded(true);
      }
    };

    loadOrders();
  }, []);

  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem(
        'tastehouse_orders',
        JSON.stringify(orders)
      ).catch(console.log);
    }
  }, [orders, loaded]);

  const placeOrder = (
    items: CartItem[],
    total: number,
    address: string,
    paymentMethod: string
  ): Order => {
    const newOrder: Order = {
      id: `TH-${Date.now()}`,
      items: items.map((item) => ({
        ...item,
        food: { ...item.food },
      })),
      total,
      address,
      paymentMethod,
      date: new Date().toISOString(),
      status: 'pending',
    };

    setOrders((previous) => [
      newOrder,
      ...previous,
    ]);

    return newOrder;
  };

  const getOrder = (orderId: string) => {
    return orders.find(
      (order) => order.id === orderId
    );
  };

  const updateOrderStatus = (
    orderId: string,
    status: Order['status']
  ) => {
    setOrders((previous) =>
      previous.map((order) =>
        order.id === orderId
          ? { ...order, status }
          : order
      )
    );
  };

  const clearOrders = () => {
    setOrders([]);
  };

  return (
    <OrderContext.Provider
      value={{
        orders,
        placeOrder,
        getOrder,
        updateOrderStatus,
        clearOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
};

export const useOrders = () => {
  const context = useContext(OrderContext);

  if (!context) {
    throw new Error(
      'useOrders must be used inside OrderProvider'
    );
  }

  return context;
};