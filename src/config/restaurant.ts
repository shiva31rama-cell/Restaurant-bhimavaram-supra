import logoAsset from '../assets/logo/logo.png';

export interface RestaurantTheme {
  primary: string;
  hover: string;
  light: string;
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

  /*
   * Exact Google Maps location of the restaurant.
   */
  googleMapsUrl?: string;

  currencySymbol: string;
  currencyCode: string;

  openingHours?: string;

  theme: RestaurantTheme;
}

export const RESTAURANT_INFO: RestaurantConfig = {
  /*
   * ============================================================
   * BASIC RESTAURANT INFORMATION
   * ============================================================
   */

  name: 'SUPRABHATH',

  logo: logoAsset,

  tagline: 'The Multi Cuisine Food Mansion',

  description:
    'Explore the authentic and delicious multi-cuisine menu of Suprabhat.',

  /*
   * ============================================================
   * ADDRESS
   * ============================================================
   */

  address:
    'Undi Road, beside Kishore Petrol Bunk, Balusumoodi, Bhimavaram, Andhra Pradesh 534202',

  /*
   * ============================================================
   * CONTACT NUMBERS
   * ============================================================
   */

  phone: '7799066644',

  secondaryPhone: '8816222239',

  /*
   * ============================================================
   * INSTAGRAM
   * ============================================================
   *
   * Add the official Instagram URL here later.
   */

  instagramUrl: undefined,

  /*
   * ============================================================
   * EXACT GOOGLE MAPS LOCATION
   * ============================================================
   *
   * This is the exact Google Maps link supplied for
   * Suprabath Restaurant.
   */

  googleMapsUrl:
    'https://www.google.com/maps/place/Suprabath+Restaurant/@16.5453424,81.5179814,17z/data=!3m1!4b1!4m6!3m5!1s0x3a37d2ab66b8ec6b:0xd03b102343d49a96!8m2!3d16.5453424!4d81.5179814!16s%2Fg%2F11bwz05g8l!18m1!1e1?entry=ttu&g_ep=EgoyMDI2MDgyNi4wIKXMDSoASAFQAw%3D%3D',

  /*
   * ============================================================
   * CURRENCY
   * ============================================================
   */

  currencySymbol: '₹',

  currencyCode: 'INR',

  /*
   * ============================================================
   * OPENING HOURS
   * ============================================================
   */

  openingHours:
    'Monday – Sunday: 11:00 AM – 11:00 PM',

  /*
   * ============================================================
   * RESTAURANT THEME
   * ============================================================
   */

  theme: {
    primary: '#c62828',
    hover: '#9f1d1d',
    light: '#fff1f1',
  },
};