import type { LucideIcon } from "lucide-react";
import {
  Bird,
  Carrot,
  Citrus,
  Drumstick,
  Egg,
  Fish,
  Leaf,
  PiggyBank,
  Rabbit,
  Recycle,
  Sprout,
  Wheat,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Commodities                                                         */
/* ------------------------------------------------------------------ */

export type CommodityCategory = "core" | "crops";

export interface Commodity {
  /** Stable id, also used as the contact form <select> value */
  id: string;
  name: string;
  /** Romanised local name, e.g. "Machha" */
  localName?: string;
  /** Nepali (Devanagari) subtitle */
  nepali: string;
  category: CommodityCategory;
  description: string;
  highlights: string[];
  icon: LucideIcon;
  /** Optional short badge shown on the card */
  badge?: string;
}

export const COMMODITIES: Commodity[] = [
  {
    id: "fish",
    name: "Freshwater Fish",
    localName: "Machha",
    nepali: "माछा पालन",
    category: "core",
    description:
      "Pond-raised, healthy freshwater fish harvested fresh for wholesale and retail orders.",
    highlights: [
      "Clean, well-aerated farm ponds",
      "Wholesale & retail quantities",
      "Fresh harvest on order",
    ],
    icon: Fish,
    badge: "Core",
  },
  {
    id: "local-chicks",
    name: "Local Chicks",
    nepali: "लोकल चल्ला",
    category: "core",
    description:
      "Hardy, vaccinated local chicks suited for backyard keepers and commercial poultry farmers.",
    highlights: [
      "Vaccinated & health-checked",
      "Hardy local breeds",
      "Backyard & commercial batches",
    ],
    icon: Egg,
    badge: "Core",
  },
  {
    id: "broiler",
    name: "Broiler Poultry",
    nepali: "ब्रोइलर कुखुरा",
    category: "core",
    description:
      "Quality-fed broiler birds raised under strict biosecurity for consistent weight and health.",
    highlights: [
      "Strict biosecurity sheds",
      "Balanced quality feed",
      "Bulk supply to traders & hotels",
    ],
    icon: Drumstick,
    badge: "Core",
  },
  {
    id: "goat",
    name: "Goat Farming",
    nepali: "बाख्रा पालन",
    category: "core",
    description:
      "Healthy pasture- and fodder-fed goats for quality meat and for breeding stock.",
    highlights: [
      "Pasture & green-fodder fed",
      "Meat and breeding stock",
      "Regular veterinary care",
    ],
    icon: Rabbit,
    badge: "Core",
  },
  {
    id: "swine",
    name: "Swine Farming",
    nepali: "बंगुर पालन",
    category: "core",
    description:
      "Clean-shed managed piglets and market-weight swine raised with hygienic practices.",
    highlights: [
      "Clean, managed sheds",
      "Piglets & market-weight pigs",
      "Hygienic feeding routine",
    ],
    icon: PiggyBank,
    badge: "Core",
  },
  {
    id: "paddy",
    name: "Rice / Paddy",
    nepali: "धानको उत्पादन",
    category: "crops",
    description:
      "Seasonal paddy grown on manure-enriched Terai soil for quality rice production.",
    highlights: [
      "Manure-enriched fields",
      "Seasonal harvest supply",
      "Paddy & milled rice inquiries",
    ],
    icon: Wheat,
  },
  {
    id: "vegetables",
    name: "Seasonal Vegetables",
    nepali: "तरकारीबाली",
    category: "crops",
    description:
      "Fresh seasonal vegetable crops grown through integrated, low-waste farming.",
    highlights: [
      "Fresh seasonal produce",
      "Organic-manure nourished",
      "Local market supply",
    ],
    icon: Carrot,
  },
  {
    id: "melon-tubers",
    name: "Melons & Tubers",
    nepali: "खरबुजा र कन्दमूल",
    category: "crops",
    description:
      "Sweet melons and root/tuber crops cultivated on rotation for healthy soil and steady yield.",
    highlights: [
      "Sweet seasonal melons",
      "Root & tuber crops",
      "Crop rotation for soil health",
    ],
    icon: Citrus,
  },
];

export const GENERAL_INQUIRY_ID = "general";
export const GENERAL_INQUIRY_LABEL = "General / Multiple Items";

export interface CommodityFilter {
  id: "all" | CommodityCategory;
  label: string;
  shortLabel: string;
}

export const COMMODITY_FILTERS: CommodityFilter[] = [
  { id: "all", label: "All Products", shortLabel: "All" },
  {
    id: "core",
    label: "Livestock & Aquaculture (Core)",
    shortLabel: "Livestock",
  },
  { id: "crops", label: "Crops & Mixed Farming", shortLabel: "Crops" },
];

export const commodityLabel = (id: string): string => {
  if (id === GENERAL_INQUIRY_ID) return GENERAL_INQUIRY_LABEL;
  const c = COMMODITIES.find((item) => item.id === id);
  return c ? `${c.name} (${c.nepali})` : id;
};

/* ------------------------------------------------------------------ */
/* Registered business operations (व्यवसायका कारोबारहरु)                 */
/* ------------------------------------------------------------------ */

export interface RegisteredOperation {
  nepali: string;
  english: string;
  description: string;
  icon: LucideIcon;
}

export const REGISTERED_OPERATIONS: RegisteredOperation[] = [
  {
    nepali: "धानको उत्पादन",
    english: "Rice / Paddy Production",
    description: "Seasonal paddy cultivation on fertile Terai farmland.",
    icon: Wheat,
  },
  {
    nepali: "पन्छीपालन",
    english: "Poultry Farming",
    description: "Local chicks and broiler poultry under biosecure housing.",
    icon: Bird,
  },
  {
    nepali: "अन्य जनावर पालन",
    english: "Other Livestock Farming",
    description: "Goat, swine and freshwater fish rearing for meat and breeding.",
    icon: PiggyBank,
  },
  {
    nepali: "मिश्रित खेती",
    english: "Integrated Mixed Farming",
    description: "Livestock, fish and crops managed together as one system.",
    icon: Recycle,
  },
  {
    nepali: "तरकारीबाली",
    english: "Seasonal Vegetable Crops",
    description: "Fresh vegetables grown in rotation through the seasons.",
    icon: Leaf,
  },
  {
    nepali: "खरबुजा र कन्दमूल उत्पादन",
    english: "Melon & Root/Tuber Crop Production",
    description: "Melons, root and tuber crops for local markets.",
    icon: Sprout,
  },
];

/** Steps of the closed-loop integrated farming model */
export const FARMING_LOOP = [
  {
    title: "Livestock & Poultry",
    nepali: "पशु तथा पन्छी",
    text: "Goats, swine and poultry produce nutrient-rich manure every day.",
  },
  {
    title: "Composted Manure",
    nepali: "प्राङ्गारिक मल",
    text: "Manure is composted into organic fertiliser, cutting chemical inputs.",
  },
  {
    title: "Crops & Fish Ponds",
    nepali: "बाली र माछा पोखरी",
    text: "Paddy, vegetables, melons and ponds thrive on the enriched soil and water.",
  },
  {
    title: "Fodder & Feed",
    nepali: "घाँस र दाना",
    text: "Crop residues and fodder return as feed, closing the loop with zero waste.",
  },
] as const;
