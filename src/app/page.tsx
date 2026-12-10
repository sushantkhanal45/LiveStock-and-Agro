import CommodityGrid from "@/components/CommodityGrid";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import { InquiryProvider } from "@/components/InquiryContext";
import Navbar from "@/components/Navbar";
import OperationsSection from "@/components/OperationsSection";
import WhyChooseUs from "@/components/WhyChooseUs";

export default function Home() {
  return (
    <InquiryProvider>
      <a
        href="#commodities"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-wheat focus:px-4 focus:py-2 focus:font-semibold focus:text-forest-dark"
      >
        Skip to content
      </a>
      <Navbar />
      <main>
        <Hero />
        <CommodityGrid />
        <OperationsSection />
        <WhyChooseUs />
        <ContactSection />
      </main>
      <Footer />
    </InquiryProvider>
  );
}
