import React from 'react';
import {
  NavigationContainer,
  DefaultTheme,
} from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from './types';
import { COLORS } from '../theme/colors';

import BottomNavigator from './BottomNavigator';

// Authentication screens
import SplashScreen from '../screens/auth/SplashScreen';
import OnboardingScreen from '../screens/auth/OnboardingScreen';
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import ForgotPasswordScreen from '../screens/auth/ForgotPasswordScreen';
import VerificationScreen from '../screens/auth/VerificationScreen';
import LocationScreen from '../screens/auth/LocationScreen';

// Main screens
import CategoriesScreen from '../screens/main/CategoriesScreen';
import MenuScreen from '../screens/main/MenuScreen';
import FoodDetailsScreen from '../screens/main/FoodDetailsScreen';

// Order screens
import CheckoutScreen from '../screens/orders/CheckoutScreen';
import PaymentScreen from '../screens/orders/PaymentScreen';
import OrderSuccessScreen from '../screens/orders/OrderSuccessScreen';
import OrderHistoryScreen from '../screens/orders/OrderHistoryScreen';

// Profile screens
import SettingsScreen from '../screens/profile/SettingsScreen';

const Stack =
  createNativeStackNavigator<RootStackParamList>();

const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: COLORS.primary,
    background: COLORS.background,
    card: COLORS.white,
    text: COLORS.text,
    border: COLORS.border,
    notification: COLORS.primary,
  },
};

export default function AppNavigator() {
  return (
    <NavigationContainer theme={navigationTheme}>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: {
            backgroundColor: COLORS.background,
          },
        }}
      >
        <Stack.Screen
          name="Splash"
          component={SplashScreen}
          options={{ animation: 'fade' }}
        />

        <Stack.Screen
          name="Onboarding"
          component={OnboardingScreen}
        />

        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Register"
          component={RegisterScreen}
        />

        <Stack.Screen
          name="ForgotPassword"
          component={ForgotPasswordScreen}
        />

        <Stack.Screen
          name="Verification"
          component={VerificationScreen}
        />

        <Stack.Screen
          name="Location"
          component={LocationScreen}
        />

        <Stack.Screen
          name="Main"
          component={BottomNavigator}
          options={{
            gestureEnabled: false,
            animation: 'fade',
          }}
        />

        <Stack.Screen
          name="Categories"
          component={CategoriesScreen}
        />

        <Stack.Screen
          name="Menu"
          component={MenuScreen}
        />

        <Stack.Screen
          name="FoodDetails"
          component={FoodDetailsScreen}
        />

        <Stack.Screen
          name="Checkout"
          component={CheckoutScreen}
        />

        <Stack.Screen
          name="Payment"
          component={PaymentScreen}
        />

        <Stack.Screen
          name="OrderSuccess"
          component={OrderSuccessScreen}
          options={{
            gestureEnabled: false,
            animation: 'fade',
          }}
        />

        <Stack.Screen
          name="OrderHistory"
          component={OrderHistoryScreen}
        />

        <Stack.Screen
          name="Settings"
          component={SettingsScreen}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}