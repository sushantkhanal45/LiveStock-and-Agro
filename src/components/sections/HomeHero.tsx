import { ArrowRight, HandCoins, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { COMPANY, PRIMARY_PHONE } from "@/content/company";
import { photoFor } from "@/content/photos";
import { getProduct } from "@/content/products";
import { telHref } from "@/lib/contact";
import { inquiryHref, ROUTES } from "@/lib/routes";
import HeroSlideshow, { type HeroSlide } from "./HeroSlideshow";

/**
 * Full-screen photos, in order. Only photos that still look good at full
 * screen size belong here; files are in /images/hero (1440 px wide, ≤150 KB).
 * `focus` keeps the subject in frame on phones, which crop the sides.
 */
const SLIDE_PHOTOS = [
  { slug: "rice-paddy", focus: "55% 60%" },
  { slug: "goat-farming", focus: "24% 40%" },
  { slug: "freshwater-fish", focus: "22% 50%" },
  { slug: "seasonal-vegetables", focus: "50% 65%" },
  { slug: "local-chicks", focus: "28% 50%" },
];

const SLIDES: HeroSlide[] = SLIDE_PHOTOS.flatMap(({ slug, focus }) => {
  const product = getProduct(slug);
  if (!product) return [];
  return {
    slug,
    name: product.name,
    nepali: product.nepali,
    href: ROUTES.product(slug),
    image: `/images/hero/${slug}.webp`,
    alt: photoFor(slug)?.alt ?? product.name,
    focus,
  };
});

export default function HomeHero() {
  return (
    <HeroSlideshow slides={SLIDES}>
      <Container className="py-16 text-center sm:py-20">
        <p className="flex animate-fade-up items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-wheat-light sm:gap-4 sm:text-xs">
          <span aria-hidden className="h-px w-8 bg-gradient-to-r from-transparent to-wheat-light sm:w-14" />
          <span>
            {COMPANY.estLabel} • <span className="sm:hidden">{COMPANY.address.district}, Nepal</span>
            <span className="hidden sm:inline">
              {COMPANY.address.ward}, {COMPANY.address.district}
            </span>
          </span>
          <span aria-hidden className="h-px w-8 bg-gradient-to-l from-transparent to-wheat-light sm:w-14" />
        </p>

        <h1 className="mx-auto mt-6 max-w-4xl animate-fade-up font-serif text-[2.75rem] font-bold leading-[1.05] tracking-tight text-balance [animation-delay:120ms] [text-shadow:0_2px_30px_rgba(0,0,0,0.35)] sm:text-6xl lg:text-[5.5rem]">
          Rooted in the soil,{" "}
          <em className="font-semibold text-wheat-light">raised with care.</em>
        </h1>

        <p className="mx-auto mt-6 max-w-2xl animate-fade-up text-base leading-relaxed text-pretty text-cream/85 [animation-delay:240ms] sm:text-lg">
          Freshwater fish, local chicks, broilers, goats and swine, raised alongside paddy,
          vegetables and melons on one integrated farm in Mahagadhimai, Bara.
        </p>

        <div className="mt-9 flex animate-fade-up flex-col items-center justify-center gap-3 [animation-delay:360ms] sm:flex-row">
          <ButtonLink href={ROUTES.products} variant="gold" size="lg" className="w-full sm:w-auto">
            Explore Products
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
          <ButtonLink href={inquiryHref({ type: "wholesale" })} variant="ghost-light" size="lg" className="w-full sm:w-auto">
            <HandCoins className="h-4 w-4 text-wheat-light" aria-hidden />
            Request Wholesale Rate
          </ButtonLink>
        </div>

        <a
          href={telHref(PRIMARY_PHONE)}
          className="mt-6 inline-flex animate-fade-up items-center gap-2 text-sm text-cream/80 transition [animation-delay:480ms] hover:text-wheat-light"
        >
          <Phone className="h-4 w-4 text-wheat-light" aria-hidden />
          Prefer to talk? Call <span className="font-semibold text-cream">{PRIMARY_PHONE.display}</span>
        </a>
      </Container>
    </HeroSlideshow>
  );
}
