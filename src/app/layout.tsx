import type { Metadata, Viewport } from "next";
import {
  Noto_Sans_Devanagari,
  Playfair_Display,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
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
  title: "Enlighten Agro & Livestock Pvt. Ltd. | Est. 2026 | Bara, Nepal",
  description:
    "Freshwater fish, local chicks, broiler poultry, goats, swine, paddy and integrated mixed farming from Mahagadhimai-05, Kabahi Jabadi, Bara, Nepal. Wholesale and retail orders welcome.",
  keywords: [
    "Enlighten Agro",
    "livestock Nepal",
    "fish farming Bara",
    "broiler poultry Nepal",
    "goat farming",
    "swine farming",
    "Mahagadhimai",
    "माछा पालन",
    "बाख्रा पालन",
  ],
  openGraph: {
    title: "Enlighten Agro & Livestock Pvt. Ltd.",
    description:
      "Sustainable livestock, aquaculture and integrated farming in Mahagadhimai, Bara. Est. 2026.",
    type: "website",
    locale: "en_US",
  },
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
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
