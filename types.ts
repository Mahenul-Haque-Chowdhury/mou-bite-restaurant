export interface MenuItem {
  id: number;
  nameEn: string;
  nameBn: string;
  price: string;
  category: string;
  description?: string;
  image?: string;
  badge?: string;
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface ServiceFeature {
  title: string;
  description: string;
  icon: string;
}