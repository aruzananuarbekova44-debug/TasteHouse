import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';
import CustomButton from './CustomButton';

interface Props {
  icon?: React.ComponentProps<typeof Ionicons>['name'];
  title: string;
  description: string;
  buttonTitle?: string;
  onPress?: () => void;
}

export default function EmptyState({
  icon = 'basket-outline',
  title,
  description,
  buttonTitle,
  onPress,
}: Props) {
  return (
    <View style={styles.container}>
      <View style={styles.iconContainer}>
        <Ionicons
          name={icon}
          size={64}
          color={COLORS.primary}
        />
      </View>

      <Text style={styles.title}>{title}</Text>

      <Text style={styles.description}>
        {description}
      </Text>

      {buttonTitle && onPress && (
        <CustomButton
          title={buttonTitle}
          onPress={onPress}
          style={styles.button}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 30,
  },
  iconContainer: {
    width: 130,
    height: 130,
    borderRadius: 65,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 25,
  },
  title: {
    fontSize: 23,
    fontWeight: '800',
    color: COLORS.text,
    textAlign: 'center',
    marginBottom: 10,
  },
  description: {
    fontSize: 15,
    lineHeight: 23,
    color: COLORS.textSecondary,
    textAlign: 'center',
  },
  button: {
    width: '100%',
    marginTop: 25,
  },
});