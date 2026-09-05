import breads from '../assets/categories/Screenshot 2026-09-05 111012.png';
import chittiMutyaluRice from '../assets/categories/Screenshot 2026-09-05 111043.png';
import desserts from '../assets/categories/Screenshot 2026-09-05 111116.png';
import drinks from '../assets/categories/Screenshot 2026-09-05 111151.png';
import friedRiceNonVeg from '../assets/categories/Screenshot 2026-09-05 111220.png';
import friedRiceVeg from '../assets/categories/Screenshot 2026-09-05 111252.png';
import iceCreams from '../assets/categories/Screenshot 2026-09-05 111321.png';
import mainCourseNonVeg from '../assets/categories/Screenshot 2026-09-05 111350.png';
import mainCourseVeg from '../assets/categories/Screenshot 2026-09-05 111419.png';
import mocktails from '../assets/categories/Screenshot 2026-09-05 111449.png';
import nonVegSoups from '../assets/categories/Screenshot 2026-09-05 111518.png';
import nonVegStartersTandoori from '../assets/categories/Screenshot 2026-09-05 111547.png';
import nonVegStarters from '../assets/categories/Screenshot 2026-09-05 111617.png';
import noodlesNonVeg from '../assets/categories/Screenshot 2026-09-05 111647.png';
import noodlesVeg from '../assets/categories/Screenshot 2026-09-05 111716.png';
import riceVarietiesNonVeg from '../assets/categories/Screenshot 2026-09-05 111746.png';
import riceVarietiesVeg from '../assets/categories/Screenshot 2026-09-05 111815.png';
import salads from '../assets/categories/Screenshot 2026-09-05 111845.png';
import vegSoups from '../assets/categories/Screenshot 2026-09-05 111914.png';
import vegStartersTandoori from '../assets/categories/Screenshot 2026-09-05 111944.png';
import vegStarters from '../assets/categories/Screenshot 2026-09-05 112014.png';

export const categoryImages: Record<string, string> = {
  Breads: breads,
  'Chitti Mutyalu Rice': chittiMutyaluRice,
  Desserts: desserts,
  Drinks: drinks,
  'Fried Rice - Non Veg': friedRiceNonVeg,
  'Fried Rice - Veg': friedRiceVeg,
  'Ice Creams': iceCreams,
  'Main Course - Non Veg': mainCourseNonVeg,
  'Main Course - Veg': mainCourseVeg,
  Mocktails: mocktails,
  'Non Veg Soups': nonVegSoups,
  'Non Veg Starters - Tandoori': nonVegStartersTandoori,
  'Non Veg Starters': nonVegStarters,
  'Noodles - Non Veg': noodlesNonVeg,
  'Noodles - Veg': noodlesVeg,
  'Rice Varieties - Non Veg': riceVarietiesNonVeg,
  'Rice Varieties - Veg': riceVarietiesVeg,
  Salads: salads,
  'Veg Soups': vegSoups,
  'Veg Starters - Tandoori': vegStartersTandoori,
  'Veg Starters': vegStarters,
};

const normalizeCategoryKey = (category: string) =>
  category
    .trim()
    .toLowerCase()
    .replace(/[—–-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

const normalizedCategoryImages: Record<string, string> = Object.fromEntries(
  Object.entries(categoryImages).map(([name, image]) => [normalizeCategoryKey(name), image])
);

export const getCategoryImage = (category: string) =>
  normalizedCategoryImages[normalizeCategoryKey(category)];
