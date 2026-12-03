import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (
    name: string,
    email: string,
    phone: string,
    password: string
  ) => Promise<boolean>;
  logout: () => Promise<void>;
  updateUser: (data: Partial<User>) => Promise<void>;
  setAddress: (address: string) => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(
  undefined
);

export const AuthProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      const savedUser = await AsyncStorage.getItem(
        'tastehouse_user'
      );

      if (savedUser) {
        setUser(JSON.parse(savedUser));
      }
    } catch (error) {
      console.log('Load user error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveUser = async (newUser: User) => {
    await AsyncStorage.setItem(
      'tastehouse_user',
      JSON.stringify(newUser)
    );
    setUser(newUser);
  };

  const login = async (
    email: string,
    password: string
  ): Promise<boolean> => {
    if (!email.includes('@') || password.length < 6) {
      return false;
    }

    try {
      const saved = await AsyncStorage.getItem(
        'tastehouse_profile'
      );

      const profile: User | null = saved
        ? JSON.parse(saved)
        : null;

      const newUser: User =
        profile?.email === email.trim().toLowerCase()
          ? profile
          : {
              id: Date.now().toString(),
              name: email.split('@')[0],
              email: email.trim().toLowerCase(),
              phone: '',
            };

      await saveUser(newUser);
      return true;
    } catch {
      return false;
    }
  };

  const register = async (
    name: string,
    email: string,
    phone: string,
    password: string
  ): Promise<boolean> => {
    if (
      !name.trim() ||
      !email.includes('@') ||
      !phone.trim() ||
      password.length < 6
    ) {
      return false;
    }

    try {
      const newUser: User = {
        id: Date.now().toString(),
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone,
      };

      await AsyncStorage.setItem(
        'tastehouse_profile',
        JSON.stringify(newUser)
      );

      await saveUser(newUser);
      return true;
    } catch {
      return false;
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem('tastehouse_user');
    setUser(null);
  };

  const updateUser = async (data: Partial<User>) => {
    if (!user) return;

    const updatedUser = {
      ...user,
      ...data,
    };

    await saveUser(updatedUser);

    await AsyncStorage.setItem(
      'tastehouse_profile',
      JSON.stringify(updatedUser)
    );
  };

  const setAddress = async (address: string) => {
    await updateUser({ address });
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateUser,
        setAddress,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      'useAuth must be used inside AuthProvider'
    );
  }

  return context;
};