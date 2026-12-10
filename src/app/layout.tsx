import type { Metadata, Viewport } from "next";
import { Noto_Sans_Devanagari, Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import ContactDock from "@/components/layout/ContactDock";
import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";
import JsonLd from "@/components/ui/JsonLd";
import { COMPANY } from "@/content/company";
import { organizationSchema } from "@/lib/schema";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

// Nepali (Devanagari) glyphs are not covered by the Latin fonts above.
const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${COMPANY.legalName} | Livestock, Fish & Integrated Farming in Bara, Nepal`,
    template: `%s | ${COMPANY.shortName}`,
  },
  description: COMPANY.description,
  applicationName: COMPANY.shortName,
  keywords: [
    "Enlighten Agro",
    "Enlighten Agro & Livestock",
    "livestock farm Bara",
    "fish farming Nepal",
    "broiler poultry Bara",
    "local chicks Nepal",
    "goat farming Nepal",
    "swine farming Nepal",
    "Mahagadhimai",
    "Kabahi Jabadi",
    "माछा पालन",
    "बाख्रा पालन",
  ],
  authors: [{ name: COMPANY.legalName }],
  creator: COMPANY.legalName,
  formatDetection: { telephone: true },
  openGraph: {
    type: "website",
    siteName: COMPANY.legalName,
    locale: "en_US",
    images: [OG_IMAGE],
  },
  twitter: { card: "summary_large_image", images: [OG_IMAGE.url] },
};

export const viewport: Viewport = {
  themeColor: "#14451D",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} ${devanagari.variable} antialiased`}
    >
      <body className="flex min-h-screen flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-wheat focus:px-4 focus:py-2 focus:font-semibold focus:text-forest-dark"
        >
          Skip to content
        </a>
        <JsonLd data={organizationSchema()} />
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
        <ContactDock />
      </body>
    </html>
  );
}
