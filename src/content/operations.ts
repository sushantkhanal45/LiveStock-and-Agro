import type { LucideIcon } from "lucide-react";
import { SITE_PHOTOS } from "./photos";
import {
  Bird,
  Fish,
  HeartHandshake,
  Leaf,
  PiggyBank,
  Recycle,
  ShieldCheck,
  Sprout,
  Store,
  Truck,
  Wheat,
} from "lucide-react";

/** Officially registered business operations (व्यवसायका कारोबारहरु). */
export interface RegisteredOperation {
  nepali: string;
  english: string;
  description: string;
  icon: LucideIcon;
  /** Related product slugs */
  products: string[];
  /**
   * Home-page card background (decorative). Crops in /images/operations/ are cut
   * from the product photos (credited with them) with the subject near the top,
   * where the card text does not cover it.
   */
  photo: string;
}

export const REGISTERED_OPERATIONS: RegisteredOperation[] = [
  {
    nepali: "धानको उत्पादन",
    english: "Rice / Paddy Production",
    description: "Seasonal paddy cultivation on fertile, manure-enriched Terai farmland.",
    icon: Wheat,
    products: ["rice-paddy"],
    photo: "/images/operations/rice-paddy.webp",
  },
  {
    nepali: "पन्छीपालन",
    english: "Poultry Farming",
    description: "Local chicks and broiler poultry raised in clean, biosecure housing.",
    icon: Bird,
    products: ["local-chicks", "broiler-poultry"],
    photo: "/images/operations/poultry.webp",
  },
  {
    nepali: "अन्य जनावर पालन",
    english: "Other Livestock Farming",
    description: "Goats, swine and freshwater fish raised for meat and breeding.",
    icon: PiggyBank,
    products: ["goat-farming", "swine-farming", "freshwater-fish"],
    photo: "/images/operations/other-livestock.webp",
  },
  {
    nepali: "मिश्रित खेती",
    english: "Integrated Mixed Farming",
    description: "Livestock, fish ponds and crops managed together as one closed-loop system.",
    icon: Recycle,
    products: [],
    photo: SITE_PHOTOS.mixedFarmingCard.src,
  },
  {
    nepali: "तरकारीबाली",
    english: "Seasonal Vegetable Crops",
    description: "Fresh vegetables grown in rotation through the seasons.",
    icon: Leaf,
    products: ["seasonal-vegetables"],
    photo: "/images/operations/vegetables.webp",
  },
  {
    nepali: "खरबुजा र कन्दमूल उत्पादन",
    english: "Melon & Root/Tuber Crop Production",
    description: "Melons, root and tuber crops grown on rotation for local markets.",
    icon: Sprout,
    products: ["melons-tubers"],
    photo: "/images/operations/melons-tubers.webp",
  },
];

/** Steps of the closed-loop integrated farming model. */
export interface LoopStep {
  title: string;
  nepali: string;
  text: string;
  detail: string;
  icon: LucideIcon;
}

export const FARMING_LOOP: LoopStep[] = [
  {
    title: "Livestock & Poultry",
    nepali: "पशु तथा पन्छी",
    text: "Goats, swine and poultry produce nutrient-rich manure every day.",
    detail:
      "Manure and litter are collected from sheds and pens daily, which keeps animal housing clean and gives the farm a steady supply of organic matter.",
    icon: Bird,
  },
  {
    title: "Composted Manure",
    nepali: "प्राङ्गारिक मल",
    text: "Manure is composted into organic fertiliser, cutting chemical inputs.",
    detail:
      "Composting turns raw manure into stable organic fertiliser, so our fields need fewer chemical inputs and the soil keeps improving over time.",
    icon: Recycle,
  },
  {
    title: "Crops & Fish Ponds",
    nepali: "बाली र माछा पोखरी",
    text: "Paddy, vegetables, melons and ponds thrive on the enriched soil and water.",
    detail:
      "Compost is worked into paddy fields and vegetable, melon and tuber plots, and farm nutrients support pond productivity for our fish.",
    icon: Fish,
  },
  {
    title: "Fodder & Feed",
    nepali: "घाँस र दाना",
    text: "Crop residues and fodder return to the animals, closing the loop.",
    detail:
      "Straw, crop residues and green fodder go back to the goats and other livestock as feed and bedding, and the cycle starts again with very little waste.",
    icon: Wheat,
  },
];

/** Reasons to buy from us — used on home and wholesale pages. */
export const VALUE_PROPS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: ShieldCheck,
    title: "Healthy, well-managed stock",
    text: "Vaccinated chicks, clean sheds and regular care keep our animals and fish healthy from day one.",
  },
  {
    icon: Recycle,
    title: "Closed-loop farming",
    text: "Manure, fodder and crops are cycled on-farm, giving you naturally grown produce with less waste.",
  },
  {
    icon: Truck,
    title: "Wholesale & bulk supply",
    text: "Batch planning for traders, hotels, meat shops and fellow farmers who need regular supply.",
  },
  {
    icon: Store,
    title: "Retail & farm pickup",
    text: "Small orders are welcome too. Visit us in Kabahi Jabadi and pick up fresh from the farm.",
  },
  {
    icon: HeartHandshake,
    title: "Local partnership",
    text: "A Mahagadhimai company working with local farmers, suppliers and buyers for shared growth.",
  },
  {
    icon: Fish,
    title: "One farm, many products",
    text: "Fish, poultry, goats, swine and seasonal crops from a single source, so you deal with one supplier.",
  },
];
