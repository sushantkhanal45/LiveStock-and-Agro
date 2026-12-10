import { COMPANY, PHONES } from "@/content/company";
import { photoFor } from "@/content/photos";
import { PRODUCTS, type Product } from "@/content/products";
import { REGISTERED_OPERATIONS } from "@/content/operations";
import { absoluteUrl, SITE_URL } from "@/lib/seo";

/** schema.org Organization / LocalBusiness for the whole site. */
export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY.legalName,
    alternateName: COMPANY.shortName,
    description: COMPANY.description,
    url: absoluteUrl("/"),
    logo: `${SITE_URL}${COMPANY.logoSrc}`,
    image: `${SITE_URL}${COMPANY.logoSrc}`,
    foundingDate: String(COMPANY.established),
    telephone: PHONES.map((p) => p.e164),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${COMPANY.address.street}, ${COMPANY.address.ward}`,
      addressLocality: COMPANY.address.municipality,
      addressRegion: `${COMPANY.address.district}, ${COMPANY.address.province}`,
      addressCountry: COMPANY.address.countryCode,
    },
    contactPoint: PHONES.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.e164,
      contactType: "sales",
      areaServed: "NP",
      availableLanguage: ["Nepali", "English"],
      ...(p.person ? { name: p.person } : {}),
    })),
    knowsAbout: REGISTERED_OPERATIONS.map((o) => o.english),
    makesOffer: PRODUCTS.map((p) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Product", name: p.name, url: absoluteUrl(`/products/${p.slug}`) },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function productSchema(p: Product) {
  const photo = photoFor(p.slug);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    alternateName: p.nepali,
    description: p.summary,
    category: p.category === "livestock" ? "Livestock & Aquaculture" : "Agricultural Produce",
    url: absoluteUrl(`/products/${p.slug}`),
    brand: { "@type": "Brand", name: COMPANY.shortName },
    manufacturer: { "@id": `${SITE_URL}/#organization` },
    ...(photo ? { image: `${SITE_URL}${photo.src}` } : {}),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}
