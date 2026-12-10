import { ArrowRight, CheckCircle2, HandCoins, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { COMPANY, PRIMARY_PHONE } from "@/content/company";
import { photoFor } from "@/content/photos";
import { PRODUCTS } from "@/content/products";
import { telHref } from "@/lib/contact";
import { inquiryHref, ROUTES } from "@/lib/routes";
import { HeroRotation, HeroShowcase, RotatingWord, type HeroSlide } from "./HeroShowcase";

/** Headline word per product: "Farm-fresh ___, raised the integrated way." */
const HEADLINE_WORDS: Record<string, string> = {
  "freshwater-fish": "fish",
  "local-chicks": "local chicks",
  "broiler-poultry": "broilers",
  "goat-farming": "goats",
  "swine-farming": "swine",
};

/** The core livestock and fish lines, in catalogue order. Hero crops live in /images/hero. */
const SLIDES: HeroSlide[] = PRODUCTS.filter((p) => p.category === "livestock").map((p) => ({
  slug: p.slug,
  word: HEADLINE_WORDS[p.slug] ?? p.name.toLowerCase(),
  name: p.name,
  nepali: p.nepali,
  href: ROUTES.product(p.slug),
  image: `/images/hero/${p.slug}.webp`,
  thumb: `/images/hero/${p.slug}-thumb.webp`,
  alt: photoFor(p.slug)?.alt ?? p.name,
}));

const HEADLINE_LIST = new Intl.ListFormat("en", { type: "conjunction" }).format(SLIDES.map((s) => s.word));

const TRUST_POINTS = ["Wholesale & retail orders", "Raised on our own integrated farm", "Registered Pvt. Ltd. company"];

export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-forest-dark text-cream">
      {/* Background: our region's paddy fields, held back by brand-green overlays. */}
      <Image src="/images/hero/fields.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-dark via-forest-dark/90 to-forest-dark/55" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-dark/90 via-transparent to-forest-dark/40" />
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 -z-10 h-[36rem] w-[36rem] rounded-full bg-wheat/20 blur-[140px]" />

      <HeroRotation slides={SLIDES}>
        <Container className="grid items-center gap-12 pb-14 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 lg:pb-16 lg:pt-16">
          <div className="animate-fade-up">
            <p className="inline-flex items-center gap-2 rounded-full border border-wheat/40 bg-forest-dark/40 px-4 py-1.5 text-xs font-semibold text-wheat-light backdrop-blur">
              <MapPin className="h-3.5 w-3.5" aria-hidden />
              {COMPANY.address.ward}, {COMPANY.address.district}
              <span aria-hidden className="text-wheat/60">
                •
              </span>
              {COMPANY.estLabel}
            </p>

            <h1 className="mt-6 font-serif text-[2.6rem] font-bold leading-[1.08] sm:text-6xl lg:text-[4.1rem]">
              <span className="sr-only">
                Farm-fresh {HEADLINE_LIST}, raised the integrated way in {COMPANY.address.district}, Nepal.
              </span>
              <span aria-hidden className="block">
                Farm-fresh
              </span>
              <RotatingWord className="bg-gradient-to-r from-wheat-light to-wheat bg-clip-text text-transparent" />
              <span aria-hidden className="block text-balance">
                raised the integrated way.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-cream/80 sm:text-lg">
              Freshwater fish, local chicks, broilers, goats and swine — raised alongside paddy,
              vegetables and melons on one closed-loop farm in Mahagadhimai, supplying traders,
              hotels, meat shops, farmers and households.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={ROUTES.products} variant="gold" size="lg">
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
              </ButtonLink>
              <ButtonLink href={inquiryHref({ type: "wholesale" })} variant="ghost-light" size="lg">
                <HandCoins className="h-4 w-4 text-wheat-light" aria-hidden />
                Request Wholesale Rate
              </ButtonLink>
            </div>

            <a
              href={telHref(PRIMARY_PHONE)}
              className="mt-5 inline-flex items-center gap-2 text-sm text-cream/75 transition hover:text-wheat-light"
            >
              <Phone className="h-4 w-4 text-wheat-light" aria-hidden />
              Prefer to talk? Call <span className="font-semibold text-cream">{PRIMARY_PHONE.display}</span>
            </a>

            <ul className="mt-9 flex flex-col gap-x-6 gap-y-2.5 border-t border-cream/15 pt-7 text-sm text-cream/85 sm:flex-row sm:flex-wrap">
              {TRUST_POINTS.map((point) => (
                <li key={point} className="inline-flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-wheat-light" aria-hidden />
                  {point}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-up [animation-delay:150ms]">
            <HeroShowcase badge={{ title: COMPANY.name, subtitle: `Pvt. Ltd. • ${COMPANY.estLabel}` }} />
          </div>
        </Container>
      </HeroRotation>

      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-10 w-full text-cream sm:h-14">
        <path fill="currentColor" d="M0 60V30C240 0 480 0 720 22s480 38 720 8v30z" />
      </svg>
    </section>
  );
}
