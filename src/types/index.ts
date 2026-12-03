export interface Category {
  id: string;
  name: string;
  icon: string;
  image: string;
}

export interface Food {
  id: string;
  name: string;
  description: string;
  price: number;
  oldPrice?: number;
  categoryId: string;
  image: string;
  rating: number;
  reviews: number;
  preparationTime: string;
  calories: number;
  ingredients: string[];
  isPopular?: boolean;
}

export interface CartItem {
  food: Food;
  quantity: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  address?: string;
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  address: string;
  paymentMethod: string;
  date: string;
  status: 'pending' | 'preparing' | 'delivering' | 'completed';
}