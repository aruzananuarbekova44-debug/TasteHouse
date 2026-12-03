import { NavigatorScreenParams } from '@react-navigation/native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';

export type BottomTabParamList = {
  Home: undefined;
  Search: undefined;
  Favorites: undefined;
  Cart: undefined;
  Profile: undefined;
};

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  Login: undefined;
  Register: undefined;
  ForgotPassword: undefined;
  Verification: { email: string };
  Location: undefined;
  Main: NavigatorScreenParams<BottomTabParamList> | undefined;
  Categories: undefined;
  Menu: { categoryId?: string; title?: string } | undefined;
  FoodDetails: { foodId: string };
  Checkout: undefined;
  Payment: { address: string };
  OrderSuccess: { orderId: string };
  OrderHistory: undefined;
  Settings: undefined;
};

export type RootScreenProps<
  T extends keyof RootStackParamList
> = NativeStackScreenProps<RootStackParamList, T>;