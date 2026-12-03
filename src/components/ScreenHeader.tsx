import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { COLORS } from '../theme/colors';

interface Props {
  title: string;
  onBack?: () => void;
  rightIcon?: React.ComponentProps<typeof Ionicons>['name'];
  onRightPress?: () => void;
}

export default function ScreenHeader({
  title,
  onBack,
  rightIcon,
  onRightPress,
}: Props) {
  return (
    <View style={styles.container}>
      {onBack ? (
        <TouchableOpacity
          style={styles.button}
          onPress={onBack}
        >
          <Ionicons
            name="chevron-back"
            size={25}
            color={COLORS.text}
          />
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}

      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      {rightIcon ? (
        <TouchableOpacity
          style={styles.button}
          onPress={onRightPress}
        >
          <Ionicons
            name={rightIcon}
            size={23}
            color={COLORS.text}
          />
        </TouchableOpacity>
      ) : (
        <View style={styles.placeholder} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    paddingVertical: 12,
    backgroundColor: COLORS.background,
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.text,
    marginHorizontal: 8,
  },
  button: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.border,
    alignItems: 'center',
    justifyContent: 'center',
  },
  placeholder: {
    width: 42,
    height: 42,
  },
});