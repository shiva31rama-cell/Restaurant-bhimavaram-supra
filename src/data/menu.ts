export interface MenuItemData {
  id: string;
  name: string;
  description?: string;
  price?: number;
  fullPrice?: number;
  halfPrice?: number;
  priceLabel?: string;
  image?: string;
  isVeg: boolean;
  isPopular?: boolean;
  isNew?: boolean;
  badge?: string;
  isAvailable: boolean;
}

export interface MenuCategory { id: string; name: string; items: MenuItemData[]; }

export const MENU_DATA: MenuCategory[] = [
  { id: "non-veg-soups", name: "Non Veg Soups", items: [
    { id: "chicken-hot-sour-soup", name: "Chicken Hot & Sour Soup", price: 100, isVeg: false, isAvailable: true },
    { id: "chicken-manchow-soup", name: "Chicken Manchow Soup", price: 100, isVeg: false, isAvailable: true },
    { id: "chicken-sweet-corn-soup", name: "Chicken Sweet Corn Soup", price: 100, isVeg: false, isAvailable: true },
    { id: "chicken-clear-soup", name: "Chicken Clear Soup", price: 100, isVeg: false, isAvailable: true },
    { id: "chicken-coriander-clear-soup", name: "Chicken Coriander Clear Soup", price: 100, isVeg: false, isAvailable: true },
  ] },
  { id: "veg-soups", name: "Veg Soups", items: [
    { id: "veg-soup", name: "Veg Soup", price: 100, isVeg: true, isAvailable: true },
    { id: "veg-hot-sour-soup", name: "Veg Hot Sour Soup", price: 100, isVeg: true, isAvailable: true },
    { id: "veg-manchow-soup", name: "Veg Manchow Soup", price: 100, isVeg: true, isAvailable: true },
    { id: "veg-sweet-corn-soup", name: "Veg Sweet Corn Soup", price: 100, isVeg: true, isAvailable: true },
    { id: "veg-coriander-clear-soup", name: "Veg Coriander Clear Soup", price: 100, isVeg: true, isAvailable: true },
    { id: "lemon-corn-soup", name: "Lemon Corn Soup", price: 100, isVeg: true, isAvailable: true },
  ] },
  { id: "veg-starters", name: "Veg Starters", items: [
    { id: "veg-manchuria", name: "Veg Manchuria", price: 100, isVeg: true, isAvailable: true },
    { id: "veg-65", name: "Veg 65", price: 100, isVeg: true, isAvailable: true },
    { id: "paneer-manchuria", name: "Paneer Manchuria", price: 180, isVeg: true, isAvailable: true },
    { id: "paneer-chilli", name: "Paneer Chilli", price: 180, isVeg: true, isAvailable: true },
    { id: "paneer-65", name: "Paneer 65", price: 180, isVeg: true, isAvailable: true },
    { id: "mushroom-chilli", name: "Mushroom Chilli", price: 200, isVeg: true, isAvailable: true },
    { id: "mushroom-manchuria", name: "Mushroom Manchuria", price: 200, isVeg: true, isAvailable: true },
    { id: "mushroom-65", name: "Mushroom 65", price: 200, isVeg: true, isAvailable: true },
    { id: "baby-corn-chilli", name: "Baby Corn Chilli", price: 200, isVeg: true, isAvailable: true },
    { id: "baby-corn-65", name: "Baby Corn 65", price: 200, isVeg: true, isAvailable: true },
    { id: "baby-corn-manchuria", name: "Baby Corn Manchuria", price: 200, isVeg: true, isAvailable: true },
  ] },
  { id: "non-veg-starters", name: "Non Veg Starters", items: [
    { id: "egg-manchuria", name: "Egg Manchuria", price: 150, isVeg: false, isAvailable: true },
    { id: "egg-65", name: "Egg 65", price: 150, isVeg: false, isAvailable: true },
    { id: "chilli-chicken", name: "Chilli Chicken", price: 200, isVeg: false, isAvailable: true },
    { id: "chicken-manchuria", name: "Chicken Manchuria", price: 200, isVeg: false, isAvailable: true },
    { id: "chicken-65", name: "Chicken 65", price: 200, isVeg: false, isAvailable: true },
    { id: "ginger-chicken", name: "Ginger Chicken", price: 200, isVeg: false, isAvailable: true },
    { id: "dragon-chicken", name: "Dragon Chicken", price: 250, isVeg: false, isAvailable: true },
    { id: "chicken-majesty", name: "Chicken Majesty", price: 250, isVeg: false, isAvailable: true },
    { id: "chicken-555", name: "Chicken 555", price: 250, isVeg: false, isAvailable: true },
    { id: "kaju-chicken", name: "Kaju Chicken", price: 250, isVeg: false, isAvailable: true },
    { id: "chicken-lollipop", name: "Chicken Lollipop (6)", price: 180, isVeg: false, isAvailable: true },
    { id: "chicken-wings", name: "Chicken Wings (15)", price: 200, isVeg: false, isAvailable: true },
    { id: "lemon-chicken", name: "Lemon Chicken", price: 250, isVeg: false, isAvailable: true },
    { id: "chicken-gulzar", name: "Chicken Gulzar", price: 300, isVeg: false, isAvailable: true },
    { id: "stick-chicken", name: "Stick Chicken", price: 250, isVeg: false, isAvailable: true },
    { id: "schezwan-chicken", name: "Schezwan Chicken", price: 200, isVeg: false, isAvailable: true },
    { id: "garlic-chicken", name: "Garlic Chicken", price: 200, isVeg: false, isAvailable: true },
    { id: "chicken-keema-balls", name: "Chicken Keema Balls", price: 300, isVeg: false, isAvailable: true },
    { id: "guntur-mirapakay-kodi", name: "Guntur Mirapakay Kodi", price: 300, isVeg: false, isAvailable: true },
  ] },
  { id: "tandoori-starter", name: "Tandoori Starter", items: [
    { id: "tandoori-chicken", name: "Tandoori Chicken", halfPrice: 220, fullPrice: 400, isVeg: false, isAvailable: true },
    { id: "tandoori-kabab", name: "Tandoori Kabab", halfPrice: 140, fullPrice: 280, isVeg: false, isAvailable: true },
    { id: "chicken-tikka", name: "Chicken Tikka", halfPrice: 150, fullPrice: 300, isVeg: false, isAvailable: true },
    { id: "pudina-kabab", name: "Pudina Kabab", halfPrice: 250, fullPrice: 500, isVeg: false, isAvailable: true },
    { id: "pudina-tikka", name: "Pudina Tikka", halfPrice: 150, fullPrice: 300, isVeg: false, isAvailable: true },
    { id: "garlic-kabab", name: "Garlic Kabab", halfPrice: 250, fullPrice: 500, isVeg: false, isAvailable: true },
    { id: "garlic-tikka", name: "Garlic Tikka", halfPrice: 150, fullPrice: 300, isVeg: false, isAvailable: true },
    { id: "lahori-kabab", name: "Lahori Kabab", halfPrice: 250, fullPrice: 500, isVeg: false, isAvailable: true },
    { id: "lahori-tikka", name: "Lahori Tikka", halfPrice: 150, fullPrice: 300, isVeg: false, isAvailable: true },
  ] },
  { id: "veg-tandoori-starter", name: "Veg Tandoori Starter", items: [
    { id: "paneer-tikka", name: "Paneer Tikka", price: 200, isVeg: true, isAvailable: true },
    { id: "mushroom-tikka", name: "Mushroom Tikka", price: 200, isVeg: true, isAvailable: true },
    { id: "baby-corn-tikka", name: "Baby Corn Tikka", price: 200, isVeg: true, isAvailable: true },
  ] },
  { id: "biryanis", name: "Biryani's", items: [
    { id: "chicken-dum-biryani", name: "Chicken Dum Biryani", halfPrice: 150, fullPrice: 250, isVeg: false, isAvailable: true },
    { id: "chicken-fry-biryani", name: "Chicken Fry Biryani", halfPrice: 150, fullPrice: 250, isVeg: false, isAvailable: true },
    { id: "chicken-rost-biryani", name: "Chicken Rost Biryani", halfPrice: 150, fullPrice: 250, isVeg: false, isAvailable: true },
    { id: "mutton-dum-biryani", name: "Mutton Dum Biryani", halfPrice: 300, fullPrice: 400, isVeg: false, isAvailable: true },
    { id: "mutton-rost-biryani", name: "Mutton Rost Biryani", halfPrice: 300, fullPrice: 400, isVeg: false, isAvailable: true },
    { id: "rambo-biryani", name: "Rambo Biryani", price: 300, isVeg: false, isAvailable: true },
    { id: "chicken-boneless-biryani", name: "Chicken Boneless Biryani", price: 300, isVeg: false, isAvailable: true },
    { id: "kabab-biryani", name: "Kabab Biryani", price: 300, isVeg: false, isAvailable: true },
    { id: "prawns-biryani", name: "Prawns Biryani", halfPrice: 300, fullPrice: 400, isVeg: false, isAvailable: true },
    { id: "mixed-biryani", name: "Mixed Biryani", halfPrice: 300, fullPrice: 400, isVeg: false, isAvailable: true },
    { id: "mughalai-biryani", name: "Mughalai Biryani", price: 350, isVeg: false, isAvailable: true },
    { id: "punjabi-chicken-biryani", name: "Punjabi Chicken Biryani", price: 300, isVeg: false, isAvailable: true },
    { id: "biryani-spot-special-biryani", name: "Biryani Spot Special Biryani", price: 350, isVeg: false, isAvailable: true },
    { id: "family-pack-biryani", name: "Family Pack Biryani", price: 600, isVeg: false, isAvailable: true },
  ] },
  { id: "veg-friedrice", name: "Veg Friedrice", items: [
    { id: "veg-friedrice", name: "Veg Friedrice", price: 80, isVeg: true, isAvailable: true },
    { id: "sp-veg-friedrice", name: "SP. Veg Friedrice", price: 200, isVeg: true, isAvailable: true },
    { id: "schezwan-friedrice", name: "Schezwan Friedrice", price: 120, isVeg: true, isAvailable: true },
    { id: "paneer-friedrice", name: "Paneer Friedrice", price: 160, isVeg: true, isAvailable: true },
    { id: "kaju-friedrice", name: "Kaju Friedrice", price: 160, isVeg: true, isAvailable: true },
    { id: "sweet-corn-friedrice", name: "Sweet Corn Friedrice", price: 160, isVeg: true, isAvailable: true },
    { id: "mushroom-friedrice", name: "Mushroom Friedrice", price: 160, isVeg: true, isAvailable: true },
  ] },
  { id: "noodles", name: "Noodles", items: [
    { id: "veg-noodles", name: "Veg Noodles", price: 80, isVeg: true, isAvailable: true },
    { id: "chicken-noodles", name: "Chicken Noodles", price: 100, isVeg: false, isAvailable: true },
  ] },
  { id: "non-veg-friedrice", name: "Non Veg Friedrice", items: [
    { id: "chicken-friedrice", name: "Chicken Friedrice", halfPrice: 100, fullPrice: 150, isVeg: false, isAvailable: true },
    { id: "double-egg-friedrice", name: "Double Egg Friedrice", halfPrice: 100, fullPrice: 150, isVeg: false, isAvailable: true },
    { id: "sp-chicken-friedrice", name: "SP. Chicken Friedrice", price: 250, isVeg: false, isAvailable: true },
    { id: "chicken-schezwan-friedrice", name: "Chicken Schezwan Friedrice", halfPrice: 120, fullPrice: 160, isVeg: false, isAvailable: true },
    { id: "mixed-friedrice", name: "Mixed Friedrice", halfPrice: 300, fullPrice: 400, isVeg: false, isAvailable: true },
    { id: "triple-friedrice", name: "Triple Friedrice", price: 250, isVeg: false, isAvailable: true },
    { id: "mutton-friedrice", name: "Mutton Friedrice", halfPrice: 300, fullPrice: 400, isVeg: false, isAvailable: true },
  ] },
  { id: "roti-nons", name: "Roti & Nons", items: [
    { id: "tandoori-roti", name: "Tandoori Roti", price: 20, isVeg: true, isAvailable: true },
    { id: "tandoori-butter-roti", name: "Tandoori Butter Roti", price: 25, isVeg: true, isAvailable: true },
    { id: "butter-naan", name: "Butter Naan", price: 40, isVeg: true, isAvailable: true },
    { id: "plain-naan", name: "Plain Naan", price: 30, isVeg: true, isAvailable: true },
    { id: "garlic-naan", name: "Garlic Naan", price: 50, isVeg: true, isAvailable: true },
    { id: "cheese-naan", name: "Cheese Naan", price: 60, isVeg: true, isAvailable: true },
    { id: "masala-kulcha", name: "Masala Kulcha", price: 70, isVeg: true, isAvailable: true },
  ] },
  { id: "veg-curries", name: "Veg Curries", items: [
    { id: "paneer-curry", name: "Paneer Curry", price: 150, isVeg: true, isAvailable: true },
    { id: "paneer-butter-masala", name: "Paneer Butter Masala", price: 150, isVeg: true, isAvailable: true },
    { id: "kaju-paneer", name: "Kaju Paneer", price: 200, isVeg: true, isAvailable: true },
    { id: "kaju-tamota", name: "Kaju Tamota", price: 150, isVeg: true, isAvailable: true },
    { id: "kaju-masala", name: "Kaju Masala", price: 200, isVeg: true, isAvailable: true },
    { id: "palak-paneer", name: "Palak Paneer", price: 150, isVeg: true, isAvailable: true },
    { id: "mushroom-curry", name: "Mushroom Curry", price: 200, isVeg: true, isAvailable: true },
    { id: "baby-corn-curry", name: "Baby Corn Curry", price: 180, isVeg: true, isAvailable: true },
  ] },
  { id: "non-veg-curries", name: "Non Veg Curries", items: [
    { id: "chicken-boneless-curry", name: "Chicken Boneless Curry", price: 150, isVeg: false, isAvailable: true },
    { id: "butter-chicken", name: "Butter Chicken", price: 150, isVeg: false, isAvailable: true },
    { id: "chicken-kohlapuri", name: "Chicken Kohlapuri", price: 150, isVeg: false, isAvailable: true },
    { id: "kadai-chicken", name: "Kadai Chicken", price: 150, isVeg: false, isAvailable: true },
    { id: "hyderabadi-curry", name: "Hyderabadi Curry", price: 150, isVeg: false, isAvailable: true },
    { id: "mogalai-chicken", name: "Mogalai Chicken", price: 200, isVeg: false, isAvailable: true },
    { id: "chicken-patiala-curry", name: "Chicken Patiala Curry", price: 200, isVeg: false, isAvailable: true },
    { id: "chicken-tikka-masala", name: "Chicken Tikka Masala", price: 200, isVeg: false, isAvailable: true },
    { id: "mutton-curry", name: "Mutton Curry", price: 250, isVeg: false, isAvailable: true },
    { id: "prawns-curry", name: "Prwans Curry", price: 250, isVeg: false, isAvailable: true },
    { id: "chicken-keema-masala", name: "Chicken Keema Masala", price: 250, isVeg: false, isAvailable: true },
    { id: "palak-chicken", name: "Palak Chicken", price: 200, isVeg: false, isAvailable: true },
    { id: "methi-chicken", name: "Methi Chicken", price: 200, isVeg: false, isAvailable: true },
  ] },
];
