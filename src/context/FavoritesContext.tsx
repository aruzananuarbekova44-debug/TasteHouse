import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Food } from '../types';

interface FavoritesContextType {
  favorites: Food[];
  toggleFavorite: (food: Food) => void;
  isFavorite: (foodId: string) => boolean;
  removeFavorite: (foodId: string) => void;
  clearFavorites: () => void;
}

const FavoritesContext = createContext<
  FavoritesContextType | undefined
>(undefined);

export const FavoritesProvider = ({
  children,
}: {
  children: ReactNode;
}) => {
  const [favorites, setFavorites] = useState<Food[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const loadFavorites = async () => {
      try {
        const saved = await AsyncStorage.getItem(
          'tastehouse_favorites'
        );

        if (saved) {
          setFavorites(JSON.parse(saved));
        }
      } catch (error) {
        console.log(error);
      } finally {
        setLoaded(true);
      }
    };

    loadFavorites();
  }, []);

  useEffect(() => {
    if (loaded) {
      AsyncStorage.setItem(
        'tastehouse_favorites',
        JSON.stringify(favorites)
      ).catch(console.log);
    }
  }, [favorites, loaded]);

  const toggleFavorite = (food: Food) => {
    setFavorites((previous) => {
      const exists = previous.some(
        (item) => item.id === food.id
      );

      if (exists) {
        return previous.filter(
          (item) => item.id !== food.id
        );
      }

      return [...previous, food];
    });
  };

  const isFavorite = (foodId: string) => {
    return favorites.some(
      (item) => item.id === foodId
    );
  };

  const removeFavorite = (foodId: string) => {
    setFavorites((previous) =>
      previous.filter(
        (item) => item.id !== foodId
      )
    );
  };

  const clearFavorites = () => {
    setFavorites([]);
  };

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        removeFavorite,
        clearFavorites,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error(
      'useFavorites must be used inside FavoritesProvider'
    );
  }

  return context;
};