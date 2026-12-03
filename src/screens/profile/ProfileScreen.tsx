import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { CompositeScreenProps } from '@react-navigation/native';
import { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { COLORS } from '../../theme/colors';
import { useAuth } from '../../context/AuthContext';
import { useOrders } from '../../context/OrderContext';
import { useFavorites } from '../../context/FavoritesContext';
import ScreenHeader from '../../components/ScreenHeader';
import CustomButton from '../../components/CustomButton';
import {
  BottomTabParamList,
  RootStackParamList,
} from '../../navigation/types';

type Props = CompositeScreenProps<
  BottomTabScreenProps<BottomTabParamList, 'Profile'>,
  NativeStackScreenProps<RootStackParamList>
>;

type MenuItem = {
  title: string;
  description: string;
  icon: React.ComponentProps<typeof Ionicons>['name'];
  onPress: () => void;
};

export default function ProfileScreen({ navigation }: Props) {
  const { user, logout } = useAuth();
  const { orders } = useOrders();
  const { favorites } = useFavorites();

  const handleLogout = async () => {
  await logout();

  navigation.getParent()?.reset({
    index: 0,
    routes: [{ name: 'Login' }],
  });
};
  const menuItems: MenuItem[] = [
    {
      title: 'My Orders',
      description: 'View your order history',
      icon: 'receipt-outline',
      onPress: () => navigation.navigate('OrderHistory'),
    },
    {
      title: 'Delivery Address',
      description: user?.address || 'Add your address',
      icon: 'location-outline',
      onPress: () => navigation.navigate('Location'),
    },
    {
      title: 'My Favorites',
      description: 'Your saved favorite meals',
      icon: 'heart-outline',
      onPress: () => navigation.navigate('Favorites'),
    },
    {
      title: 'Account Settings',
      description: 'Manage your personal information',
      icon: 'settings-outline',
      onPress: () => navigation.navigate('Settings'),
    },
  ];

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <ScreenHeader
        title="My Profile"
        rightIcon="settings-outline"
        onRightPress={() => navigation.navigate('Settings')}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.profileCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.name?.charAt(0).toUpperCase() || 'T'}
            </Text>
          </View>

          <Text style={styles.name}>
            {user?.name || 'TasteHouse User'}
          </Text>

          <Text style={styles.email}>
            {user?.email || 'Welcome to TasteHouse'}
          </Text>

          {!!user?.phone && (
            <Text style={styles.email}>{user.phone}</Text>
          )}

          <TouchableOpacity
            style={styles.editButton}
            onPress={() => navigation.navigate('Settings')}
          >
            <Ionicons
              name="create-outline"
              size={18}
              color={COLORS.primary}
            />

            <Text style={styles.editText}>Edit Profile</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.stats}>
          <TouchableOpacity
            style={styles.statCard}
            onPress={() => navigation.navigate('OrderHistory')}
          >
            <Ionicons
              name="bag-handle-outline"
              size={28}
              color={COLORS.primary}
            />

            <Text style={styles.statNumber}>
              {orders.length}
            </Text>

            <Text style={styles.statLabel}>Orders</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.statCard}
            onPress={() => navigation.navigate('Favorites')}
          >
            <Ionicons
              name="heart-outline"
              size={28}
              color={COLORS.primary}
            />

            <Text style={styles.statNumber}>
              {favorites.length}
            </Text>

            <Text style={styles.statLabel}>Favorites</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>My Account</Text>

        <View style={styles.menu}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={item.title}
              onPress={item.onPress}
              style={[
                styles.menuItem,
                index !== menuItems.length - 1 &&
                  styles.menuBorder,
              ]}
            >
              <View style={styles.iconBox}>
                <Ionicons
                  name={item.icon}
                  size={24}
                  color={COLORS.primary}
                />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.menuTitle}>
                  {item.title}
                </Text>

                <Text
                  style={styles.menuDescription}
                  numberOfLines={1}
                >
                  {item.description}
                </Text>
              </View>

              <Ionicons
                name="chevron-forward"
                size={21}
                color={COLORS.gray}
              />
            </TouchableOpacity>
          ))}
        </View>

        <CustomButton
          title="Log Out"
          variant="outline"
          onPress={handleLogout}
          style={{ marginTop: 25 }}
        />

        <Text style={styles.version}>
          TasteHouse • Version 1.0.0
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
    padding: 20,
    paddingBottom: 35,
    width: '100%',
    maxWidth: 650,
    alignSelf: 'center',
  },
  profileCard: {
    backgroundColor: COLORS.white,
    borderRadius: 25,
    padding: 25,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: COLORS.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 18,
  },
  avatarText: {
    color: COLORS.white,
    fontSize: 42,
    fontWeight: '900',
  },
  name: {
    fontSize: 25,
    fontWeight: '900',
    color: COLORS.text,
  },
  email: {
    fontSize: 14,
    color: COLORS.textSecondary,
    marginTop: 7,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 20,
    paddingVertical: 11,
    backgroundColor: COLORS.primaryLight,
    borderRadius: 12,
    marginTop: 20,
  },
  editText: {
    color: COLORS.primary,
    fontWeight: '700',
  },
  stats: {
    flexDirection: 'row',
    gap: 15,
    marginVertical: 22,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 20,
    gap: 7,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  statNumber: {
    fontSize: 25,
    fontWeight: '900',
    color: COLORS.text,
  },
  statLabel: {
    color: COLORS.textSecondary,
    fontSize: 13,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: COLORS.text,
    marginBottom: 15,
  },
  menu: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 17,
  },
  menuBorder: {
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  iconBox: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: COLORS.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuTitle: {
    color: COLORS.text,
    fontSize: 15,
    fontWeight: '700',
  },
  menuDescription: {
    color: COLORS.gray,
    fontSize: 12,
    marginTop: 5,
  },
  version: {
    textAlign: 'center',
    color: COLORS.gray,
    fontSize: 12,
    marginTop: 25,
  },
});