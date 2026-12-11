import { ArrowRight, Building2, CalendarDays, MapPin, UserRound } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import ProductCard from "@/components/products/ProductCard";
import CtaBand from "@/components/sections/CtaBand";
import FarmingLoop from "@/components/sections/FarmingLoop";
import HomeHero from "@/components/sections/HomeHero";
import OperationsGrid from "@/components/sections/OperationsGrid";
import OrderProcess from "@/components/sections/OrderProcess";
import ValueProps from "@/components/sections/ValueProps";
import { ButtonLink } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { COMPANY } from "@/content/company";
import { CATEGORY_META, PRODUCTS, productsByCategory, type ProductCategory } from "@/content/products";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: `${COMPANY.legalName} | Livestock, Fish & Integrated Farming in Bara, Nepal`,
  description: COMPANY.description,
  path: ROUTES.home,
  absoluteTitle: true,
});

const featured = PRODUCTS.filter((p) => p.featured);

const FACTS = [
  { icon: Building2, label: "Company", value: COMPANY.entityType },
  { icon: CalendarDays, label: "Established", value: String(COMPANY.established) },
  { icon: MapPin, label: "Farm location", value: `${COMPANY.address.line}, ${COMPANY.address.district}` },
  { icon: UserRound, label: "Contact person", value: COMPANY.contactPerson },
];

function CategoryTile({ category }: { category: ProductCategory }) {
  const meta = CATEGORY_META[category];
  const items = productsByCategory(category);
  const dark = category === "livestock";
  return (
    <Link
      href={ROUTES.products}
      className={
        dark
          ? "reveal group relative flex flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-forest-dark to-forest p-8 text-cream shadow-xl shadow-forest/15 transition hover:-translate-y-1"
          : "reveal group relative flex flex-col overflow-hidden rounded-3xl border border-wheat/40 bg-gradient-to-br from-[#F7EFD9] to-[#EAD9A8] p-8 text-forest shadow-xl shadow-wheat/10 transition hover:-translate-y-1"
      }
    >
      <p className={dark ? "text-xs font-bold uppercase tracking-[0.2em] text-wheat-light" : "text-xs font-bold uppercase tracking-[0.2em] text-forest/70"}>
        {items.length} products
      </p>
      <h3 className="mt-3 font-serif text-2xl font-bold sm:text-3xl">{meta.label}</h3>
      <p lang="ne" className={dark ? "font-nepali text-wheat-light" : "font-nepali text-forest/70"}>
        {meta.nepali}
      </p>
      <p className={dark ? "mt-3 max-w-md text-cream/75" : "mt-3 max-w-md text-forest/75"}>{meta.description}</p>
      <ul className="mt-6 flex flex-wrap gap-2">
        {items.map((p) => {
          const Icon = p.icon;
          return (
            <li
              key={p.slug}
              className={
                dark
                  ? "inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-sm"
                  : "inline-flex items-center gap-1.5 rounded-full bg-white/70 px-3 py-1.5 text-sm"
              }
            >
              <Icon className="h-4 w-4" aria-hidden /> {p.name}
            </li>
          );
        })}
      </ul>
      <span className="mt-8 inline-flex items-center gap-2 font-semibold">
        Browse {meta.shortLabel.toLowerCase()}
        <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}

export default function HomePage() {
  return (
    <>
      <HomeHero />

      {/* What we supply */}
      <Section tone="cream" className="bg-field-pattern">
        <SectionHeading
          eyebrow="What we supply"
          title="Two farms in one: livestock and crops"
          description="Our core business is livestock and aquaculture, supported by seasonal crops grown on the same land."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <CategoryTile category="livestock" />
          <CategoryTile category="crops" />
        </div>
      </Section>

      {/* Featured products */}
      <Section tone="white">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            align="left"
            eyebrow="Commodity hamro ma vako"
            title="Our most requested products"
            description="Fresh from our ponds and sheds in Kabahi Jabadi. Open any product for details, or send a quick inquiry."
          />
          <ButtonLink href={ROUTES.products} variant="outline">
            View all {PRODUCTS.length} products <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((p) => (
            <div key={p.slug} className="reveal">
              <ProductCard product={p} showHighlights={false} />
            </div>
          ))}
        </div>
      </Section>

      {/* About snapshot */}
      <Section tone="cream">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <SectionHeading
              align="left"
              eyebrow="Who we are"
              title="A Mahagadhimai company built on integrated farming"
              description={`${COMPANY.legalName} was established in ${COMPANY.established} to run livestock, aquaculture and crop farming as one efficient, low-waste system — and to be a dependable local supplier for Bara and beyond.`}
            />
            <ButtonLink href={ROUTES.about} variant="primary" className="mt-8">
              About the company <ArrowRight className="h-4 w-4" aria-hidden />
            </ButtonLink>
          </div>
          <dl className="grid gap-4 sm:grid-cols-2">
            {FACTS.map(({ icon: Icon, label, value }) => (
              <div key={label} className="reveal rounded-2xl border border-forest/10 bg-white p-6">
                <Icon className="h-6 w-6 text-wheat" aria-hidden />
                <dt className="mt-4 text-xs font-bold uppercase tracking-wider text-ink/50">{label}</dt>
                <dd className="mt-1 font-serif text-lg font-bold text-forest">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      {/* Integrated model */}
      <Section tone="white">
        <FarmingLoop />
      </Section>

      {/* Registered operations */}
      <Section tone="cream">
        <SectionHeading
          eyebrow={
            <span lang="ne" className="text-sm">
              व्यवसायका कारोबारहरु
            </span>
          }
          title="Six registered agro operations"
          description="Our company is registered for the following agricultural and livestock activities."
        />
        <OperationsGrid photos className="mt-12" />
        <div className="mt-10 text-center">
          <ButtonLink href={ROUTES.operations} variant="outline">
            Explore our operations <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
      </Section>

      {/* Why us */}
      <Section tone="white">
        <SectionHeading
          eyebrow="Why choose us"
          title="Rooted in Bara, raised with care"
          description="Every fish, bird and animal we sell comes from our own integrated farm, so you know exactly where your order comes from."
        />
        <ValueProps className="mt-12" />
      </Section>

      {/* How ordering works */}
      <Section tone="cream">
        <SectionHeading
          eyebrow="How ordering works"
          title="From inquiry to pickup in four simple steps"
        />
        <div className="mt-12">
          <OrderProcess />
        </div>
        <div className="mt-10 text-center">
          <ButtonLink href={ROUTES.wholesale} variant="outline">
            Wholesale &amp; bulk orders <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}
