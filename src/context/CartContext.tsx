import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Food, CartItem } from '../types';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (food: Food, quantity?: number) => void;
  removeFromCart: (foodId: string) => void;
  increaseQuantity: (foodId: string) => void;
  decreaseQuantity: (foodId: string) => void;
  clearCart: () => void;
  subtotal: number;
  deliveryFee: number;
  total: number;
  cartCount: number;
}

const CartContext = createContext<CartContextType | undefined>(
  undefined
);

export const CartProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const savedCart = await AsyncStorage.getItem(
          'tastehouse_cart'
        );

        if (savedCart) {
          setCartItems(JSON.parse(savedCart));
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoaded(true);
      }
    };

    loadCart();
  }, []);

  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem(
        'tastehouse_cart',
        JSON.stringify(cartItems)
      ).catch(console.log);
    }
  }, [cartItems, loaded]);

  const addToCart = (food: Food, quantity = 1) => {
    if (quantity < 1) return;

    setCartItems((previous) => {
      const existing = previous.find(
        (item) => item.food.id === food.id
      );

      if (existing) {
        return previous.map((item) =>
          item.food.id === food.id
            ? {
                ...item,
                quantity: item.quantity + quantity,
              }
            : item
        );
      }

      return [...previous, { food, quantity }];
    });
  };

  const removeFromCart = (foodId: string) => {
    setCartItems((previous) =>
      previous.filter(
        (item) => item.food.id !== foodId
      )
    );
  };

  const increaseQuantity = (foodId: string) => {
    setCartItems((previous) =>
      previous.map((item) =>
        item.food.id === foodId
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  const decreaseQuantity = (foodId: string) => {
    setCartItems((previous) =>
      previous
        .map((item) =>
          item.food.id === foodId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const subtotal = cartItems.reduce(
    (sum, item) =>
      sum + item.food.price * item.quantity,
    0
  );

  const deliveryFee =
    subtotal === 0 || subtotal >= 10000 ? 0 : 500;

  const total = subtotal + deliveryFee;

  const cartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        increaseQuantity,
        decreaseQuantity,
        clearCart,
        subtotal,
        deliveryFee,
        total,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error(
      'useCart must be used inside CartProvider'
    );
  }

  return context;
};