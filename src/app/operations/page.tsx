import { ArrowRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import CtaBand from "@/components/sections/CtaBand";
import FarmingLoop from "@/components/sections/FarmingLoop";
import OperationsGrid from "@/components/sections/OperationsGrid";
import PageHeader from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { COMPANY } from "@/content/company";
import { REGISTERED_OPERATIONS } from "@/content/operations";
import { CATEGORY_META, productsByCategory, type ProductCategory } from "@/content/products";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Agro Operations — व्यवसायका कारोबारहरु",
  description: `The ${REGISTERED_OPERATIONS.length} registered agricultural and livestock operations of ${COMPANY.legalName}, and how our closed-loop integrated farming model works.`,
  path: ROUTES.operations,
});

const UNITS: { category: ProductCategory; heading: string }[] = [
  { category: "livestock", heading: "Livestock & aquaculture units" },
  { category: "crops", heading: "Crop & mixed farming units" },
];

export default function OperationsPage() {
  return (
    <>
      <PageHeader
        banner="operations"
        eyebrow="Registered business scope"
        title={
          <>
            <span lang="ne" className="font-nepali">
              व्यवसायका कारोबारहरु
            </span>
            <span className="mt-2 block text-3xl text-cream/90 sm:text-4xl">Our Agro Operations</span>
          </>
        }
        description={`${COMPANY.legalName} is registered to carry out ${REGISTERED_OPERATIONS.length} agricultural and livestock operations. Together they form one integrated farm where very little goes to waste.`}
        crumbs={[{ name: "Operations", path: ROUTES.operations }]}
      />

      <Section tone="cream">
        <SectionHeading
          eyebrow="Officially registered"
          title="Six operations, one farm"
          description="Each registered activity, in Nepali and English, with the products it supplies."
        />
        <OperationsGrid className="mt-12" />
      </Section>

      <Section tone="white">
        <FarmingLoop />
      </Section>

      <Section tone="cream">
        <SectionHeading eyebrow="On the farm" title="Our production units" />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {UNITS.map(({ category, heading }) => (
            <div key={category} className="reveal rounded-3xl border border-forest/10 bg-white p-8">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-wheat">{CATEGORY_META[category].label}</p>
              <h3 className="mt-2 font-serif text-2xl font-bold text-forest">{heading}</h3>
              <ul className="mt-6 divide-y divide-forest/10">
                {productsByCategory(category).map((p) => {
                  const Icon = p.icon;
                  return (
                    <li key={p.slug}>
                      <Link href={ROUTES.product(p.slug)} className="group flex items-center gap-4 py-4">
                        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest/5 text-forest transition group-hover:bg-forest group-hover:text-wheat-light">
                          <Icon className="h-5 w-5" aria-hidden />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold text-forest">{p.name}</span>
                          <span className="block truncate text-sm text-ink/60">{p.summary}</span>
                        </span>
                        <ArrowRight className="h-4 w-4 shrink-0 text-forest/30 transition group-hover:translate-x-1 group-hover:text-forest" aria-hidden />
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </Section>

      <CtaBand title="Interested in our farming model?" text="Farmers, buyers and partners are welcome to get in touch or arrange a visit." type="partnership" />
    </>
  );
}
