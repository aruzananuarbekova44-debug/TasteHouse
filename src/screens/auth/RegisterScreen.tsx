import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS } from '../../theme/colors';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import ScreenHeader from '../../components/ScreenHeader';
import { useAuth } from '../../context/AuthContext';
import { RootScreenProps } from '../../navigation/types';

export default function RegisterScreen({
  navigation,
}: RootScreenProps<'Register'>) {
  const { register } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setError('');

    if (!name.trim() || !email.includes('@') || !phone.trim()) {
      setError('Please fill in all fields correctly.');
      return;
    }

    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);

    const success = await register(
      name,
      email,
      phone,
      password
    );

    setLoading(false);

    if (success) {
      navigation.replace('Location');
    } else {
      setError('Registration failed. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Sign Up"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Create account</Text>

        <Text style={styles.subtitle}>
          Join TasteHouse and enjoy delicious meals.
        </Text>

        <CustomInput
          label="Full name"
          icon="person-outline"
          placeholder="Enter your name"
          value={name}
          onChangeText={setName}
        />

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
          label="Phone number"
          icon="call-outline"
          placeholder="+7 700 000 00 00"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
        />

        <CustomInput
          label="Password"
          icon="lock-closed-outline"
          placeholder="Create a password"
          value={password}
          onChangeText={setPassword}
          isPassword
        />

        <CustomInput
          label="Confirm password"
          icon="lock-closed-outline"
          placeholder="Repeat your password"
          value={confirm}
          onChangeText={setConfirm}
          isPassword
        />

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <CustomButton
          title="Create Account"
          onPress={handleRegister}
          loading={loading}
        />

        <View style={styles.bottom}>
          <Text style={styles.normal}>
            Already have an account?
          </Text>

          <TouchableOpacity
            onPress={() => navigation.navigate('Login')}
          >
            <Text style={styles.link}> Sign In</Text>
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
    padding: 24,
    paddingBottom: 35,
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: COLORS.text,
  },
  subtitle: {
    color: COLORS.textSecondary,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 8,
    marginBottom: 25,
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
  },
  link: {
    color: COLORS.primary,
    fontWeight: '700',
  },
});