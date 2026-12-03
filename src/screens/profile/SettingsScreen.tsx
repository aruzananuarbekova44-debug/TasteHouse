import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Switch,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import ScreenHeader from '../../components/ScreenHeader';
import CustomInput from '../../components/CustomInput';
import CustomButton from '../../components/CustomButton';
import { RootScreenProps } from '../../navigation/types';

export default function SettingsScreen({
  navigation,
}: RootScreenProps<'Settings'>) {
  const { user, updateUser } = useAuth();

  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [address, setAddress] = useState(user?.address || '');

  const [notifications, setNotifications] = useState(true);
  const [promotions, setPromotions] = useState(true);
  const [orderUpdates, setOrderUpdates] = useState(true);

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem(
          'tastehouse_settings'
        );

        if (saved) {
          const settings = JSON.parse(saved);

          setNotifications(settings.notifications ?? true);
          setPromotions(settings.promotions ?? true);
          setOrderUpdates(settings.orderUpdates ?? true);
        }
      } catch (error) {
        console.log(error);
      }
    };

    loadSettings();
  }, []);

  const handleSave = async () => {
    setError('');
    setMessage('');

    if (!name.trim() || !email.includes('@')) {
      setError('Please enter valid personal information.');
      return;
    }

    setLoading(true);

    try {
      await updateUser({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        address: address.trim(),
      });

      await AsyncStorage.setItem(
        'tastehouse_settings',
        JSON.stringify({
          notifications,
          promotions,
          orderUpdates,
        })
      );

      setMessage('Settings saved successfully!');
    } catch {
      setError('Unable to save settings.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScreenHeader
        title="Settings"
        onBack={() => navigation.goBack()}
      />

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={styles.title}>Personal Information</Text>

        <View style={styles.card}>
          <CustomInput
            label="Full name"
            icon="person-outline"
            value={name}
            onChangeText={setName}
          />

          <CustomInput
            label="Email address"
            icon="mail-outline"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <CustomInput
            label="Phone number"
            icon="call-outline"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <CustomInput
            label="Delivery address"
            icon="location-outline"
            value={address}
            onChangeText={setAddress}
            multiline
          />
        </View>

        <Text style={styles.title}>Notifications</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.iconBox}>
              <Ionicons
                name="notifications-outline"
                size={24}
                color={COLORS.primary}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>
                Push Notifications
              </Text>

              <Text style={styles.description}>
                General notification preference
              </Text>
            </View>

            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{
                false: COLORS.border,
                true: COLORS.primaryLight,
              }}
              thumbColor={
                notifications ? COLORS.primary : COLORS.gray
              }
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={styles.iconBox}>
              <Ionicons
                name="pricetag-outline"
                size={24}
                color={COLORS.primary}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>
                Special Offers
              </Text>

              <Text style={styles.description}>
                Discounts and promotions
              </Text>
            </View>

            <Switch
              value={promotions}
              onValueChange={setPromotions}
              trackColor={{
                false: COLORS.border,
                true: COLORS.primaryLight,
              }}
              thumbColor={
                promotions ? COLORS.primary : COLORS.gray
              }
            />
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <View style={styles.iconBox}>
              <Ionicons
                name="bicycle-outline"
                size={24}
                color={COLORS.primary}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>
                Order Updates
              </Text>

              <Text style={styles.description}>
                Delivery status preferences
              </Text>
            </View>

            <Switch
              value={orderUpdates}
              onValueChange={setOrderUpdates}
              trackColor={{
                false: COLORS.border,
                true: COLORS.primaryLight,
              }}
              thumbColor={
                orderUpdates ? COLORS.primary : COLORS.gray
              }
            />
          </View>
        </View>

        <Text style={styles.title}>About Application</Text>

        <View style={styles.card}>
          <View style={styles.row}>
            <View style={styles.iconBox}>
              <Ionicons
                name="restaurant-outline"
                size={25}
                color={COLORS.primary}
              />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.rowTitle}>TasteHouse</Text>
              <Text style={styles.description}>
                Restaurant Food Ordering App
              </Text>
            </View>
          </View>

          <View style={styles.divider} />

          <View style={styles.row}>
            <Text style={styles.description}>
              Application version
            </Text>

            <Text style={styles.rowTitle}>1.0.0</Text>
          </View>

          <View style={styles.divider} />

          <Text style={styles.description}>
            Developed with React Native, TypeScript and Expo.
          </Text>
        </View>

        {!!error && (
          <Text style={styles.error}>{error}</Text>
        )}

        {!!message && (
          <View style={styles.successBox}>
            <Ionicons
              name="checkmark-circle"
              size={23}
              color={COLORS.success}
            />

            <Text style={styles.successText}>
              {message}
            </Text>
          </View>
        )}

        <CustomButton
          title="Save Changes"
          onPress={handleSave}
          loading={loading}
          style={{ marginTop: 20 }}
        />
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
    padding: 20,
    paddingBottom: 35,
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
  },
  title: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 15,
    marginTop: 10,
  },
  card: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    marginBottom: 22,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.text,
  },
  description: {
    fontSize: 12,
    color: COLORS.textSecondary,
    lineHeight: 19,
    marginTop: 4,
  },
  divider: {
    height: 1,
    backgroundColor: COLORS.border,
    marginVertical: 18,
  },
  error: {
    color: COLORS.error,
    fontSize: 14,
    marginBottom: 10,
  },
  successBox: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 15,
    borderRadius: 14,
    backgroundColor: '#DCFCE7',
  },
  successText: {
    color: COLORS.success,
    fontWeight: '700',
    flex: 1,
  },
});