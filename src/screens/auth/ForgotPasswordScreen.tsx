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

export default function ForgotPasswordScreen({
  navigation,
}: RootScreenProps<'ForgotPassword'>) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');

  const handleSend = () => {
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    navigation.navigate('Verification', { email });
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Forgot Password"
        onBack={() => navigation.goBack()}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.iconBox}>
          <Ionicons
            name="lock-open-outline"
            size={65}
            color={COLORS.primary}
          />
        </View>

        <Text style={styles.title}>Forgot password?</Text>

        <Text style={styles.subtitle}>
          Enter your email address to continue with password
          recovery.
        </Text>

        <CustomInput
          label="Email address"
          icon="mail-outline"
          placeholder="example@gmail.com"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          error={error}
        />

        <CustomButton
          title="Send Verification Code"
          onPress={handleSend}
        />

        <Text style={styles.note}>
          Demo mode: no real email will be sent.
        </Text>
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
    marginTop: 25,
    marginBottom: 30,
  },
  title: {
    fontSize: 30,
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
  note: {
    fontSize: 12,
    color: COLORS.gray,
    textAlign: 'center',
    marginTop: 15,
  },
});