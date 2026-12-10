/**
 * Company-wide constants. Edit here and every section updates.
 */

export interface ContactPhone {
  /** Human-readable display, e.g. "+977 9762118081" */
  display: string;
  /** Local 10-digit mobile number */
  local: string;
  /** E.164 form used in tel: links */
  e164: string;
  /** Digits only (country code + number) used for wa.me links */
  whatsapp: string;
  person?: string;
}

export const SITE = {
  name: "Enlighten Agro & Livestock Pvt. Ltd.",
  shortName: "Enlighten Agro",
  tagline: "Agro & Livestock",
  established: 2026,
  estLabel: "Est. 2026",
  address: {
    line: "Mahagadhimai-05, Kabahi Jabadi",
    district: "Bara",
    country: "Nepal",
    full: "Mahagadhimai-05, Kabahi Jabadi, Bara, Nepal",
  },
  logo: "/logo.jpg",
  /**
   * The crest occupies the middle ~73% of logo.jpg (white margin around it).
   * Zoom so it fills the circular frame. Set to 1 for a tightly-cropped logo.
   */
  logoZoom: 1.32,
  mapQuery: "Kabahi Jabadi, Mahagadhimai, Bara, Nepal",
} as const;

export const PHONES: ContactPhone[] = [
  {
    display: "+977 9762118081",
    local: "9762118081",
    e164: "+9779762118081",
    whatsapp: "9779762118081",
  },
  {
    display: "+977 9812225069",
    local: "9812225069",
    e164: "+9779812225069",
    whatsapp: "9779812225069",
    person: "Suman Prasad Kushwaha",
  },
];

/** Primary WhatsApp line (contact person) */
export const PRIMARY_WHATSAPP = PHONES[1];

export const telHref = (p: ContactPhone) => `tel:${p.e164}`;

export const whatsappHref = (p: ContactPhone, text?: string) =>
  `https://wa.me/${p.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const MAP_EMBED_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(
  SITE.mapQuery,
)}&t=&z=13&ie=UTF8&iwloc=&output=embed`;

export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  SITE.mapQuery,
)}`;

export const NAV_LINKS = [
  { href: "#commodities", label: "Commodities" },
  { href: "#operations", label: "Agro Operations" },
  { href: "#why-us", label: "Why Choose Us" },
  { href: "#contact", label: "Contact" },
] as const;
