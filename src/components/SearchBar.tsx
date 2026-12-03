import React from 'react';
import {
  View,
  TextInput,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

interface Props {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  onFilter?: () => void;
  autoFocus?: boolean;
}

export default function SearchBar({
  value,
  onChangeText,
  placeholder = 'Search your favorite food...',
  onFilter,
  autoFocus = false,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.search}>
        <Ionicons
          name="search-outline"
          size={23}
          color={COLORS.gray}
        />

        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={COLORS.gray}
          style={styles.input}
          autoFocus={autoFocus}
          returnKeyType="search"
        />

        {value.length > 0 && (
          <TouchableOpacity
            onPress={() => onChangeText('')}
          >
            <Ionicons
              name="close-circle"
              size={21}
              color={COLORS.gray}
            />
          </TouchableOpacity>
        )}
      </View>

      {onFilter && (
        <TouchableOpacity
          style={styles.filter}
          onPress={onFilter}
        >
          <Ionicons
            name="options-outline"
            size={24}
            color={COLORS.white}
          />
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  search: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    height: 54,
    paddingHorizontal: 15,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.border,
    backgroundColor: COLORS.white,
  },
  input: {
    flex: 1,
    fontSize: 14,
    color: COLORS.text,
  },
  filter: {
    width: 54,
    height: 54,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
});