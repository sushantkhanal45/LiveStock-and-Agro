import type { LucideIcon } from "lucide-react";
import {
  Carrot,
  Citrus,
  Drumstick,
  Egg,
  Fish,
  PiggyBank,
  Rabbit,
  Wheat,
} from "lucide-react";

/**
 * Product catalogue. Each entry generates a card on /products and a static
 * detail page at /products/<slug>.
 *
 * To show a real farm photo, drop it in /public/images/products/ and set
 * `image` (e.g. "/images/products/freshwater-fish.jpg"). Until then a branded
 * illustration is shown.
 */

export type ProductCategory = "livestock" | "crops";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  /** Romanised local name, e.g. "Machha" */
  localName?: string;
  /** Nepali (Devanagari) name */
  nepali: string;
  category: ProductCategory;
  /** One-line summary for cards and meta descriptions */
  summary: string;
  /** Longer paragraphs for the detail page */
  overview: string[];
  highlights: string[];
  /** Who typically buys this product */
  idealFor: string[];
  specs: ProductSpec[];
  icon: LucideIcon;
  image?: string;
  featured?: boolean;
}

export const CATEGORY_META: Record<
  ProductCategory,
  { label: string; shortLabel: string; nepali: string; description: string }
> = {
  livestock: {
    label: "Livestock & Aquaculture",
    shortLabel: "Livestock",
    nepali: "पशुपालन तथा मत्स्यपालन",
    description:
      "Our core business: fish, poultry, goats and swine raised on our Mahagadhimai farm.",
  },
  crops: {
    label: "Crops & Mixed Farming",
    shortLabel: "Crops",
    nepali: "बाली तथा मिश्रित खेती",
    description:
      "Seasonal crops grown on manure-enriched fields as part of our integrated farm.",
  },
};

export const PRODUCTS: Product[] = [
  {
    slug: "freshwater-fish",
    name: "Freshwater Fish",
    localName: "Machha",
    nepali: "माछा पालन",
    category: "livestock",
    summary:
      "Pond-raised, healthy freshwater fish harvested fresh for wholesale and retail orders.",
    overview: [
      "Our freshwater fish are raised in managed farm ponds in Kabahi Jabadi, with regular attention to water quality, stocking and feeding so the fish grow healthy and evenly.",
      "Ponds are part of our integrated farm: nutrients from the farm support pond productivity, and fish are harvested to order so buyers receive them fresh.",
    ],
    highlights: [
      "Managed, well-maintained farm ponds",
      "Harvested fresh against confirmed orders",
      "Wholesale lots and household quantities",
      "Pickup from the farm or delivery by arrangement",
    ],
    idealFor: ["Fish wholesalers & markets", "Hotels & restaurants", "Households"],
    specs: [
      { label: "Supply", value: "Wholesale & retail" },
      { label: "Sold as", value: "Fresh, by weight" },
      { label: "Availability", value: "Harvest on order — ask for current stock" },
      { label: "Pickup / delivery", value: "Farm pickup or arranged delivery" },
    ],
    icon: Fish,
    featured: true,
  },
  {
    slug: "local-chicks",
    name: "Local Chicks",
    nepali: "लोकल चल्ला",
    category: "livestock",
    summary:
      "Hardy, vaccinated local chicks for backyard keepers and commercial poultry farmers.",
    overview: [
      "We supply hardy local chicks that adapt well to Terai conditions, suitable for both backyard flocks and commercial rearing.",
      "Chicks are vaccinated and health-checked before handover, and we are happy to advise new farmers on brooding and early care.",
    ],
    highlights: [
      "Vaccinated and health-checked before sale",
      "Hardy local breeds suited to the Terai",
      "Small backyard batches to commercial lots",
      "Basic brooding guidance for new farmers",
    ],
    idealFor: ["Backyard poultry keepers", "Commercial poultry farmers", "Agro-vets & resellers"],
    specs: [
      { label: "Supply", value: "Batch orders — small or bulk" },
      { label: "Sold as", value: "Day-old / young chicks, per piece" },
      { label: "Health", value: "Vaccinated & health-checked" },
      { label: "Booking", value: "Advance booking recommended" },
    ],
    icon: Egg,
    featured: true,
  },
  {
    slug: "broiler-poultry",
    name: "Broiler Poultry",
    nepali: "ब्रोइलर कुखुरा",
    category: "livestock",
    summary:
      "Quality-fed broiler birds raised under strict biosecurity for consistent weight and health.",
    overview: [
      "Our broilers are raised in clean, biosecure sheds on balanced quality feed, giving buyers healthy birds with consistent weight from batch to batch.",
      "We plan batches around buyer demand, so traders, meat shops and hotels can count on regular supply.",
    ],
    highlights: [
      "Strict shed biosecurity and hygiene",
      "Balanced, quality feed throughout the cycle",
      "Consistent batch weights",
      "Regular supply plans for repeat buyers",
    ],
    idealFor: ["Poultry traders", "Meat shops", "Hotels, restaurants & caterers"],
    specs: [
      { label: "Supply", value: "Wholesale & retail" },
      { label: "Sold as", value: "Live birds, by weight or per bird" },
      { label: "Availability", value: "Batch-wise — ask for next ready batch" },
      { label: "Pickup / delivery", value: "Farm pickup or arranged delivery" },
    ],
    icon: Drumstick,
    featured: true,
  },
  {
    slug: "goat-farming",
    name: "Goats",
    nepali: "बाख्रा पालन",
    category: "livestock",
    summary:
      "Healthy pasture- and fodder-fed goats for quality meat and breeding stock.",
    overview: [
      "Our goats are raised on pasture and green fodder grown on the farm, with regular health care, giving healthy animals for both meat and breeding.",
      "Buyers can visit the farm to select animals, and we can help farmers looking for breeding stock to start or grow their herd.",
    ],
    highlights: [
      "Pasture- and green-fodder fed",
      "Meat goats and breeding stock",
      "Regular health care and monitoring",
      "Farm visits welcome to select animals",
    ],
    idealFor: ["Meat traders & butchers", "Farmers buying breeding stock", "Festival & household buyers"],
    specs: [
      { label: "Supply", value: "Wholesale & retail" },
      { label: "Sold as", value: "Live animals, per head" },
      { label: "Purpose", value: "Meat and breeding" },
      { label: "Selection", value: "Visit the farm or order by phone" },
    ],
    icon: Rabbit,
    featured: true,
  },
  {
    slug: "swine-farming",
    name: "Swine",
    nepali: "बंगुर पालन",
    category: "livestock",
    summary:
      "Clean-shed managed piglets and market-weight swine raised with hygienic practices.",
    overview: [
      "We raise piglets and market-weight swine in clean, well-managed sheds with a hygienic feeding routine.",
      "Farmers can source piglets to raise themselves, and traders can order market-weight animals.",
    ],
    highlights: [
      "Clean, regularly maintained sheds",
      "Piglets and market-weight animals",
      "Hygienic feeding routine",
      "Bulk and individual orders",
    ],
    idealFor: ["Pork traders", "Farmers buying piglets", "Meat shops"],
    specs: [
      { label: "Supply", value: "Wholesale & retail" },
      { label: "Sold as", value: "Piglets / live animals" },
      { label: "Availability", value: "Ask for current stock" },
      { label: "Pickup / delivery", value: "Farm pickup or arranged delivery" },
    ],
    icon: PiggyBank,
  },
  {
    slug: "rice-paddy",
    name: "Rice / Paddy",
    nepali: "धानको उत्पादन",
    category: "crops",
    summary:
      "Seasonal paddy grown on manure-enriched Terai soil for quality rice production.",
    overview: [
      "Paddy is grown on our fields using composted livestock manure, reducing chemical inputs while keeping the soil fertile season after season.",
      "Harvest is seasonal; buyers can register interest ahead of the harvest for paddy or milled rice.",
    ],
    highlights: [
      "Fields enriched with composted farm manure",
      "Seasonal harvest supply",
      "Paddy and milled rice inquiries welcome",
      "Advance booking ahead of harvest",
    ],
    idealFor: ["Rice mills & traders", "Wholesale grain buyers", "Households"],
    specs: [
      { label: "Supply", value: "Seasonal, wholesale & retail" },
      { label: "Sold as", value: "Paddy or rice, by weight" },
      { label: "Availability", value: "Post-harvest — register interest early" },
    ],
    icon: Wheat,
  },
  {
    slug: "seasonal-vegetables",
    name: "Seasonal Vegetables",
    nepali: "तरकारीबाली",
    category: "crops",
    summary:
      "Fresh seasonal vegetables grown through integrated, low-waste farming.",
    overview: [
      "We grow vegetables in rotation through the seasons, nourished with organic manure from our own livestock.",
      "Vegetables are supplied fresh to local markets, vendors and households in and around Bara.",
    ],
    highlights: [
      "Grown in rotation through the seasons",
      "Nourished with organic farm manure",
      "Fresh supply to local markets",
      "Vendor and household orders",
    ],
    idealFor: ["Vegetable vendors", "Local markets", "Households"],
    specs: [
      { label: "Supply", value: "Seasonal, wholesale & retail" },
      { label: "Sold as", value: "Fresh, by weight" },
      { label: "Availability", value: "Changes with the season — ask what's fresh" },
    ],
    icon: Carrot,
  },
  {
    slug: "melons-tubers",
    name: "Melons & Tubers",
    nepali: "खरबुजा र कन्दमूल",
    category: "crops",
    summary:
      "Sweet melons and root/tuber crops cultivated on rotation for healthy soil and steady yield.",
    overview: [
      "Melons and root and tuber crops are part of our crop rotation, which keeps soil healthy and spreads harvests across the year.",
      "We supply fruit and tuber buyers in season, in wholesale lots or smaller quantities.",
    ],
    highlights: [
      "Sweet seasonal melons",
      "Root and tuber crops",
      "Crop rotation for soil health",
      "Wholesale lots in season",
    ],
    idealFor: ["Fruit & vegetable wholesalers", "Local vendors", "Households"],
    specs: [
      { label: "Supply", value: "Seasonal, wholesale & retail" },
      { label: "Sold as", value: "Fresh, by weight or per piece" },
      { label: "Availability", value: "In season — ask for current harvest" },
    ],
    icon: Citrus,
  },
];

export const getProduct = (slug: string) => PRODUCTS.find((p) => p.slug === slug);

export const productsByCategory = (category: ProductCategory) =>
  PRODUCTS.filter((p) => p.category === category);

export const relatedProducts = (product: Product, limit = 3) =>
  [
    ...PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category),
    ...PRODUCTS.filter((p) => p.category !== product.category),
  ].slice(0, limit);

export const GENERAL_INQUIRY = { slug: "general", label: "General / Multiple Items" } as const;

export const productLabel = (slug: string): string => {
  if (slug === GENERAL_INQUIRY.slug) return GENERAL_INQUIRY.label;
  const p = getProduct(slug);
  return p ? `${p.name} (${p.nepali})` : GENERAL_INQUIRY.label;
};
