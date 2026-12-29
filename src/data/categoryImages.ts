import breads from "../assets/categories/Screenshot 2026-09-05 111012.png";
import chittiMutyaluRice from "../assets/categories/Screenshot 2026-09-05 111043.png";
import desserts from "../assets/categories/Screenshot 2026-09-05 111116.png";
import drinks from "../assets/categories/Screenshot 2026-09-05 111147.png";
import friedRiceNonVeg from "../assets/categories/Screenshot 2026-09-05 111228.png";
import friedRiceVeg from "../assets/categories/Screenshot 2026-09-05 111255.png";
import iceCreams from "../assets/categories/Screenshot 2026-09-05 111340.png";
import mainCourseNonVeg from "../assets/categories/Screenshot 2026-09-05 111414.png";
import mainCourseVeg from "../assets/categories/Screenshot 2026-09-05 111513.png";
import mocktails from "../assets/categories/Screenshot 2026-09-05 111548.png";
import nonVegStartersTandoori from "../assets/categories/Screenshot 2026-09-05 111931.png";
import noodlesNonVeg from "../assets/categories/Screenshot 2026-09-05 112050.png";
import noodlesVeg from "../assets/categories/Screenshot 2026-09-05 112133.png";
import riceVarietiesNonVeg from "../assets/categories/Screenshot 2026-09-05 112244.png";
import riceVarietiesVeg from "../assets/categories/Screenshot 2026-09-05 112359.png";
import salads from "../assets/categories/Screenshot 2026-09-05 112510.png";
import vegSoups from "../assets/categories/Screenshot 2026-09-05 112536.png";
import vegStartersTandoori from "../assets/categories/Screenshot 2026-09-05 112637.png";
import vegStarters from "../assets/categories/Screenshot 2026-09-05 112705.png";

// Reuse existing signature-dish photos as the representative category thumbnails.
// These files remain in public/images/signature-dishes; no duplicate copies are needed.
const nonVegSoups = "/images/signature-dishes/Chicken%20Lemon%20Coriander%20Soup.png";
const nonVegStarters = "/images/signature-dishes/unique-chicken.png";

const categoryImages: Array<[string[], string]> = [
  [["breads"], breads],
  [["chitti mutyalu rice", "chitti mutyalu rice varieties"], chittiMutyaluRice],
  [["desserts"], desserts],
  [["drinks"], drinks],
  [["fried rice non veg", "non veg fried rice"], friedRiceNonVeg],
  [["fried rice veg", "veg fried rice"], friedRiceVeg],
  [["ice creams", "ice cream"], iceCreams],
  [["main course non veg"], mainCourseNonVeg],
  [["main course veg"], mainCourseVeg],
  [["mocktails"], mocktails],
  [["non veg soups"], nonVegSoups],
  [["non veg starters tandoori"], nonVegStartersTandoori],
  [["non veg starters"], nonVegStarters],
  [["noodles non veg", "non veg noodles"], noodlesNonVeg],
  [["noodles veg"], noodlesVeg],
  [["rice varieties non veg"], riceVarietiesNonVeg],
  [["rice varieties veg"], riceVarietiesVeg],
  [["salads"], salads],
  [["veg soups"], vegSoups],
  [["veg starters tandoori"], vegStartersTandoori],
  [["veg starters"], vegStarters],
];

const normalize = (value: string) =>
  value.trim().toLowerCase().replace(/[—–-]/g, " ").replace(/\s+/g, " ").trim();

export const getCategoryImage = (category: string) => {
  const key = normalize(category);
  const match = categoryImages.find(([aliases]) =>
    aliases.some((alias) => key === alias || key.includes(alias)),
  );
  return match?.[1] ?? salads;
};
