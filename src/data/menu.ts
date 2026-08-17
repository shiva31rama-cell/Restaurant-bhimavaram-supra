import placeholderImg from '../assets/images/placeholder.png';

export interface MenuItemData {
  id: string;
  name: string;
  description?: string;
  price: number;
  image?: string; // Path or imported module
  isVeg: boolean; // true = Veg, false = Non-Veg
  badge?: string; // e.g. "Chef's Special", "Best Seller"
  isAvailable: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItemData[];
}

export const MENU_DATA: MenuCategory[] = [
  {
    id: "starters",
    name: "Starters",
    items: [
      {
        id: "paneer-tikka",
        name: "Paneer Tikka",
        description: "Grilled cottage cheese cubes marinated in spiced yogurt, skewered with onions and bell peppers, charred in tandoor.",
        price: 249,
        image: placeholderImg,
        isVeg: true,
        badge: "Chef's Special",
        isAvailable: true
      },
      {
        id: "chicken-tikka",
        name: "Tandoori Chicken Tikka",
        description: "Succulent boneless chicken pieces marinated in yogurt and Kashmiri red chillies, charcoal grilled to tender smoky perfection.",
        price: 299,
        image: placeholderImg,
        isVeg: false,
        badge: "Best Seller",
        isAvailable: true
      },
      {
        id: "hara-bhara-kebab",
        name: "Hara Bhara Kebab",
        description: "Spiced patties made of fresh spinach, green peas, mashed potatoes, and delicate spices, pan-fried to crisp perfection.",
        price: 199,
        image: placeholderImg,
        isVeg: true,
        isAvailable: false // Shows unavailable state
      }
    ]
  },
  {
    id: "soups",
    name: "Soups",
    items: [
      {
        id: "tomato-shorba",
        name: "Tomato & Coriander Shorba",
        description: "A warm, aromatic thin soup made from vine-ripened tomatoes, roasted coriander stems, and light Indian herbs.",
        price: 149,
        image: undefined, // Test no-image layout fallback
        isVeg: true,
        isAvailable: true
      },
      {
        id: "hot-sour-chicken",
        name: "Spicy Hot & Sour Chicken Soup",
        description: "A thick, comforting Chinese-style soup packed with chicken shreds, wild mushrooms, vinegar, and hot chillies.",
        price: 169,
        image: placeholderImg,
        isVeg: false,
        isAvailable: true
      }
    ]
  },
  {
    id: "main-course",
    name: "Main Course",
    items: [
      {
        id: "paneer-butter-masala",
        name: "Paneer Butter Masala",
        description: "Soft cottage cheese chunks simmered in a creamy, velvety onion-tomato gravy rich in butter and cashew cream.",
        price: 329,
        image: placeholderImg,
        isVeg: true,
        badge: "Must Try",
        isAvailable: true
      },
      {
        id: "butter-chicken",
        name: "Murgh Makhani (Butter Chicken)",
        description: "Smoked tandoori chicken shreds slow-cooked in a rich, buttery tomato sauce flavored with dried fenugreek leaves.",
        price: 379,
        image: placeholderImg,
        isVeg: false,
        badge: "Legendary",
        isAvailable: true
      },
      {
        id: "dal-makhani",
        name: "Dal Makhani",
        description: "Whole black lentils and kidney beans simmered overnight on slow tandoor coals, enriched with fresh butter and cream.",
        price: 279,
        image: placeholderImg,
        isVeg: true,
        isAvailable: true
      }
    ]
  },
  {
    id: "biryani",
    name: "Biryani",
    items: [
      {
        id: "veg-dum-biryani",
        name: "Subz Dum Biryani",
        description: "Aromatic Basmati rice layered with garden-fresh vegetables, saffron, mint, and pure ghee, slow-cooked on dum.",
        price: 299,
        image: placeholderImg,
        isVeg: true,
        isAvailable: true
      },
      {
        id: "chicken-dum-biryani",
        name: "Kolkata Chicken Biryani",
        description: "Fragrant basmati rice layered with succulent chicken, spiced potatoes, and a boiled egg, cooked in traditional aromatic dum style.",
        price: 349,
        image: placeholderImg,
        isVeg: false,
        badge: "Best Seller",
        isAvailable: true
      }
    ]
  },
  {
    id: "breads",
    name: "Breads",
    items: [
      {
        id: "tandoori-roti",
        name: "Tandoori Roti",
        description: "Traditional whole-wheat flatbread cooked on the hot inner clay walls of a tandoor.",
        price: 40,
        image: undefined, // Test no-image layout fallback
        isVeg: true,
        isAvailable: true
      },
      {
        id: "butter-naan",
        name: "Butter Naan",
        description: "Leavened refined flour flatbread baked in tandoor, brushed generously with pure butter.",
        price: 60,
        image: placeholderImg,
        isVeg: true,
        isAvailable: true
      },
      {
        id: "garlic-naan",
        name: "Garlic Naan",
        description: "Baked flatbread infused with fresh minced garlic, coriander leaves, and topped with salted butter.",
        price: 75,
        image: placeholderImg,
        isVeg: true,
        isAvailable: true
      }
    ]
  },
  {
    id: "desserts",
    name: "Desserts",
    items: [
      {
        id: "gulab-jamun",
        name: "Gulab Jamun (2 pcs)",
        description: "Soft milk solids dumplings deep-fried and soaked in a warm, sweet sugar syrup scented with cardamom and saffron.",
        price: 119,
        image: placeholderImg,
        isVeg: true,
        badge: "Sweet Indulgence",
        isAvailable: true
      },
      {
        id: "rasmalai",
        name: "Rasmalai (2 pcs)",
        description: "Delicate cottage cheese discs soaked in sweetened, thickened milk infused with saffron, served chilled with pistachios.",
        price: 139,
        image: undefined, // Test no-image layout fallback
        isVeg: true,
        isAvailable: true
      }
    ]
  },
  {
    id: "beverages",
    name: "Beverages",
    items: [
      {
        id: "masala-chaas",
        name: "Masala Chaas",
        description: "Traditional thin yogurt drink spiced with roasted cumin powder, green chillies, ginger, and black salt.",
        price: 79,
        image: undefined, // Test no-image layout fallback
        isVeg: true,
        isAvailable: true
      },
      {
        id: "mango-lassi",
        name: "Mango Lassi",
        description: "A thick, creamy sweet yogurt beverage blended with premium Alphonso mango pulp and saffron.",
        price: 109,
        image: placeholderImg,
        isVeg: true,
        isAvailable: true
      },
      {
        id: "fresh-lime-soda",
        name: "Fresh Lime Soda",
        description: "Freshly squeezed lime juice served sweet, salted, or mixed, charged with chilled soda.",
        price: 89,
        image: placeholderImg,
        isVeg: true,
        isAvailable: true
      }
    ]
  }
];
