export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price: string;
  image?: string;
  category: 'Specials' | 'Appetizers' | 'Soup' | 'Beef' | 'Chicken' | 'Pork' | 'Vegetables';
  isSpecial?: boolean;
}

export interface Review {
  id: number;
  author: string;
  date: string; // ISO string or formatted date
  rating: number; // 1-5
  title: string;
  content: string;
}

export interface BusinessInfo {
  name: string;
  address: string;
  cityStateZip: string;
  phone: string;
  yearsInBusiness: number;
  hours: {
    monThu: string;
    friSat: string;
    sun: string;
  };
}