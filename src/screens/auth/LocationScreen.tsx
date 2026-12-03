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

const cities = [
  'Almaty',
  'Astana',
  'Shymkent',
  'Karaganda',
];

export default function LocationScreen({
  navigation,
}: RootScreenProps<'Location'>) {
  const { setAddress } = useAuth();

  const [city, setCity] = useState('Almaty');
  const [street, setStreet] = useState('');
  const [apartment, setApartment] = useState('');
  const [error, setError] = useState('');

  const handleContinue = async () => {
    if (!street.trim()) {
      setError('Please enter your delivery address.');
      return;
    }

    const address = [
      city,
      street.trim(),
      apartment.trim()
        ? `Apartment ${apartment.trim()}`
        : '',
    ]
      .filter(Boolean)
      .join(', ');

    try {
      await setAddress(address);

      navigation.reset({
        index: 0,
        routes: [{ name: 'Main' }],
      });
    } catch {
      setError('Unable to save address. Please try again.');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.iconBox}>
          <Ionicons
            name="location"
            size={70}
            color={COLORS.primary}
          />
        </View>

        <Text style={styles.title}>Choose your location</Text>

        <Text style={styles.subtitle}>
          Where should we deliver your delicious food?
        </Text>

        <Text style={styles.label}>Select your city</Text>

        <View style={styles.cities}>
          {cities.map((item) => (
            <TouchableOpacity
              key={item}
              onPress={() => setCity(item)}
              style={[
                styles.city,
                city === item && styles.selected,
              ]}
            >
              <Ionicons
                name="location-outline"
                size={20}
                color={
                  city === item
                    ? COLORS.primary
                    : COLORS.gray
                }
              />

              <Text
                style={[
                  styles.cityText,
                  city === item && styles.selectedText,
                ]}
              >
                {item}
              </Text>

              {city === item && (
                <Ionicons
                  name="checkmark-circle"
                  size={20}
                  color={COLORS.primary}
                />
              )}
            </TouchableOpacity>
          ))}
        </View>

        <CustomInput
          label="Street and house number"
          icon="home-outline"
          placeholder="Abay Avenue, 25"
          value={street}
          onChangeText={setStreet}
          error={error}
        />

        <CustomInput
          label="Apartment (optional)"
          icon="business-outline"
          placeholder="Apartment number"
          value={apartment}
          onChangeText={setApartment}
        />

        <CustomButton
          title="Confirm Location"
          onPress={handleContinue}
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
    padding: 24,
    paddingBottom: 35,
    width: '100%',
    maxWidth: 500,
    alignSelf: 'center',
  },
  iconBox: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginVertical: 20,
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
    marginTop: 10,
    marginBottom: 25,
  },
  label: {
    fontSize: 15,
    fontWeight: '700',
    color: COLORS.text,
    marginBottom: 12,
  },
  cities: {
    gap: 10,
    marginBottom: 22,
  },
  city: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  selected: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primaryLight,
  },
  cityText: {
    flex: 1,
    fontSize: 15,
    color: COLORS.text,
    fontWeight: '600',
  },
  selectedText: {
    color: COLORS.primary,
  },
});