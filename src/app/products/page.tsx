import type { Metadata } from "next";
import ProductExplorer from "@/components/products/ProductExplorer";
import CtaBand from "@/components/sections/CtaBand";
import PageHeader from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { COMPANY } from "@/content/company";
import { PRODUCTS } from "@/content/products";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Products — Fish, Poultry, Goats, Swine & Crops",
  description: `Browse all ${PRODUCTS.length} products from ${COMPANY.legalName}: freshwater fish, local chicks, broiler poultry, goats, swine, paddy, seasonal vegetables, melons and tubers. Wholesale and retail.`,
  path: ROUTES.products,
});

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        banner="products"
        eyebrow="Our Products • Commodity hamro ma vako"
        title="Everything we raise and grow"
        description="Livestock and aquaculture are our core business, supported by seasonal crops from the same integrated farm. Filter, search, and open any product for details."
        crumbs={[{ name: "Products", path: ROUTES.products }]}
      />
      <Section tone="cream" className="bg-field-pattern">
        <ProductExplorer />
        <p className="mt-12 rounded-2xl border border-wheat/40 bg-wheat/10 p-5 text-center text-sm text-ink/70">
          Rates change with the market, so we quote per order. Ask for today&apos;s rate on any product —
          wholesale or retail.
        </p>
      </Section>
      <CtaBand title="Can't find what you need?" text="Tell us what you're looking for — we may be able to supply it or point you in the right direction." />
    </>
  );
}
