/**
 * Company facts — the single source of truth for name, address, phones and
 * brand assets. Every page, the footer, SEO metadata and JSON-LD read from here.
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
  label: string;
  person?: string;
}

export const COMPANY = {
  legalName: "Enlighten Agro & Livestock Pvt. Ltd.",
  name: "Enlighten Agro & Livestock",
  shortName: "Enlighten Agro",
  entityType: "Private Limited Company",
  established: 2026,
  estLabel: "Est. 2026",
  tagline: "Sustainable livestock, aquaculture & integrated farming",
  description:
    "Enlighten Agro & Livestock Pvt. Ltd. is an integrated farming company in Mahagadhimai, Bara, Nepal, raising freshwater fish, local chicks, broiler poultry, goats and swine alongside paddy, vegetables, melons and tuber crops for wholesale and retail buyers.",
  address: {
    street: "Kabahi Jabadi",
    ward: "Mahagadhimai-05",
    municipality: "Mahagadhimai Municipality",
    district: "Bara",
    province: "Madhesh Province",
    country: "Nepal",
    countryCode: "NP",
    line: "Mahagadhimai-05, Kabahi Jabadi",
    full: "Mahagadhimai-05, Kabahi Jabadi, Bara, Nepal",
  },
  contactPerson: "Suman Prasad Kushwaha",
  /** Original, full-resolution logo (used for structured data). */
  logoSrc: "/logo.jpg",
  /** Round, web-optimised crop of the crest used in the UI. */
  crestSrc: {
    sm: "/brand/crest-128.webp",
    md: "/brand/crest-256.webp",
    lg: "/brand/crest-512.webp",
  },
  mapQuery: "Kabahi Jabadi, Mahagadhimai, Bara, Nepal",
} as const;

export const PHONES: ContactPhone[] = [
  {
    label: "Farm Line",
    display: "+977 9762118081",
    local: "9762118081",
    e164: "+9779762118081",
    whatsapp: "9779762118081",
  },
  {
    label: "Contact Person",
    display: "+977 9812225069",
    local: "9812225069",
    e164: "+9779812225069",
    whatsapp: "9779812225069",
    person: COMPANY.contactPerson,
  },
];

/** WhatsApp line used for chat buttons (contact person). */
export const PRIMARY_WHATSAPP = PHONES[1];
export const PRIMARY_PHONE = PHONES[1];
