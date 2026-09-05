import breads from '../assets/categories/01 breads.webp';
import chittiMutyaluRice from '../assets/categories/02 chitti-mutyalu-rice.webp';
import desserts from '../assets/categories/03 desserts.webp';
import drinks from '../assets/categories/04 drinks.webp';
import friedRiceNonVeg from '../assets/categories/05 fried-rice-non-veg.webp';
import friedRiceVeg from '../assets/categories/06 fried-rice-veg.webp';
import iceCreams from '../assets/categories/07 ice-creams.webp';
import mainCourseNonVeg from '../assets/categories/08 main-course-non-veg.webp';
import mainCourseVeg from '../assets/categories/09 main-course-veg.webp';
import mocktails from '../assets/categories/10 mocktails.webp';
import nonVegSoups from '../assets/categories/11 non-veg-soups.webp';
import nonVegStartersTandoori from '../assets/categories/12 non-veg-starters-tandoori.webp';
import nonVegStarters from '../assets/categories/13 non-veg-starters.webp';
import noodlesNonVeg from '../assets/categories/14 noodles-non-veg.webp';
import noodlesVeg from '../assets/categories/15 noodles-veg.webp';
import riceVarietiesNonVeg from '../assets/categories/16 rice-varieties-non-veg.webp';
import riceVarietiesVeg from '../assets/categories/17 rice-varieties-veg.webp';
import salads from '../assets/categories/18 salads.webp';
import vegSoups from '../assets/categories/19 veg-soups.webp';
import vegStartersTandoori from '../assets/categories/20 veg-starters-tandoori.webp';
import vegStarters from '../assets/categories/21 veg-starters.webp';

export const categoryImages: Record<string, string> = {
  'Breads': breads,
  'Chitti Mutyalu Rice': chittiMutyaluRice,
  'Desserts': desserts,
  'Drinks': drinks,
  'Fried Rice - Non Veg': friedRiceNonVeg,
  'Fried Rice - Veg': friedRiceVeg,
  'Ice Creams': iceCreams,
  'Main Course - Non Veg': mainCourseNonVeg,
  'Main Course - Veg': mainCourseVeg,
  'Mocktails': mocktails,
  'Non Veg Soups': nonVegSoups,
  'Non Veg Starters - Tandoori': nonVegStartersTandoori,
  'Non Veg Starters': nonVegStarters,
  'Noodles - Non Veg': noodlesNonVeg,
  'Noodles - Veg': noodlesVeg,
  'Rice Varieties - Non Veg': riceVarietiesNonVeg,
  'Rice Varieties - Veg': riceVarietiesVeg,
  'Salads': salads,
  'Veg Soups': vegSoups,
  'Veg Starters - Tandoori': vegStartersTandoori,
  'Veg Starters': vegStarters,
};

export const getCategoryImage = (category: string) => categoryImages[category];
