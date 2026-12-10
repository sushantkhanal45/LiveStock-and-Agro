import type { Metadata } from "next";
import { COMPANY } from "@/content/company";

/**
 * Public site URL, used for canonical links, sitemap and social previews.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://www.example.com.np).
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(
  /\/+$/,
  "",
);

/** Absolute URL for a path, respecting `trailingSlash: true`. */
export function absoluteUrl(path = "/"): string {
  const clean = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}/`;
  return `${SITE_URL}${clean}`;
}

/** Social preview image (1200×630) shared by every page. */
export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: `${COMPANY.legalName} — livestock, fish and integrated farming in Bara, Nepal`,
};

interface PageMetaInput {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is instead of applying the "| Company" template */
  absoluteTitle?: boolean;
}

/** Consistent per-page metadata: title, description, canonical, OG & Twitter. */
export function pageMetadata({ title, description, path, absoluteTitle }: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title: absoluteTitle ? title : `${title} | ${COMPANY.shortName}`,
      description,
      siteName: COMPANY.legalName,
      locale: "en_US",
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle ? title : `${title} | ${COMPANY.shortName}`,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
