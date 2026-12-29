export interface MenuItemData {
  id: string;
  name: string;
  description?: string;

  // Single-price items
  price?: number;

  // Items having Full / Half prices
  fullPrice?: number;
  halfPrice?: number;

  // Used for special pricing such as "As per size"
  priceLabel?: string;

  image?: string;

  // true = Vegetarian, false = Non-Vegetarian
  isVeg: boolean;

  // Optional menu highlights
  isPopular?: boolean;
  isNew?: boolean;

  badge?: string;

  isAvailable: boolean;
}

export interface MenuCategory {
  id: string;
  name: string;
  items: MenuItemData[];
  /** Number of items in the printed menu’s left column, when it differs from an even split. */
  columnBreakAfter?: number;
}

export const MENU_DATA: MenuCategory[] = [
  // ============================================================
  // PAGE 1 — SALADS
  // ============================================================
  {
    id: "salads",
    name: "Salads",
    items: [
      {
        id: "tomato-salad",
        name: "Tomato Salad",
        description: "Fresh tomato slices served as a light, crisp salad.",
        price: 40,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "carrot-salad",
        name: "Carrot Salad",
        description: "Fresh carrot prepared as a simple, crunchy salad.",
        price: 50,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "cucumbar-salad",
        name: "Cucumber Salad",
        description: "Fresh cucumber served as a cool, crisp salad.",
        price: 50,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "onion-salad",
        name: "Onion Salad",
        description:
          "Fresh onion slices served as a simple, crunchy accompaniment.",
        price: 40,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "green-salad",
        name: "Green Salad",
        description:
          "A refreshing mix of fresh vegetables served as a light salad.",
        price: 50,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 1 — VEG SOUPS
  // ============================================================
  {
    id: "veg-soups",
    name: "Veg Soups",
    items: [
      {
        id: "veg-sweet-corn-soup",
        name: "Veg Sweet Corn Soup",
        description:
          "A comforting vegetable soup with sweet corn and a light savoury broth.",
        fullPrice: 130,
        halfPrice: 180,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "tomato-soup",
        name: "Tomato Soup",
        description:
          "A warm, smooth tomato soup with a mildly tangy, savoury flavour.",
        fullPrice: 130,
        halfPrice: 180,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-lemon-coriender-soup",
        name: "Veg Lemon Coriander Soup",
        description:
          "A light vegetable soup with lemon and coriander for a fresh, zesty finish.",
        fullPrice: 130,
        halfPrice: 190,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "mushroom-soup",
        name: "Mushroom Soup",
        description: "A warm, savoury soup featuring tender mushrooms.",
        fullPrice: 130,
        halfPrice: 180,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-dragon-soup",
        name: "Veg Dragon Soup",
        description:
          "A spicy Indo-Chinese style vegetable soup with bold, aromatic flavours.",
        fullPrice: 130,
        halfPrice: 180,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-noodle-soup",
        name: "Veg Noodle Soup",
        description:
          "A comforting vegetable soup with noodles and savoury seasoning.",
        fullPrice: 130,
        halfPrice: 180,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-manchow-soup",
        name: "Veg Manchow Soup",
        description:
          "A spicy Indo-Chinese vegetable soup with noodles and aromatic seasoning.",
        fullPrice: 130,
        halfPrice: 180,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-clear-soup",
        name: "Veg Clear Soup",
        description:
          "A light, clear vegetable broth with a clean savoury flavour.",
        fullPrice: 130,
        halfPrice: 180,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-hot-sour-soup",
        name: "Veg Hot & Sour Soup",
        description:
          "A bold soup balancing spicy and tangy flavours with vegetables.",
        fullPrice: 130,
        halfPrice: 180,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "spicy-lemon-soup",
        name: "Spicy Lemon Soup",
        description:
          "A zesty soup combining lemon brightness with a spicy finish.",
        fullPrice: 130,
        halfPrice: 190,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 1 — NON VEG SOUPS
  // ============================================================
  {
    id: "non-veg-soups",
    name: "Non Veg Soups",
    items: [
      {
        id: "sweet-corn-chicken-soup",
        name: "Sweet Corn Chicken Soup",
        description:
          "A comforting chicken soup with sweet corn and a savoury broth.",
        fullPrice: 150,
        halfPrice: 220,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chkn-noodle-soup",
        name: "CHKN Noodle Soup",
        description: "A warm chicken soup with noodles and savoury seasoning.",
        fullPrice: 150,
        halfPrice: 220,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chkn-dragon-soup",
        name: "CHKN Dragon Soup",
        description:
          "A spicy Indo-Chinese style chicken soup with bold flavours.",
        fullPrice: 150,
        halfPrice: 220,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-manchow-soup",
        name: "Chicken Manchow Soup",
        description:
          "A hot and spicy chicken soup with vegetables and noodles.",
        fullPrice: 150,
        halfPrice: 220,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "sea-food-soup",
        name: "Sea Food Soup",
        description:
          "A savoury soup featuring seafood in a warm, aromatic broth.",
        fullPrice: 160,
        halfPrice: 220,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "prawns-soup",
        name: "Prawns Soup",
        description: "A warm, savoury soup featuring tender prawns.",
        fullPrice: 160,
        halfPrice: 220,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-hot-sour-soup",
        name: "Chicken Hot & Sour Soup",
        description:
          "A chicken soup with a lively balance of spicy and tangy flavours.",
        fullPrice: 150,
        halfPrice: 220,
        image: "/images/signature-dishes/Chicken%20Hot%20%26%20Sour%20Soup.png",
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chi-lemon-coriender-soup",
        name: "Chicken Lemon Coriander Soup",
        description:
          "A light chicken soup with lemon and coriander for a fresh finish.",
        fullPrice: 150,
        halfPrice: 220,
        image: "/images/signature-dishes/Chicken%20Lemon%20Coriander%20Soup.png",
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mutton-soup",
        name: "Mutton Soup",
        description:
          "A hearty, savoury soup featuring mutton in a warming broth.",
        fullPrice: 150,
        halfPrice: 220,
        isVeg: false,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 2 — VEG STARTERS
  // ============================================================
  {
    id: "veg-starters",
    name: "Veg Starters — Chinees",
    columnBreakAfter: 9,
    items: [
      {
        id: "gobhi-65",
        name: "Gobhi 65",
        description:
          "Crispy cauliflower pieces tossed with aromatic spices and herbs.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "panner-65",
        name: "Paneer 65",
        description:
          "Crispy paneer pieces tossed with aromatic spices and herbs.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "pepper-mushroom",
        name: "Pepper Mushroom",
        description:
          "A savoury pepper mushroom starter prepared with aromatic seasoning.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "crispy-baby-corn",
        name: "Crispy Baby Corn",
        description: "Crispy baby corn seasoned for a savoury, crunchy bite.",
        price: 320,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "crispy-corn",
        name: "Crispy Corn",
        description:
          "Crispy corn kernels seasoned with savoury spices for a crunchy snack.",
        price: 300,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "minted-veg",
        name: "Minted Veg",
        description:
          "A flavourful vegetable starter with a refreshing mint-forward seasoning.",
        price: 360,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "baby-corn-manchurian",
        name: "Baby Corn Manchurian",
        description:
          "Crispy baby corn tossed in a savoury Indo-Chinese Manchurian sauce.",
        price: 300,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "gobhi-manchurian",
        name: "Gobhi Manchurian",
        description:
          "Crispy cauliflower tossed in a savoury Indo-Chinese Manchurian sauce.",
        price: 270,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-manchurian",
        name: "Veg Manchurian",
        description:
          "Vegetable bites tossed in a savoury Indo-Chinese Manchurian sauce.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "tai-potato",
        name: "Tai Potato",
        description:
          "Crispy potato preparation with a savoury, mildly spicy Asian-style seasoning.",
        price: 270,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "chilly-paneer",
        name: "Chilly Paneer",
        description:
          "Paneer tossed with chilli, peppers and savoury Indo-Chinese seasoning.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "paneer-man-dry",
        name: "Paneer Man Dry",
        description:
          "Dry paneer preparation with a savoury, aromatic Indo-Chinese-style seasoning.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "dragon-veg",
        name: "Dragon Veg",
        description:
          "Crispy vegetables tossed in a bold, spicy Indo-Chinese style sauce.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-springrool",
        name: "Veg SpringRoll",
        description: "Crispy rolls filled with seasoned vegetables.",
        price: 300,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "chilli-mushroom",
        name: "Chilli Mushroom",
        description:
          "Tender mushrooms tossed with chilli and savoury seasoning.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "chilli-baby-corn",
        name: "Chilli Baby Corn",
        description:
          "Crispy baby corn tossed with chilli, peppers and savoury seasoning.",
        price: 300,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "chilli-gobhi",
        name: "Chilli Gobhi",
        description:
          "Crispy cauliflower tossed with chilli, peppers and savoury seasoning.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "mushroom-manchurian",
        name: "Mushroom Manchurian",
        description:
          "Mushrooms tossed in a savoury Indo-Chinese Manchurian sauce.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "garlic-butter-panner",
        name: "Garlic Butter Paneer",
        description:
          "Paneer tossed with garlic and buttery seasoning for a rich savoury flavour.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "panner-spring-roll",
        name: "Paneer Spring Roll",
        description: "Crispy rolls filled with seasoned paneer and vegetables.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "crunchy-panner-roll",
        name: "Crunchy Paneer Roll",
        description:
          "Crispy rolls featuring seasoned paneer with a crunchy exterior.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 2 — VEG STARTERS / TANDOORI
  // ============================================================
  {
    id: "veg-starters-tandoori",
    name: "Veg Starters — Tandoori",
    items: [
      {
        id: "panner-tikka",
        name: "Panner Tikka",
        description:
          "Marinated paneer grilled until lightly charred and aromatic.",
        price: 420,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "grilled-pineapple",
        name: "Grilled PineApple",
        description:
          "Pineapple grilled for a lightly caramelised, warm and juicy bite.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "grilled-fruit",
        name: "Grilled Fruit",
        description:
          "Assorted fruit grilled for a warm, lightly caramelised flavour.",
        price: 350,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 3 — NON VEG STARTERS
  // ============================================================
  {
    id: "non-veg-starters",
    name: "Non Veg Starters — Chinees",
    columnBreakAfter: 26,
    items: [
      {
        id: "chicken-manchurian-dry",
        name: "Chicken Manchurian Dry",
        description:
          "Crispy chicken pieces tossed in a savoury Indo-Chinese Manchurian seasoning.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "prawn-manchurian-dry",
        name: "Prawn Manchurian Dry",
        description:
          "Crispy prawns tossed in a savoury Indo-Chinese Manchurian seasoning.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chillu-chicken",
        name: "Chilli Chicken",
        description:
          "Chicken prepared with a chilli-forward savoury seasoning.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chillu-mutton",
        name: "Chilli Mutton",
        description: "Mutton prepared with a chilli-forward savoury seasoning.",
        price: 530,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chillu-prawns",
        name: "Chilli Prawns",
        description: "Prawns prepared with a chilli-forward savoury seasoning.",
        price: 430,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-magistick",
        name: "Chicken MagiStick",
        description:
          "Crispy chicken strips seasoned with bold spices for a savoury bite.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-555",
        name: "Chicken 555",
        description:
          "Crispy chicken pieces tossed with aromatic spices and a bold savoury seasoning.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "pepper-chicken",
        name: "Pepper Chicken",
        description:
          "Chicken seasoned with cracked pepper and aromatic spices.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "garlic-chicken",
        name: "Garlic Chicken",
        description: "Chicken tossed with garlic and savoury spices.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "ginger-chicken",
        name: "Ginger Chicken",
        description:
          "Chicken seasoned with ginger and aromatic savoury spices.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "szechwan-chicken",
        name: "Szechwan Chicken",
        description:
          "Chicken tossed in a bold, spicy Szechwan-style seasoning.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "prawn-salt-pepper",
        name: "Prawn Salt & Pepper",
        description:
          "Crispy prawns seasoned with salt, pepper and aromatic spices.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "lemon-chicken",
        name: "Lemon Chicken",
        description:
          "Chicken with a bright lemony flavour balanced by savoury seasoning.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "yoga-chicken",
        name: "Yoga Chicken",
        description:
          "A signature chicken preparation with a savoury, aromatic flavour.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-lollypop",
        name: "Chicken Lollypop",
        description:
          "Crispy chicken lollipop pieces prepared as a spicy, savoury starter.",
        price: 390,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "fried-wings",
        name: "Fried Wings",
        description:
          "Crispy fried chicken wings seasoned with aromatic spices.",
        price: 390,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "kango-chicken-full",
        name: "Kango Chicken Full",
        description:
          "A savoury kango chicken full starter prepared with aromatic seasoning.",
        price: 520,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "kango-chicken-half",
        name: "Kango Chicken Half",
        description:
          "A savoury kango chicken half starter prepared with aromatic seasoning.",
        price: 330,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "bhimavaram-chicken-full",
        name: "Bhimavaram Chicken Full",
        description:
          "A savoury bhimavaram chicken full starter prepared with aromatic seasoning.",
        price: 530,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "bhimavaram-chicken-half",
        name: "Bhimavaram Chicken Half",
        description:
          "A savoury bhimavaram chicken half starter prepared with aromatic seasoning.",
        price: 350,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "suprem-chicken",
        name: "Suprem Chicken",
        description:
          "A signature chicken preparation with a rich, savoury flavour.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chilli-fish",
        name: "Chilli Fish",
        description:
          "Crispy fish tossed with chilli, peppers and savoury seasoning.",
        price: 410,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "apollo-fish",
        name: "Apollo Fish",
        description: "Crispy fish tossed in a zesty, spicy masala.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-nakmakhai",
        name: "Chicken Nakmakhai",
        description:
          "A signature chicken preparation with bold, savoury seasoning.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-winglets",
        name: "Chicken Winglets",
        description: "Crispy chicken winglets seasoned with aromatic spices.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "unique-chicken",
        name: "Unique Chicken",
        description:
          "A signature chicken preparation with bold, savoury flavours.",
        price: 420,
        isVeg: false,
        image: "/images/signature-dishes/unique-chicken.png",
        isAvailable: true,
      },
      {
        id: "egg-chilli",
        name: "Egg Chilli",
        description:
          "Egg pieces tossed with chilli, peppers and savoury Indo-Chinese seasoning.",
        price: 290,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "tai-chicken",
        name: "Tai Chicken",
        description: "Chicken prepared with a savoury Asian-style seasoning.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "dragon-chicken",
        name: "Dragon Chicken",
        description:
          "Crispy chicken tossed in a bold, spicy garlic-chilli style sauce.",
        price: 420,
        isVeg: false,
        image: "/images/signature-dishes/dragon-chicken%20%282%29.png?v=4",
        isAvailable: true,
      },
      {
        id: "spicy-fried-prawn",
        name: "Spicy Fried Prawn",
        description:
          "Crispy fried prawns tossed with spicy aromatic seasoning.",
        price: 460,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "lovely-chicken",
        name: "Lovely Chicken",
        description:
          "A signature chicken preparation with a savoury, aromatic flavour.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "malaysian-chicken",
        name: "Malaysian Chicken",
        description:
          "Chicken prepared with a savoury Malaysian-style seasoning.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-spring-roll",
        name: "Chicken Spring Roll",
        description:
          "Crispy rolls filled with seasoned chicken and vegetables.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "cashew-chicken",
        name: "Cashew Chicken",
        description:
          "Tender chicken combined with cashews in a savoury, aromatic preparation.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "prawn-65",
        name: "Prawn 65",
        description: "Crispy prawns tossed with aromatic spices and herbs.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "prawn-pepper-dry",
        name: "Prawn Pepper Dry",
        description: "Crispy prawns seasoned with pepper and aromatic spices.",
        price: 450,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "loose-prawn",
        name: "Loose Prawn",
        description: "Crispy prawns prepared with a bold, savoury seasoning.",
        price: 490,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-65",
        name: "Chicken 65",
        description:
          "Crispy fried chicken pieces tossed with aromatic spices and herbs.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-dragon-roll",
        name: "Chicken Dragon Roll",
        description:
          "Crispy rolls filled with seasoned chicken in a bold, spicy style.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 3 — NON VEG STARTERS / TANDOORI
  // ============================================================
  {
    id: "non-veg-starters-tandoori",
    name: "Non Veg Starters — Tandoori",
    items: [
      {
        id: "tandoori-chicken",
        name: "Tandoori Chicken",
        description:
          "Juicy marinated chicken roasted in a tandoor for smoky, spiced flavours.",
        fullPrice: 650,
        halfPrice: 350,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "murgh-nizami-kabab",
        name: "Murgh Nizami Kabab",
        description:
          "Tender chicken kebab prepared with aromatic spices in a rich, savoury style.",
        fullPrice: 530,
        halfPrice: 270,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "tangdi-kabab",
        name: "Tangdi Kabab",
        description:
          "Juicy chicken drumsticks marinated with aromatic spices and cooked until tender.",
        fullPrice: 400,
        halfPrice: 220,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-tikka",
        name: "Chicken Tikka",
        description:
          "Marinated chicken pieces grilled until lightly charred and aromatic.",
        price: 400,
        isVeg: false,
        image: "images/signature-dishes/chicken-tikka.png",
        isAvailable: true,
      },
      {
        id: "chicken-malai-tikka",
        name: "Chicken Malai Tikka",
        description:
          "Tender chicken marinated in a creamy, aromatic seasoning and grilled.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "tandoori-pomfret",
        name: "Tandoori Pomfret",
        description:
          "Pomfret marinated with aromatic spices and cooked in the tandoor.",
        priceLabel: "As per size",
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "fish-tikka",
        name: "Fish Tikka",
        description:
          "Marinated fish pieces grilled until lightly charred and aromatic.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "tandoori-vanjaram",
        name: "Tandoori Vanjaram",
        description:
          "Vanjaram fish marinated with aromatic spices and cooked in the tandoor.",
        priceLabel: "As per size",
        isVeg: false,
        image: "/images/signature-dishes/tandoori-vanjaram.png",
        isAvailable: true,
      },
      {
        id: "tandoori-prawn",
        name: "Tandoori Prawn",
        description:
          "Prawns marinated with aromatic spices and cooked in the tandoor.",
        priceLabel: "As per size",
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "badami-chicken-kabab",
        name: "Badami Chicken Kabab",
        description:
          "Tender chicken kebab with aromatic seasoning and a nutty badami-style finish.",
        price: 450,
        isVeg: false,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 4 — BREADS
  // ============================================================
  {
    id: "breads",
    name: "Breads",
    columnBreakAfter: 12,
    items: [
      {
        id: "panner-naan",
        name: "Panner Naan",
        description: "Soft naan stuffed with seasoned paneer.",
        price: 150,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "keema-naan",
        name: "Keema Naan",
        description: "Soft naan filled with seasoned keema.",
        price: 150,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "aloo-paratha",
        name: "Aloo Paratha",
        description: "Layered flatbread stuffed with seasoned potato filling.",
        price: 120,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "butter-paratha",
        name: "Butter Paratha",
        description:
          "Layered paratha finished with butter for a rich, flaky bite.",
        price: 70,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "garlic-naan",
        name: "Garlic Naan",
        description:
          "Soft naan topped with aromatic garlic and baked until lightly crisp.",
        price: 70,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "butter-naan",
        name: "Butter Naan",
        description:
          "Soft naan finished with butter for a rich, tender texture.",
        price: 60,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "plain-naan",
        name: "Plain Naan",
        description: "Soft, freshly baked naan with a lightly charred finish.",
        price: 40,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "lacha-paratha",
        name: "Lacha Paratha",
        description: "Flaky, layered paratha with a crisp and tender texture.",
        price: 70,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "kulcha",
        name: "Kulcha",
        description:
          "Soft leavened Indian flatbread with a lightly crisp surface.",
        price: 60,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "panjabi-naan",
        name: "Panjabi Naan",
        description:
          "Soft Punjabi-style naan baked for a warm, lightly charred finish.",
        price: 50,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "butter-roti",
        name: "Butter Roti",
        description: "Soft roti finished with butter for extra richness.",
        price: 50,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "roti",
        name: "Roti",
        description:
          "Soft Indian flatbread cooked until lightly crisp around the edges.",
        price: 40,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "butter-pulka",
        name: "Butter Pulka",
        description: "Soft pulka finished with butter for a rich, tender bite.",
        price: 30,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "pulka",
        name: "Pulka",
        description: "Light, soft Indian flatbread cooked fresh.",
        price: 20,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "mogalai-naan",
        name: "Mogalai Naan",
        description:
          "Rich, soft naan prepared in a Mughlai-style presentation.",
        price: 80,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "stuffed-kulcha",
        name: "Stuffed Kulcha",
        description: "Soft kulcha filled with a savoury seasoned stuffing.",
        price: 100,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "masala-kulcha",
        name: "Masala Kulcha",
        description: "Soft kulcha filled with a savoury masala stuffing.",
        price: 80,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 5 — MAIN COURSE VEG
  // ============================================================
  {
    id: "main-course-veg",
    name: "Main Course Veg",
    columnBreakAfter: 15,
    items: [
      {
        id: "methi-chaman",
        name: "Methi Chaman",
        description:
          "A rich vegetarian curry featuring methi and a creamy, aromatic gravy.",
        price: 370,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "kadai-veg",
        name: "Kadai Veg",
        description: "Mixed vegetables cooked in a spiced kadai-style gravy.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "mushroom-masala",
        name: "Mushroom Masala",
        description: "Tender mushrooms cooked in a rich, spiced masala gravy.",
        price: 320,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "malai-kufta",
        name: "Malai Kufta",
        description: "Soft vegetable dumplings served in a rich, creamy gravy.",
        price: 320,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "capsicum-cashew-curry",
        name: "Capsicum Cashew Curry",
        description: "Capsicum and cashews cooked in a rich, savoury curry.",
        price: 350,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "tomato-cashew-curry",
        name: "Tomato Cashew Curry",
        description:
          "Tomato and cashews combined in a rich, mildly spiced curry.",
        price: 350,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "mix-veg-curry",
        name: "Mix Veg Curry",
        description:
          "Mixed vegetables cooked together in a flavourful, spiced gravy.",
        price: 260,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "aloo-capsicum",
        name: "Aloo Capsicum",
        description: "Potato and capsicum cooked with aromatic spices.",
        price: 240,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "aloo-mutter",
        name: "Aloo Mutter",
        description: "Potato and peas cooked in a comforting, spiced gravy.",
        price: 240,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "green-piece-masala",
        name: "Green Piece Masala",
        description: "Green peas cooked in a savoury masala gravy.",
        price: 240,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "palak-panner",
        name: "Palak Panner",
        description: "Paneer cooked in a smooth spinach-based gravy.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "paneer-sahi-kurma",
        name: "Paneer Sahi Kurma",
        description:
          "Paneer cooked in a rich, creamy and mildly spiced kurma gravy.",
        price: 370,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "paneer-ki-koffty",
        name: "Paneer Ki Koffty",
        description:
          "Soft paneer-based kofta dumplings served in a rich gravy.",
        price: 410,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "paneer-btr-masala",
        name: "Paneer BTR Masala",
        description: "Paneer cooked in a rich buttery masala gravy.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "paneer-tikka-masala",
        name: "Paneer Tikka Masala",
        description:
          "Grilled paneer pieces simmered in a rich, spiced masala gravy.",
        price: 420,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "paneer-cashew-cry",
        name: "Paneer Cashew Cry",
        description: "Paneer cooked with cashews in a rich, savoury curry.",
        price: 390,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "sup-sp-veg-curry",
        name: "Sup SP Veg Curry",
        description:
          "A signature mixed-vegetable curry with a rich, savoury flavour.",
        price: 310,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-kundan-kasa-curry",
        name: "Veg Kundan Kasa Curry",
        description:
          "A rich, aromatic vegetable curry prepared in a spiced gravy.",
        price: 270,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "cashew-curry",
        name: "Cashew Curry",
        description: "Cashews cooked in a rich, savoury curry gravy.",
        price: 350,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "paneer-shabnam-curry",
        name: "Paneer Shabnam Curry",
        description:
          "Paneer cooked in a rich, aromatic curry with a creamy finish.",
        price: 330,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "capsicum-paneer-curry",
        name: "Capsicum Paneer Curry",
        description:
          "Paneer and capsicum cooked together in a flavourful curry.",
        price: 320,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "plain-palak",
        name: "Plain Palak",
        description:
          "A simple spinach preparation with a smooth, savoury flavour.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "paneer-kadai-masala",
        name: "Paneer Kadai Masala",
        description:
          "Paneer cooked with aromatic spices in a kadai-style masala gravy.",
        price: 370,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-kolapuri",
        name: "Veg Kolapuri",
        description:
          "Mixed vegetables cooked in a bold, spicy Kolhapuri-style gravy.",
        price: 290,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "babycorn-curry",
        name: "Babycorn Curry",
        description: "Tender baby corn cooked in a flavourful curry gravy.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "mushroom-curry",
        name: "Mushroom Curry",
        description: "Tender mushrooms cooked in a rich, aromatic curry gravy.",
        price: 350,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "aloo-gobi",
        name: "Aloo Gobi",
        description:
          "Potato and cauliflower cooked with aromatic Indian spices.",
        price: 270,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "dal-tadaka",
        name: "Dal Tadaka",
        description:
          "Lentils tempered with aromatic spices for a warm, comforting flavour.",
        price: 240,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 6 — MAIN COURSE NON VEG
  // ============================================================
  {
    id: "main-course-non-veg",
    name: "Main Course Non Veg",
    columnBreakAfter: 16,
    items: [
      {
        id: "cashew-chicken-curry",
        name: "Cashew Chicken Curry",
        description:
          "Tender chicken cooked in a rich, nutty cashew gravy with aromatic spices.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "hyd-chi-curry-bone",
        name: "Hyd Chi Curry Bone",
        description:
          "Chicken with bone cooked in a rich, spiced Hyderabadi-style curry.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mutton-mogalai-curry",
        name: "Mutton Mogalai Curry",
        description:
          "Tender mutton cooked in a rich, aromatic Mughlai-style gravy.",
        price: 480,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-mogalai-curry",
        name: "Chicken Mogalai Curry",
        description:
          "Tender chicken cooked in a rich, aromatic Mughlai-style gravy.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chi-rogan-josh",
        name: "Chi Rogan Josh",
        description:
          "Chicken cooked in a rich, aromatic Rogan Josh-style gravy.",
        price: 410,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "hyd-chi-curry-bl",
        name: "Hyd Chi Curry B/L",
        description:
          "Hyd Chi Curry B/L prepared as a rich, savoury main-course dish.",
        price: 410,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-afgani",
        name: "Chicken Afgani",
        description:
          "Tender chicken prepared in a rich, creamy Afghani-style seasoning.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-kolapuri",
        name: "Chicken Kolapuri",
        description: "Chicken cooked in a bold, spicy Kolhapuri-style gravy.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "murgi-masala",
        name: "Murgi Masala",
        description:
          "Chicken with bone cooked in a spicy, aromatic masala gravy.",
        price: 410,
        isVeg: false,
        image: "/images/signature-dishes/murgi-masala-curry.jpg",
        isAvailable: true,
      },
      {
        id: "egg-burji",
        name: "Egg Burji",
        description:
          "Scrambled egg cooked with aromatic spices for a savoury, comforting dish.",
        price: 260,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "egg-masala",
        name: "Egg Masala",
        description: "Eggs cooked in a rich, spiced masala gravy.",
        price: 270,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "egg-curry",
        name: "Egg Curry",
        description: "Eggs simmered in a savoury, aromatic curry gravy.",
        price: 260,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mutton-rogan-josh",
        name: "Mutton Rogan Josh",
        description:
          "Tender mutton cooked in a rich, aromatic Rogan Josh-style gravy.",
        price: 510,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mutton-keema-masala",
        name: "Mutton Keema Masala",
        description:
          "Minced mutton cooked with aromatic spices in a rich masala.",
        price: 500,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mutton-curry-bl",
        name: "Mutton Curry B/L",
        description:
          "Mutton Curry B/L prepared as a rich, savoury main-course dish.",
        price: 500,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "prawn-curry",
        name: "Prawn Curry",
        description: "Prawns cooked in a flavourful, aromatic curry gravy.",
        price: 410,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "prawn-pepper-masala",
        name: "Prawn Pepper Masala",
        description:
          "Prawns cooked with pepper and aromatic spices in a rich masala.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "kadai-prawn",
        name: "Kadai Prawn",
        description: "Prawns cooked in a spiced kadai-style masala.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "fish-curry",
        name: "Fish Curry",
        description: "Fish simmered in a flavourful, aromatic curry gravy.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "pepper-chicken-masala",
        name: "Pepper Chicken Masala",
        description:
          "Chicken cooked with pepper and aromatic spices in a rich masala gravy.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-tikka-masala",
        name: "Chicken Tikka Masala",
        description:
          "Grilled chicken pieces simmered in a rich, spiced tomato-based masala.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "butter-chicken",
        name: "Butter Chicken",
        description:
          "Tender chicken cooked in a rich, creamy tomato-butter gravy.",
        price: 410,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "kadai-chicken",
        name: "Kadai Chicken",
        description:
          "Chicken cooked in a spicy tomato-onion kadai-style gravy with aromatic spices.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chi-curry-bl",
        name: "Chi Curry B/L",
        description:
          "Chi Curry B/L prepared as a rich, savoury main-course dish.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chi-curry-bn",
        name: "Chi Curry BN",
        description: "Chicken with bone cooked in a rich, savoury curry gravy.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "jumbo-prawns-curry",
        name: "Jumbo Prawns Curry",
        description: "Jumbo prawns cooked in a rich, aromatic curry gravy.",
        price: 480,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mutton-curry-bones",
        name: "Mutton Curry Bones",
        description:
          "Mutton with bones cooked in a hearty, spiced curry gravy.",
        price: 480,
        isVeg: false,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 7 — RICE VARIETIES NON VEG
  // ============================================================
  {
    id: "rice-varieties-non-veg",
    name: "Rice Varieties Non Veg",
    columnBreakAfter: 19,
    items: [
      {
        id: "dilkush-biryani",
        image: "/images/signature-dishes/dilkush-biryani.jpg",
        name: "Dilkush Biryani",
        description:
          "Fragrant biryani rice prepared with spiced meat and aromatic seasonings.",
        price: 580,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "premium-dilkush-biryani",
        name: "Premium Dilkush Biryani",
        description:
          "A premium-style biryani featuring fragrant rice, spiced meat and aromatic seasonings.",
        price: 650,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "gunturu-biryani",
        name: "Gunturu Biryani",
        description: "A bold, spicy biryani inspired by Guntur-style flavours.",
        price: 600,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "premium-gunturu-biryani",
        name: "Premium Gunturu Biryani",
        description:
          "A premium Guntur-style biryani with fragrant rice and bold spices.",
        price: 650,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "kabab-biryani-3-pcs",
        name: "Kabab Biryani 3 Pcs",
        description:
          "Fragrant biryani rice served with three pieces of seasoned kabab.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mutton-keema-biryani",
        name: "Mutton Keema Biryani",
        description:
          "Fragrant biryani rice combined with seasoned minced mutton.",
        price: 550,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mutton-biryani-boneless",
        name: "Mutton Biryani Boneless",
        description:
          "Fragrant biryani rice layered with tender boneless mutton and aromatic spices.",
        price: 520,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mini-mutton-biryani-boneless",
        name: "Mini Mutton Biryani Boneless",
        description:
          "A smaller portion of fragrant biryani rice with tender boneless mutton.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mix-biryani",
        name: "Mix Biryani",
        description:
          "A mixed biryani combining fragrant rice with a variety of savoury meat flavours.",
        price: 480,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "egg-biryani",
        name: "Egg Biryani",
        description:
          "Fragrant biryani rice layered with seasoned egg and aromatic spices.",
        price: 320,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "special-prawn-biryani",
        name: "Special Prawn Biryani",
        description:
          "Fragrant biryani rice layered with seasoned prawns and aromatic spices.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "fish-biryani",
        name: "Fish Biryani",
        description:
          "Fragrant biryani rice layered with seasoned fish and aromatic spices.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-dum-biryani",
        name: "Chicken Dum Biryani",
        description:
          "Fragrant rice layered with spiced chicken and slow-cooked in dum style.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "hyderabad-chicken-fp-biryani",
        name: "Hyderabad Chicken F/P Biryani",
        description:
          "Fragrant Hyderabadi-style biryani served with a chicken fry piece.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "jumbo-prawns-biryani",
        name: "Jumbo Prawns Biryani",
        description:
          "Fragrant biryani rice layered with seasoned jumbo prawns and aromatic spices.",
        price: 520,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "konaseema-chicken-biryani",
        name: "Konaseema Chicken Biryani",
        description:
          "Aromatic chicken biryani inspired by the bold flavours of Konaseema cuisine.",
        price: 450,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "kabab-biryani-2-pcs",
        name: "Kabab Biryani 2 Pcs",
        description:
          "Fragrant biryani rice served with two pieces of seasoned kabab.",
        price: 350,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "special-egg-biryani",
        name: "Special Egg Biryani",
        description:
          "Fragrant biryani rice prepared with seasoned egg and aromatic spices.",
        price: 350,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-jumbo-biryani",
        name: "Chicken Jumbo Biryani",
        description:
          "A generous biryani featuring fragrant rice, tender chicken and aromatic spices.",
        price: 650,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "prawn-biryani",
        name: "Prawn Biryani",
        description:
          "Fragrant biryani rice layered with seasoned prawns and aromatic spices.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mini-prawn-biryani",
        name: "Mini Prawn Biryani",
        description:
          "A smaller portion of fragrant biryani rice with seasoned prawns.",
        price: 300,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mutton-mogalai-biryani",
        name: "Mutton Mogalai Biryani",
        description:
          "Fragrant biryani rice prepared with mutton and rich Mughlai-style spices.",
        price: 520,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-joint-biryani",
        name: "Chicken Joint Biryani",
        description:
          "Fragrant biryani rice served with a seasoned chicken joint.",
        price: 350,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-mogalai-biryani",
        name: "Chicken Mogalai Biryani",
        description:
          "Fragrant biryani rice prepared with chicken and rich Mughlai-style spices.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mini-chicken-dum-fry-biryani",
        name: "Mini Chicken Dum/Fry Biryani",
        description:
          "A smaller biryani portion featuring chicken prepared in dum/fry style.",
        price: 230,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-fry-piece-biryani",
        name: "Chicken Fry Piece Biryani",
        description:
          "Fragrant biryani rice served with a crispy, seasoned chicken fry piece.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mutton-dilkush",
        name: "Mutton Dilkush",
        description:
          "A rich signature mutton preparation served in Dilkush-style.",
        price: 1050,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "bvrm-mutton-fp-biryani-bones",
        name: "BVRM Mutton F/P Biryani Bones",
        description:
          "Bhimavaram-style mutton biryani featuring bone-in meat and fragrant rice.",
        price: 490,
        isVeg: false,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 7 — CHITTI MUTYALU RICE VARIETIES
  // ============================================================
  {
    id: "chitti-mutyalu-rice",
    name: "Chitti Mutyalu Rice Varieties",
    items: [
      {
        id: "chitti-mutyalu-chicken-bir",
        image: "/images/signature-dishes/chitti-mutyalu-chicken-biryani.jpg",
        name: "Chitti Mutyalu Chicken Biryani",
        description:
          "Fragrant Chitti Mutyalu rice prepared with seasoned chicken.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mini-chitti-mutyalu-chicken-bir",
        name: "Mini Chitti Mutyalu Chicken Bir",
        description:
          "A smaller Chitti Mutyalu rice preparation with seasoned chicken.",
        price: 230,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "raju-gari-kodi-pulav",
        name: "Raju Gari Kodi Pulav",
        description:
          "A flavourful chicken pulav prepared with aromatic rice and traditional spices.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "rayalaseema-kodi-pulav",
        name: "Rayalaseema Kodi Pulav",
        description:
          "A bold Rayalaseema-style chicken pulav with aromatic spices.",
        price: 600,
        isVeg: false,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 8 — RICE VARIETIES VEG
  // ============================================================
  {
    id: "rice-varieties-veg",
    name: "Rice Varieties Veg",
    items: [
      {
        id: "cashew-biryani",
        name: "Cashew Biryani",
        description:
          "Fragrant biryani rice prepared with cashews and aromatic spices.",
        price: 420,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "sup-spl-vg-biryani",
        name: "Sup Spl VG Biryani",
        description:
          "A signature vegetarian biryani with fragrant rice, vegetables and aromatic spices.",
        price: 360,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "mushroom-biryani",
        name: "Mushroom Biryani",
        description:
          "Fragrant biryani rice layered with mushrooms and aromatic spices.",
        price: 320,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "sp-curd-rice",
        name: "SP Curd Rice",
        description:
          "A special curd rice preparation with a cool, creamy and mildly tangy flavour.",
        price: 140,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "curd-rice",
        name: "Curd Rice",
        description:
          "Soft rice mixed with creamy curd for a cool, mildly tangy finish.",
        price: 90,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "ghee-rice",
        name: "Ghee Rice",
        description:
          "Fragrant rice cooked with ghee for a rich, aromatic flavour.",
        price: 250,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "jeera-rice",
        name: "Jeera Rice",
        description:
          "Fragrant rice tempered with cumin for a simple aromatic flavour.",
        price: 260,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-pulao",
        name: "Veg Pulao",
        description:
          "Fragrant rice cooked with mixed vegetables and aromatic spices.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "peec-pulao",
        name: "Peec Pulao",
        description:
          "A flavourful pulao-style rice preparation with aromatic seasoning.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-biryani",
        name: "Veg Biryani",
        description:
          "Fragrant biryani rice layered with seasoned vegetables and aromatic spices.",
        price: 300,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 8 — NOODLES VEG
  // ============================================================
  {
    id: "noodles-veg",
    name: "Noodles — Veg",
    items: [
      {
        id: "chilly-garlic-noodles-veg",
        name: "Chilly Garlic Noodles Veg",
        description:
          "Wok-tossed noodles with chilli, garlic and savoury seasoning.",
        price: 270,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-noodles",
        name: "Veg Noodles",
        description:
          "Wok-tossed noodles with vegetables and savoury seasoning.",
        price: 240,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "sz-veg-noodles",
        name: "SZ Veg Noodles",
        description:
          "Wok-tossed noodles with vegetables and spicy Szechwan-style seasoning.",
        price: 250,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-singpor-noodles",
        name: "Veg Singpor Noodles",
        description:
          "Wok-tossed noodles with vegetables in a Singapore-style savoury seasoning.",
        price: 270,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 8 — NOODLES NON VEG
  // ============================================================
  {
    id: "noodles-non-veg",
    name: "Non Veg Noodles",
    items: [
      {
        id: "american-chopsey-chicken",
        name: "American Chopsey Chiken",
        description:
          "Crispy noodles served with a savoury chicken and vegetable preparation.",
        price: 320,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "egg-noodles",
        name: "Egg Noodles",
        description: "Wok-tossed noodles with egg and savoury seasoning.",
        price: 260,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mix-noodles",
        name: "Mix Noodles",
        description:
          "Wok-tossed noodles combined with a mix of savoury ingredients.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "ckn-singpr-noodles",
        name: "CKN Singpr Noodles",
        description:
          "Wok-tossed chicken noodles with Singapore-style savoury seasoning.",
        price: 330,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "szw-chk-noodles",
        name: "SZW CHK Noodles",
        description:
          "Wok-tossed chicken noodles with spicy Szechwan-style seasoning.",
        price: 320,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "cly-grlk-ckn-noodles",
        name: "CLY GRLK CKN Noodles",
        description:
          "Wok-tossed chicken noodles with chilli, garlic and savoury seasoning.",
        price: 320,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-noodles",
        name: "Chicken Noodles",
        description: "Wok-tossed noodles with chicken and savoury seasoning.",
        price: 320,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "sz-chi-noodles",
        name: "SZ CHI Noodles",
        description:
          "Wok-tossed chicken noodles with spicy Szechwan-style seasoning.",
        price: 320,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "prawn-noodles",
        name: "Prawn Noodles",
        description: "Wok-tossed noodles with prawns and savoury seasoning.",
        price: 320,
        isVeg: false,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 9 — FRIED RICE VEG
  // ============================================================
  {
    id: "fried-rice-veg",
    name: "Veg Fried Rice",
    items: [
      {
        id: "paneer-fried-rice",
        name: "Paneer Fried Rice",
        description: "Wok-fried rice with paneer and aromatic seasoning.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "cashew-fried-rice",
        name: "Cashew Fried Rice",
        description:
          "Wok-fried rice with cashews and savoury aromatic seasoning.",
        price: 380,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "mushroom-f-rice",
        name: "Mushroom F Rice",
        description: "Wok-fried rice with mushrooms and savoury seasoning.",
        price: 320,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "sp-paneer-fried-rice",
        name: "SP Paneer Fried Rice",
        description:
          "A special wok-fried rice preparation with paneer and aromatic seasoning.",
        price: 420,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "corn-fried-rice",
        name: "Corn Fried Rice",
        description: "Wok-fried rice with sweet corn and savoury seasoning.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-sing-frd-rice",
        name: "Veg Sing Frd Rice",
        description:
          "Wok-fried rice with vegetables in a Singapore-style seasoning.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "sz-veg-frd-rice",
        name: "SZ Veg Frd Rice",
        description:
          "Wok-fried rice with vegetables and spicy Szechwan-style seasoning.",
        price: 280,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "veg-frd-rice",
        name: "Veg Frd Rice",
        description: "Wok-fried rice with vegetables and aromatic seasoning.",
        price: 250,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "sp-veg-f-rice",
        name: "SP Veg F Rice",
        description:
          "A special vegetable fried rice with savoury aromatic seasoning.",
        price: 340,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "sup-veg-fried-rice",
        name: "Sup Veg Fried Rice",
        description:
          "A signature vegetable fried rice with a rich, savoury flavour.",
        price: 300,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 9 — FRIED RICE NON VEG
  // ============================================================
  {
    id: "fried-rice-non-veg",
    name: "Non Veg Fried Rice",
    items: [
      {
        id: "dilkush-fried-rice",
        name: "Dilkush Fried Rice",
        description:
          "A signature fried rice preparation with bold, savoury seasoning.",
        price: 560,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "sp-mutton-fried-rice",
        name: "SP Mutton Fried Rice",
        description:
          "Special fried rice prepared with seasoned mutton and aromatic spices.",
        price: 520,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "szw-chi-f-rice",
        name: "SZW Chi F Rice",
        description:
          "Fried rice with chicken and spicy Szechwan-style seasoning.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "dum-frd-rice",
        name: "Dum Frd Rice",
        description: "Fried rice prepared in a rich, aromatic dum-style.",
        price: 360,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "sup-spl-chi-frd-rice",
        name: "Sup Spl Chi Frd Rice",
        description:
          "A signature chicken fried rice with bold, savoury seasoning.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "ckn-fp-frd-rice",
        name: "CKN F/P Frd Rice",
        description:
          "Chicken fried rice served with a seasoned chicken fry piece.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "egg-frd-rice",
        name: "Egg Frd Rice",
        description: "Wok-fried rice with egg and savoury seasoning.",
        price: 300,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "sp-prawn-frd-rice",
        name: "SP Prawn Frd Rice",
        description:
          "Special fried rice prepared with prawns and aromatic seasoning.",
        price: 420,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "sp-chi-frd-rice",
        name: "SP Chi Frd Rice",
        description:
          "Special chicken fried rice with aromatic savoury seasoning.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "spl-eg-frd-rice",
        name: "SPL EG Frd Rice",
        description: "Special egg fried rice with savoury aromatic seasoning.",
        price: 350,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "sezwan-prawn-f-rice",
        name: "Sezwan Prawn F Rice",
        description:
          "Fried rice with prawns and spicy Szechwan-style seasoning.",
        price: 400,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "singapoor-chi-f-rice",
        name: "Singapoor Chi F Rice",
        description:
          "Chicken fried rice with Singapore-style savoury seasoning.",
        price: 380,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "sz-egg-f-rice",
        name: "SZ Egg F Rice",
        description: "Egg fried rice with spicy Szechwan-style seasoning.",
        price: 350,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "prawn-frd-rice",
        name: "Prawn Frd Rice",
        description: "Wok-fried rice with prawns and aromatic seasoning.",
        price: 350,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "chicken-frd-rice",
        name: "Chicken Frd Rice",
        description: "Wok-fried rice with chicken and aromatic seasoning.",
        price: 350,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "mixed-fried-rice",
        name: "Mixed Fried Rice",
        description: "Wok-fried rice combining a mix of savoury ingredients.",
        price: 480,
        isVeg: false,
        isAvailable: true,
      },
      {
        id: "szw-mixed-fried-rice",
        name: "SZW Mixed Fried Rice",
        description: "Mixed fried rice with spicy Szechwan-style seasoning.",
        price: 500,
        isVeg: false,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 10 — MOCKTAILS
  // ============================================================
  {
    id: "mocktails",
    name: "Mocktails",
    items: [
      {
        id: "peech-iced-tea",
        name: "Peech Iced Tea",
        description: "Refreshing iced tea with a fruity, chilled finish.",
        price: 140,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "lemon-iced-tea",
        name: "Lemon Iced Tea",
        description: "Chilled iced tea with bright lemon flavour.",
        price: 140,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "cheese-cake-milkshake",
        name: "Cheese Cake Milkshake",
        description: "Creamy milkshake inspired by cheesecake flavours.",
        price: 150,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "blue-curaco-mocktails",
        name: "Blue Curaco Mocktails",
        description:
          "A chilled blue-coloured mocktail with a bright, fruity citrus-style flavour.",
        price: 150,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "green-apple-mocktails",
        name: "Green Apple Mocktails",
        description:
          "A refreshing green apple mocktail with a crisp fruity flavour.",
        price: 150,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "passion-fruit-mocktails",
        name: "Passion Fruit Mocktails",
        description:
          "A chilled passion fruit mocktail with a bright, tangy-fruity flavour.",
        price: 150,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "milk-shake-with-ice-cream",
        name: "Milk Shake With Ice Cream",
        description:
          "Creamy milkshake topped or served with ice cream for a rich finish.",
        price: 150,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "milk-shake",
        name: "Milk Shake",
        description: "A smooth, creamy milkshake served chilled.",
        price: 130,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 10 — DESSERTS
  // ============================================================
  {
    id: "desserts",
    name: "Desserts",
    items: [
      {
        id: "apricot-delight",
        image: "/images/signature-dishes/apricot-delight.jpg",
        name: "Apricot Delight",
        description:
          "A sweet apricot-based dessert with a soft, fruity finish.",
        price: 180,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "kurranika-mitta-with-icecream",
        name: "Kurbanika Mitta With Ice Cream",
        description:
          "A sweet traditional-style dessert served with a scoop of ice cream.",
        price: 160,
        isVeg: true,
        image: "/images/signature-dishes/kurbani-ka-meetha-icecream.png",
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 10 — ICE CREAMS
  // ============================================================
  {
    id: "ice-creams",
    name: "Ice Creams",
    items: [
      {
        id: "strawberry-chocolate",
        name: "Strawberry, Chocolate",
        description:
          "A classic ice cream pairing of strawberry and chocolate flavours.",
        price: 100,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "mango-vanilla",
        name: "Mango, Vanilla",
        description:
          "A smooth ice cream pairing of mango and vanilla flavours.",
        price: 100,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "butterscotch",
        name: "Butterscotch",
        description:
          "Creamy butterscotch-flavoured ice cream with a rich caramel-like taste.",
        price: 100,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "caramel-nut-am-dry-fruit",
        name: "Caramel Nut, Am Dry Fruit",
        description:
          "A rich ice cream flavour combining caramel, nuts and dry fruits.",
        price: 100,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "fruit-salad",
        name: "Fruit Salad",
        description: "Fresh mixed fruit served as a light, refreshing dessert.",
        price: 100,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "fruit-salad-ice-cream",
        name: "Fruit Salad Ice Cream",
        description:
          "Fresh fruit served with creamy ice cream for a refreshing dessert.",
        price: 130,
        isVeg: true,
        isAvailable: true,
      },
    ],
  },

  // ============================================================
  // PAGE 10 — DRINKS
  // ============================================================
  {
    id: "drinks",
    name: "Drinks",
    items: [
      {
        id: "soft-drink-300ml",
        name: "Soft Drink (300 ml)",
        description:
          "A chilled carbonated soft drink served in a 300 ml portion.",
        price: 40,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "fresh-lime-soda",
        name: "Fresh Lime Soda",
        description:
          "Refreshing lime drink blended with sparkling soda for a bright citrus finish.",
        price: 40,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "mineral-water",
        name: "Mineral Water",
        description: "Chilled bottled mineral water.",
        price: 30,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "butter-milk",
        name: "Butter Milk",
        description: "A cool, refreshing traditional buttermilk drink.",
        price: 40,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "lassi",
        name: "Lassi",
        description:
          "A cool, creamy yogurt-based drink with a mildly tangy flavour.",
        price: 60,
        isVeg: true,
        isAvailable: true,
      },
      {
        id: "mango-lassi",
        name: "Mango Lassi",
        description:
          "Creamy yogurt blended with ripe mango for a refreshing fruity drink.",
        price: 110,
        isVeg: true,
        image: "/images/signature-dishes/mango-lassi.jpg",
        isAvailable: true,
      },
    ],
  },
];
