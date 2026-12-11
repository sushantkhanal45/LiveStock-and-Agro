import { ArrowRight, Eye, HeartHandshake, Leaf, ShieldCheck, Sprout, Target, Users } from "lucide-react";
import type { Metadata } from "next";
import Logo from "@/components/brand/Logo";
import CtaBand from "@/components/sections/CtaBand";
import ValueProps from "@/components/sections/ValueProps";
import { ButtonLink } from "@/components/ui/Button";
import PageHeader from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { COMPANY, PHONES } from "@/content/company";
import { REGISTERED_OPERATIONS } from "@/content/operations";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About Us",
  description: `${COMPANY.legalName} is a private limited agro & livestock company established in ${COMPANY.established} in ${COMPANY.address.full}, running integrated livestock, aquaculture and crop farming.`,
  path: ROUTES.about,
});

const PILLARS = [
  {
    icon: Target,
    title: "Our mission",
    text: "To supply healthy livestock, fish and farm produce to our community through efficient, responsible, integrated farming.",
  },
  {
    icon: Eye,
    title: "Our vision",
    text: "To grow into a trusted agro & livestock supplier for Bara and Madhesh Province, and a model of closed-loop farming for local farmers.",
  },
];

const VALUES = [
  { icon: ShieldCheck, title: "Animal health first", text: "Clean housing, good feed and regular care come before everything else." },
  { icon: Leaf, title: "Low-waste farming", text: "Manure, residues and fodder are reused on-farm instead of thrown away." },
  { icon: HeartHandshake, title: "Honest dealing", text: "Clear rates, fair weights and straightforward communication with every buyer." },
  { icon: Users, title: "Community growth", text: "Working with local farmers, workers and suppliers so the whole area benefits." },
];

export default function AboutPage() {
  const profile: { label: string; value: string }[] = [
    { label: "Legal name", value: COMPANY.legalName },
    { label: "Company type", value: COMPANY.entityType },
    { label: "Established", value: String(COMPANY.established) },
    { label: "Registered address", value: COMPANY.address.full },
    { label: "Province", value: COMPANY.address.province },
    { label: "Registered operations", value: `${REGISTERED_OPERATIONS.length} agricultural & livestock activities` },
    { label: "Contact person", value: COMPANY.contactPerson },
    { label: "Phone", value: PHONES.map((p) => p.display).join(" · ") },
  ];

  return (
    <>
      <PageHeader
        banner="about"
        eyebrow={`About us • ${COMPANY.estLabel}`}
        title="Integrated farming, rooted in Mahagadhimai"
        description={`${COMPANY.legalName} brings livestock, aquaculture and crop farming together on one farm in Kabahi Jabadi, Bara.`}
        crumbs={[{ name: "About", path: ROUTES.about }]}
      />

      {/* Story */}
      <Section tone="white">
        <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading align="left" eyebrow="Our story" title="Why we started Enlighten Agro" />
            <div className="mt-6 space-y-4 text-base leading-relaxed text-ink/75 sm:text-lg">
              <p>
                Farming families across the Terai have long kept animals and grown crops side by side.
                {` ${COMPANY.legalName}`} was founded in {COMPANY.established} to take that tradition and run it as
                a professional, well-managed business.
              </p>
              <p>
                On our farm in {COMPANY.address.line}, fish ponds, poultry sheds, goats and swine sit alongside
                paddy fields and vegetable plots. Each part supports the others: manure enriches the soil, and
                crops and fodder feed the animals.
              </p>
              <p>
                The result is healthier stock, better produce and less waste, and a dependable local supplier
                for traders, hotels, meat shops, farmers and households.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={ROUTES.operations}>
                See our operations <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
              <ButtonLink href={ROUTES.products} variant="outline">
                Browse products
              </ButtonLink>
            </div>
          </div>

          <div className="reveal relative">
            <div aria-hidden className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-wheat/30 to-transparent blur-xl" />
            <div className="relative rounded-[2rem] bg-gradient-to-br from-forest-dark via-forest to-forest-light p-10 text-center text-cream shadow-2xl shadow-forest/20">
              <div className="mx-auto w-fit rounded-full bg-gradient-to-br from-wheat-light to-wheat p-1.5">
                <Logo size={180} ringClassName="ring-4 ring-cream" />
              </div>
              <p className="mt-6 font-serif text-2xl font-bold">{COMPANY.name}</p>
              <p className="text-sm text-cream/70">Private Limited • {COMPANY.estLabel}</p>
              <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm">
                <Sprout className="h-4 w-4 text-wheat-light" aria-hidden />
                {COMPANY.tagline}
              </p>
            </div>
          </div>
        </div>
      </Section>

      {/* Mission & vision */}
      <Section tone="cream">
        <div className="grid gap-6 md:grid-cols-2">
          {PILLARS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="reveal rounded-3xl border border-forest/10 bg-white p-8 shadow-sm sm:p-10">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-forest text-wheat-light">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h2 className="mt-5 font-serif text-2xl font-bold text-forest">{title}</h2>
              <p className="mt-3 text-lg leading-relaxed text-ink/75">{text}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Values */}
      <Section tone="white">
        <SectionHeading eyebrow="What we stand for" title="Our values" />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(({ icon: Icon, title, text }) => (
            <li key={title} className="reveal rounded-3xl border border-forest/10 bg-cream p-7 text-center">
              <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-wheat/15 text-forest ring-1 ring-wheat/40">
                <Icon className="h-6 w-6" aria-hidden />
              </span>
              <h3 className="mt-5 font-serif text-lg font-bold text-forest">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Company profile */}
      <Section tone="cream">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeading
            align="left"
            eyebrow="Company profile"
            title="At a glance"
            description="Key facts about our company for buyers, partners and suppliers."
          />
          <dl className="reveal divide-y divide-forest/10 overflow-hidden rounded-3xl border border-forest/10 bg-white">
            {profile.map((row) => (
              <div key={row.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[12rem_1fr] sm:gap-6 sm:px-8">
                <dt className="text-sm font-semibold text-ink/55">{row.label}</dt>
                <dd className="font-semibold text-forest">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="Why work with us" title="What buyers can expect" />
        <ValueProps className="mt-12" />
      </Section>

      <CtaBand title="Partner with us" text="Whether you buy, supply or farm, we'd like to hear from you." type="partnership" />
    </>
  );
}
