import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import { RootScreenProps } from '../../navigation/types';

export default function SplashScreen({
  navigation,
}: RootScreenProps<'Splash'>) {
  const { user, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;

    const timer = setTimeout(() => {
      if (user) {
        navigation.replace(user.address ? 'Main' : 'Location');
      } else {
        navigation.replace('Onboarding');
      }
    }, 2000);

    return () => clearTimeout(timer);
  }, [isLoading, user, navigation]);

  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Ionicons
          name="restaurant"
          size={65}
          color={COLORS.primary}
        />
      </View>

      <Text style={styles.title}>TasteHouse</Text>

      <Text style={styles.subtitle}>
        Good food. Good mood.
      </Text>

      <View style={styles.footer}>
        <ActivityIndicator
          size="large"
          color={COLORS.white}
        />
        <Text style={styles.loading}>Loading...</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: 125,
    height: 125,
    borderRadius: 38,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },
  title: {
    fontSize: 42,
    fontWeight: '900',
    color: COLORS.white,
    letterSpacing: -1,
  },
  subtitle: {
    color: COLORS.white,
    fontSize: 16,
    marginTop: 10,
    letterSpacing: 1,
  },
  footer: {
    position: 'absolute',
    bottom: 65,
    alignItems: 'center',
    gap: 15,
  },
  loading: {
    color: COLORS.white,
    fontSize: 13,
  },
});