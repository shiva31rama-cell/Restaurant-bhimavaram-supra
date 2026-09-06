import logoAsset from '../assets/logo/suprabhath-logo.svg';

export interface RestaurantTheme {
  primary: string;
  hover: string;
  light: string;
  accent: string;
  pageBackground: string;
  surface: string;
}

export interface RestaurantConfig {
  name: string;
  logo: string;
  tagline: string;
  description: string;
  address: string;
  phone?: string;
  secondaryPhone?: string;
  instagramUrl?: string;
  googleMapsUrl?: string;
  currencySymbol: string;
  currencyCode: string;
  openingHours?: string;
  specialItemIds: string[];
  theme: RestaurantTheme;
}

export const RESTAURANT_INFO: RestaurantConfig = {
  name: 'SUPRABHATH',
  logo: logoAsset,
  tagline: 'The Multi Cuisine Food Mansion',
  description:
    'Explore the authentic and delicious multi-cuisine menu of Suprabhat.',
  address:
    'Undi Road, beside Kishore Petrol Bunk, Balusumoodi, Bhimavaram, Andhra Pradesh 534202',
  phone: '7799066644',
  secondaryPhone: '8816222239',
  instagramUrl: undefined,
  googleMapsUrl:
    'https://www.google.com/maps/place/Suprabath+Restaurant/@16.5453424,81.5179814,17z/data=!3m1!4b1!4m6!3m5!1s0x3a37d2ab66b8ec6b:0xd03b102343d49a96!8m2!3d16.5453424!4d81.5179814!16s%2Fg%2F11bwz05g8l!18m1!1e1?entry=ttu',
  currencySymbol: '₹',
  currencyCode: 'INR',
  openingHours: 'Monday – Sunday: 11:00 AM – 11:00 PM',
  specialItemIds: [],
  theme: {
    primary: '#111827',
    hover: '#000000',
    light: '#F3F4F6',
    accent: '#374151',
    pageBackground: '#FFFFFF',
    surface: '#FAFAFA',
  },
};
