import { COMPANY, type ContactPhone } from "@/content/company";

export const telHref = (p: ContactPhone) => `tel:${p.e164}`;

export const whatsappHref = (p: ContactPhone, text?: string) =>
  `https://wa.me/${p.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const MAP_EMBED_SRC = `https://maps.google.com/maps?q=${encodeURIComponent(
  COMPANY.mapQuery,
)}&z=13&output=embed`;

export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  COMPANY.mapQuery,
)}`;

/**
 * Normalise common Nepal phone formats: 98XXXXXXXX, +977 98XXXXXXXX,
 * 977-98..., and landlines with area code such as 053-520123.
 * Returns the local digits, or null if the number is not valid.
 */
export function normalizeNepalPhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("977") && digits.length > 10) digits = digits.slice(3);
  if (/^9[678]\d{8}$/.test(digits)) return digits; // mobile
  if (/^0\d{7,9}$/.test(digits)) return digits; // landline with area code
  return null;
}
