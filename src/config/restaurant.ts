import logoAsset from '../assets/logo/suprabhath-logo.png';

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
  email?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  googleMapsUrl?: string;
  currencySymbol: string;
  currencyCode: string;
  openingHours?: string;
  specialItemIds: string[];
  theme: RestaurantTheme;
}

// Use the exact supplied logo as a Vite-managed source asset.
// This guarantees the PNG is copied into the production build instead of
// depending on a separately-served public/ path in the Cloudflare deployment.
export const RESTAURANT_INFO: RestaurantConfig = {
  name: 'SUPRABHATH',
  logo: logoAsset,
  tagline: 'The Multi Cuisine Food Mansion',
  description: 'Explore authentic and delicious multi-cuisine food in Bhimavaram.',
  address: '3-1-87, Beside Kishore Petrol Bunk, Undi Road, Bhimavaram - 534202, West Godavari Dist, Andhra Pradesh.',
  phone: '7799066644',
  secondaryPhone: '8816222239',
  email: 'suprabhathfoods@gmail.com',
  instagramUrl: 'https://www.instagram.com/suprabhathfoods?stkn=MXY5czl1dDgyb2M2dg==',
  facebookUrl: 'https://www.facebook.com/Suprabhaath/',
  googleMapsUrl: 'https://www.google.com/maps/place/Suprabath+Restaurant/@16.5453424,81.5179814,17z/data=!3m1!4b1!4m6!3m5!1s0x3a37d2ab66b8ec6b:0xd03b102343d49a96!8m2!3d16.5453424!4d81.5179814!16s%2Fg%2F11bwz05g8l!18m1!1e1?entry=ttu',
  currencySymbol: '₹',
  currencyCode: 'INR',
  openingHours: 'Monday – Sunday: 11:00 AM – 11:00 PM',
  specialItemIds: [],
  theme: {
    primary: '#BD3024',
    hover: '#A5241B',
    light: '#FFF7F2',
    accent: '#EF7B2B',
    pageBackground: '#FFFFFF',
    surface: '#FFFFFF',
  },
};
