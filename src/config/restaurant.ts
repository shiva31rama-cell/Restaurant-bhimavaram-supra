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

// Keep the supplied restaurant logo as a stable browser URL instead of a Vite source import.
// This avoids the broken-image issue seen on the deployed Cloudflare build when the asset path is rewritten.
const SUPRABHATH_LOGO_URL = 'https://raw.githubusercontent.com/shiva31rama-cell/Restaurant-bhimavaram-supra/main/src/assets/logo/Screenshot%202026-09-05%20063640.png';

export const RESTAURANT_INFO: RestaurantConfig = {
  name: 'SUPRABHATH',
  logo: SUPRABHATH_LOGO_URL,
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
