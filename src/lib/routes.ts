/**
 * Central route map. Use these helpers instead of hard-coded strings so links
 * stay correct if a URL ever changes.
 */

export type InquiryTypeKey = "wholesale" | "retail" | "partnership";

export const ROUTES = {
  home: "/",
  about: "/about",
  products: "/products",
  product: (slug: string) => `/products/${slug}`,
  operations: "/operations",
  wholesale: "/wholesale",
  contact: "/contact",
  privacy: "/privacy",
  credits: "/credits",
} as const;

/** Link to the contact page with the inquiry form pre-filled. */
export function inquiryHref(opts: { product?: string; type?: InquiryTypeKey } = {}) {
  const params = new URLSearchParams();
  if (opts.product) params.set("product", opts.product);
  if (opts.type) params.set("type", opts.type);
  const qs = params.toString();
  return `${ROUTES.contact}${qs ? `?${qs}` : ""}#inquiry`;
}

export interface NavItem {
  href: string;
  label: string;
}

export const MAIN_NAV: NavItem[] = [
  { href: ROUTES.home, label: "Home" },
  { href: ROUTES.about, label: "About" },
  { href: ROUTES.products, label: "Products" },
  { href: ROUTES.operations, label: "Operations" },
  { href: ROUTES.wholesale, label: "Wholesale" },
  { href: ROUTES.contact, label: "Contact" },
];
