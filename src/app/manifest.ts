import type { MetadataRoute } from "next";
import { COMPANY } from "@/content/company";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY.legalName,
    short_name: COMPANY.shortName,
    description: COMPANY.description,
    start_url: "/",
    display: "standalone",
    background_color: "#F9F8F3",
    theme_color: "#14451D",
    icons: [
      { src: "/icon.png", sizes: "192x192", type: "image/png" },
      { src: COMPANY.crestSrc.lg, sizes: "512x512", type: "image/webp" },
    ],
  };
}
