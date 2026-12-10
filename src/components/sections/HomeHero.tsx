import { ArrowRight, BadgeCheck, HandCoins, MapPin, Phone } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { COMPANY, PRIMARY_PHONE } from "@/content/company";
import { REGISTERED_OPERATIONS } from "@/content/operations";
import { PRODUCTS } from "@/content/products";
import { telHref } from "@/lib/contact";
import { inquiryHref, ROUTES } from "@/lib/routes";

const livestock = PRODUCTS.filter((p) => p.category === "livestock");

const STATS = [
  { value: String(livestock.length), label: "Core livestock & fish lines" },
  { value: String(REGISTERED_OPERATIONS.length), label: "Registered agro operations" },
  { value: String(COMPANY.established), label: "Year established" },
];

export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden bg-gradient-to-br from-forest-dark via-forest to-forest-light text-cream">
      <div aria-hidden className="pointer-events-none absolute -top-32 right-[-10%] -z-10 h-[34rem] w-[34rem] rounded-full bg-wheat/25 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-wheat-light/15 blur-[110px]" />
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#F9F8F3_1px,transparent_1px)] [background-size:26px_26px]" />

      <Container className="grid items-center gap-14 py-16 sm:py-20 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-wheat/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-wheat-light backdrop-blur">
            <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
            <span className="sm:hidden">Pvt. Ltd.</span>
            <span className="hidden sm:inline">{COMPANY.entityType}</span> • {COMPANY.estLabel}
          </p>

          <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.1] text-balance sm:text-5xl lg:text-6xl">
            Farm-fresh livestock, fish &amp;{" "}
            <span className="bg-gradient-to-r from-wheat-light to-wheat bg-clip-text text-transparent">
              integrated farming
            </span>{" "}
            from Bara, Nepal.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-pretty text-cream/80 sm:text-lg">
            We raise freshwater fish, local chicks, broilers, goats and swine alongside paddy,
            vegetables and melons on one closed-loop farm in Mahagadhimai — supplying traders,
            hotels, meat shops, farmers and households.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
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
            className="mt-6 inline-flex items-center gap-2 text-sm text-cream/75 transition hover:text-wheat-light"
          >
            <Phone className="h-4 w-4 text-wheat-light" aria-hidden />
            Prefer to talk? Call <span className="font-semibold text-cream">{PRIMARY_PHONE.display}</span>
          </a>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-4 border-t border-cream/15 pt-8">
            {STATS.map((s) => (
              <div key={s.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-xs leading-snug text-cream/70 sm:text-sm">{s.label}</dt>
                <dd className="font-serif text-3xl font-bold lining-nums text-wheat-light sm:text-4xl">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:150ms]">
          <div aria-hidden className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-wheat-light/50 via-wheat/10 to-transparent blur-sm" />
          <div className="relative rounded-[2rem] border border-wheat/40 bg-cream p-8 text-center text-ink shadow-2xl shadow-black/30">
            <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-forest px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-wheat-light">
              <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
              {COMPANY.estLabel}
            </span>
            <div className="mx-auto mt-4 w-fit animate-float rounded-full bg-gradient-to-br from-wheat-light to-wheat p-1.5 shadow-xl shadow-forest/25">
              <Logo size={200} ringClassName="ring-4 ring-cream" preload />
            </div>
            <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.25em] text-wheat">Official Company Emblem</p>
            <p className="mt-2 font-serif text-2xl font-bold text-forest">{COMPANY.name}</p>
            <p className="text-sm font-medium text-ink/60">Private Limited • {COMPANY.estLabel}</p>
            <p className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-forest/5 px-4 py-3 text-sm font-medium text-forest">
              <MapPin className="h-4 w-4 shrink-0 text-wheat" aria-hidden />
              {COMPANY.address.full}
            </p>
            <ul className="mt-5 flex flex-wrap justify-center gap-2" aria-label="Core products in Nepali">
              {livestock.map((p) => (
                <li key={p.slug} lang="ne" className="rounded-full border border-forest/15 bg-white px-3 py-1 font-nepali text-xs font-medium text-forest">
                  {p.nepali}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <svg aria-hidden viewBox="0 0 1440 60" preserveAspectRatio="none" className="block h-10 w-full text-cream sm:h-14">
        <path fill="currentColor" d="M0 60V30C240 0 480 0 720 22s480 38 720 8v30z" />
      </svg>
    </section>
  );
}
