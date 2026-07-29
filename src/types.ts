export interface CartItem {
  id: string;
  name: string;
  variant: string;
  price: number;
  originalPrice: number;
  quantity: number;
  image: string;
  includesGift?: boolean;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  date: string;
  title: string;
  content: string;
  verified: boolean;
  productName: string;
  avatar?: string;
}

export interface Formula {
  id: string;
  name: string;
  mood: string;
  color: string;
  badgeBg: string;
  textColor: string;
  description: string;
  ingredients: string[];
  iconName: string;
}
