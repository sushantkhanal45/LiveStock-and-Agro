/**
 * Product photos and their licence credits.
 *
 * These are freely licensed illustrative photos from Wikimedia Commons, used
 * until the company's own farm photos are available. They are NOT photos of
 * the Enlighten Agro farm, so alt text describes the scene, not our farm.
 *
 * Files live in /public/images/products/<slug>.webp (1600×1000) and
 * <slug>-card.webp (800×500). They were cropped and resized from the
 * originals, which counts as an adaptation, so each one stays under the
 * original's licence.
 *
 * To use your own photo: replace both .webp files for that product and
 * delete its `credit` (or set your own).
 */

export interface PhotoCredit {
  author: string;
  license: string;
  licenseUrl: string;
  sourceUrl: string;
}

export interface ProductPhoto {
  alt: string;
  credit?: PhotoCredit;
}

export const PRODUCT_PHOTOS: Record<string, ProductPhoto> = {
  "freshwater-fish": {
    alt: "Fresh rohu fish in a steel bowl",
    credit: {
      author: "Salil Kumar Mukherjee",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Rohu_(Labeo_rohita).jpg",
    },
  },
  "local-chicks": {
    alt: "Young chicks around a feeder in a brooder",
    credit: {
      author: "EgorovaSvetlana",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Hatched_Little_Baby_Chicks_Live_Animal_Care_Center_Museum_Science_Boston.jpg",
    },
  },
  "broiler-poultry": {
    alt: "Broiler chickens with feeders and drinkers in a poultry shed",
    credit: {
      author: "Icem4k",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Broiler_Chickens_001.jpg",
    },
  },
  "goat-farming": {
    alt: "Close-up of a young goat resting, photographed in Nepal",
    credit: {
      author: "Markus Koljonen (Dilaudid)",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Goat_kid_2.jpg",
    },
  },
  "swine-farming": {
    alt: "Pigs in a clean concrete farm pen",
    credit: {
      author: "Andikan Efiok Eduok",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Piglets_in_a_Shelter_at_a_Farm.jpg",
    },
  },
  "rice-paddy": {
    alt: "Green rice paddy fields in Nepal",
    credit: {
      author: "Sharada Prasad CS",
      license: "CC BY 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:Mountains_and_Rice_fields_of_Nepal_(9122925542).jpg",
    },
  },
  "seasonal-vegetables": {
    alt: "Baskets of fresh cucumbers grown in Nepal",
    credit: {
      author: "Krish Dulal",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Cucumber_From_Chhaimale_VDC.JPG",
    },
  },
  "melons-tubers": {
    alt: "Freshly harvested watermelons",
    credit: {
      author: "Olgatladi2020",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl:
        "https://commons.wikimedia.org/wiki/File:A_roadside_display_of_sweet-reed_and_watermelon_on_sale_in_Palapye,_Botswana6.jpg",
    },
  },
};

export const photoFor = (slug: string) => {
  const meta = PRODUCT_PHOTOS[slug];
  if (!meta) return undefined;
  return {
    ...meta,
    src: `/images/products/${slug}.webp`,
    card: `/images/products/${slug}-card.webp`,
  };
};

/** A non-product photo used somewhere on the site (e.g. a section background). */
export interface SitePhoto {
  src: string;
  alt: string;
  /** Where it appears, shown on the Photo Credits page. */
  usedOn: string;
  credit?: PhotoCredit;
}

/**
 * Photos that are not product photos (e.g. a card background). Same rule as
 * above: remove `credit` when you replace a photo with your own.
 */
export const SITE_PHOTOS = {
  mixedFarmingCard: {
    src: "/images/operations/mixed-farming.webp",
    alt: "Sunset over a Terai paddy field being prepared for rice planting, Nepal",
    usedOn: "Registered operations: Integrated Mixed Farming card",
    credit: {
      author: "Manu karki",
      license: "CC BY-SA 4.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
      sourceUrl: "https://commons.wikimedia.org/wiki/File:Sunset_in_Terai,_Nepal.jpg",
    },
  },
} satisfies Record<string, SitePhoto>;

/**
 * Background photos for the banner at the top of every inner page.
 *
 * Unlike the photos above, these are public domain: released under CC0, or
 * works of the US government (USAID). They need no credit, so they are not
 * listed on the Photo Credits page. `sourceUrl` only records where each came from.
 *
 * Files are 1600×800 WebP in /public/images/banners/. They sit under a dark
 * green tint, so they are softened and compressed hard to stay around 100 KB.
 * To use your own photo, overwrite the file and set `license` to "Own photo".
 */
export interface BannerPhoto {
  src: string;
  /** CSS object-position: keeps the subject in frame on narrow (portrait) screens. */
  focus: string;
  license: "CC0" | "Public domain" | "Own photo";
  sourceUrl?: string;
}

export const PAGE_BANNERS = {
  /** Villagers threshing harvested rice, Bhaktapur, Nepal */
  about: {
    src: "/images/banners/about.webp",
    focus: "40% 50%",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Bhaktapur_vanage.JPG",
  },
  /** Mustard in flower across flat farmland */
  products: {
    src: "/images/banners/products.webp",
    focus: "50% 50%",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Mustard_fields.jpg",
  },
  /** Buffaloes and fodder being carried home, Kumrose, Chitwan, Nepal */
  operations: {
    src: "/images/banners/operations.webp",
    focus: "35% 50%",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:USAID_Measuring_Impact_Conservation_Enterprise_Retrospective_(Nepal;_National_Trust_for_Nature_Conservation)_(39404238475).jpg",
  },
  /** Commercial fish pond with an aerator running */
  wholesale: {
    src: "/images/banners/wholesale.webp",
    focus: "30% 50%",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Fish_Farming_Pond_-_52271678987.jpg",
  },
  /** Cattle walking a village track at the forest edge, Kumrose, Chitwan, Nepal */
  contact: {
    src: "/images/banners/contact.webp",
    focus: "75% 50%",
    license: "Public domain",
    sourceUrl:
      "https://commons.wikimedia.org/wiki/File:USAID_Measuring_Impact_Conservation_Enterprise_Retrospective_(Nepal;_National_Trust_for_Nature_Conservation)_(40301291771).jpg",
  },
  /** Harvested paddy field: used on product, privacy and credits pages */
  default: {
    src: "/images/banners/default.webp",
    focus: "50% 50%",
    license: "CC0",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Paddy_field_during_harvest_season.jpg",
  },
} satisfies Record<string, BannerPhoto>;

export type BannerKey = keyof typeof PAGE_BANNERS;
