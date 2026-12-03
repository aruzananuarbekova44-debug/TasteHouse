import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../../theme/colors';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { useAuth } from '../../context/AuthContext';
import { RootScreenProps } from '../../navigation/types';

export default function LoginScreen({
  navigation,
}: RootScreenProps<'Login'>) {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setError('');

    if (!email.includes('@')) {
      setError('Please enter a valid email.');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    setLoading(true);

    const success = await login(email, password);

    setLoading(false);

    if (success) {
      navigation.replace('Location');
    } else {
      setError('Unable to sign in. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.logo}>
          <Ionicons
            name="restaurant"
            size={40}
            color={COLORS.white}
          />
        </View>

        <Text style={styles.brand}>TasteHouse</Text>
        <Text style={styles.title}>Welcome back!</Text>

        <Text style={styles.subtitle}>
          Sign in to enjoy your favorite food.
        </Text>

        <CustomInput
          label="Email address"
          icon="mail-outline"
          placeholder="example@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <CustomInput
          label="Password"
          icon="lock-closed-outline"
          placeholder="Enter your password"
          value={password}
          onChangeText={setPassword}
          isPassword
        />

        <TouchableOpacity
          style={styles.forgot}
          onPress={() =>
            navigation.navigate('ForgotPassword')
          }
        >
          <Text style={styles.link}>Forgot password?</Text>
        </TouchableOpacity>

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <CustomButton
          title="Sign In"
          onPress={handleLogin}
          loading={loading}
        />

        <View style={styles.bottom}>
          <Text style={styles.normal}>
            Don't have an account?
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Register')}
          >
            <Text style={styles.link}> Sign Up</Text>
          </TouchableOpacity>
        </View>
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
    padding: 26,
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
  },
  logo: {
    width: 80,
    height: 80,
    borderRadius: 25,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  brand: {
    fontSize: 23,
    fontWeight: '900',
    color: COLORS.primary,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 35,
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.text,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 15,
    marginTop: 8,
    marginBottom: 30,
  },
  forgot: {
    alignSelf: 'flex-end',
    marginBottom: 24,
  },
  link: {
    color: COLORS.primary,
    fontWeight: '700',
    fontSize: 14,
  },
  error: {
    color: COLORS.error,
    marginBottom: 15,
  },
  bottom: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25,
    flexWrap: 'wrap',
  },
  normal: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
});