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
import ScreenHeader from '../../components/ScreenHeader';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { RootScreenProps } from '../../navigation/types';

export default function VerificationScreen({
  navigation,
  route,
}: RootScreenProps<'Verification'>) {
  const { email } = route.params;

  const [code, setCode] = useState('');
  const [verified, setVerified] = useState(false);
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');

  const verifyCode = () => {
    if (code !== '123456') {
      setError('Incorrect code. Use 123456 in demo mode.');
      return;
    }

    setError('');
    setVerified(true);
  };

  const resetPassword = () => {
    if (password.length < 6) {
      setError('Password must contain at least 6 characters.');
      return;
    }

    if (password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title={verified ? 'New Password' : 'Verification'}
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.iconBox}>
          <Ionicons
            name={
              verified
                ? 'lock-closed-outline'
                : 'shield-checkmark-outline'
            }
            size={65}
            color={COLORS.primary}
          />
        </View>

        <Text style={styles.title}>
          {verified ? 'Create new password' : 'Verify your email'}
        </Text>

        <Text style={styles.subtitle}>
          {verified
            ? 'Enter and confirm your new password.'
            : `Enter the 6-digit verification code for ${email}.`}
        </Text>

        {!verified ? (
          <>
            <CustomInput
              label="Verification code"
              icon="key-outline"
              placeholder="000000"
              value={code}
              onChangeText={setCode}
              keyboardType="number-pad"
              maxLength={6}
            />

            <Text style={styles.demo}>
              Demo verification code: 123456
            </Text>
          </>
        ) : (
          <>
            <CustomInput
              label="New password"
              icon="lock-closed-outline"
              placeholder="Enter new password"
              value={password}
              onChangeText={setPassword}
              isPassword
            />

            <CustomInput
              label="Confirm password"
              icon="lock-closed-outline"
              placeholder="Repeat password"
              value={confirm}
              onChangeText={setConfirm}
              isPassword
            />
          </>
        )}

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        <CustomButton
          title={verified ? 'Reset Password (Demo)' : 'Verify Code'}
          onPress={verified ? resetPassword : verifyCode}
        />

        {verified && (
          <Text style={styles.demo}>
            Demo only. No server password is changed.
          </Text>
        )}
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
    padding: 26,
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
  },
  iconBox: {
    width: 135,
    height: 135,
    borderRadius: 68,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 25,
  },
  title: {
    fontSize: 29,
    fontWeight: '900',
    color: COLORS.text,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 15,
    lineHeight: 24,
    color: COLORS.textSecondary,
    textAlign: 'center',
    marginTop: 12,
    marginBottom: 30,
  },
  demo: {
    color: COLORS.primary,
    fontSize: 13,
    textAlign: 'center',
    marginVertical: 15,
  },
  error: {
    color: COLORS.error,
    marginBottom: 15,
  },
});