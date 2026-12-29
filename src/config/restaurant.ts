import logoAsset from "../assets/logo/suprabhath-logo.png";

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
  specialLogo: string;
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

export const RESTAURANT_INFO: RestaurantConfig = {
  name: "SUPRABHATH",
  logo: logoAsset,
  // Production welcome-page brand lockup. Keep this filename for the supplied full logo asset.
  specialLogo: "/suprabhath-special-logo.png",
  tagline: "", // I remove the The Multi Cuisine Food Mansion  here
  description:
    "Explore authentic and delicious multi-cuisine food in Bhimavaram.",
  address:
    "3-1-87, Beside Kishore Petrol Bunk, Undi Road, Bhimavaram - 534202, West Godavari Dist, Andhra Pradesh.",
  phone: "7799066644",
  secondaryPhone: "8816222239",
  email: "suprabhathfoods@gmail.com",
  instagramUrl: "https://www.instagram.com/suprabhaathfoods/",
  facebookUrl: "https://www.facebook.com/Suprabhaath/",
  // Fixed restaurant destination: this is a place/search URL, not a directions URL, so Google Maps
  // opens Suprabhath Restaurant itself instead of using the customer's current position as the destination.
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Suprabath%20Restaurant%2C%203-1-87%2C%20Beside%20Kishore%20Petrol%20Bunk%2C%20Undi%20Road%2C%20Bhimavaram%2C%20Andhra%20Pradesh%20534202",
  currencySymbol: "₹",
  currencyCode: "INR",
  openingHours: "Monday – Sunday: 11:00 AM – 11:00 PM",
  specialItemIds: [
    "chicken-hot-sour-soup",
    "chi-lemon-coriender-soup",
    "tandoori-vanjaram",
    "chicken-tikka",
    "unique-chicken",
    "dragon-chicken",
    "dilkush-biryani",
    "chitti-mutyalu-chicken-bir",
    "apricot-delight",
    "kurranika-mitta-with-icecream",
    "murgi-masala",
    "mango-lassi",
  ],
  theme: {
    primary: "#BD3024",
    hover: "#A5241B",
    light: "#FFF7F2",
    accent: "#EF7B2B",
    pageBackground: "#FFFFFF",
    surface: "#FFFFFF",
  },
};
