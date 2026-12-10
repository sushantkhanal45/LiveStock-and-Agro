import { ArrowRight, BadgeCheck, HandCoins, MapPin, Sparkles } from "lucide-react";
import InquiryButton from "@/components/InquiryButton";
import Logo from "@/components/Logo";
import { COMMODITIES, REGISTERED_OPERATIONS } from "@/data/commodities";
import { SITE } from "@/data/site";

const coreCount = COMMODITIES.filter((c) => c.category === "core").length;

const STATS = [
  { value: `${coreCount}`, label: "Core livestock & fish lines" },
  { value: `${REGISTERED_OPERATIONS.length}`, label: "Registered agro operations" },
  { value: `${SITE.established}`, label: "Year established" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-gradient-to-br from-forest-dark via-forest to-forest-light text-cream"
    >
      {/* Wheat-gold glow accents */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-32 right-[-10%] -z-10 h-[34rem] w-[34rem] rounded-full bg-wheat/25 blur-[120px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-40 -left-24 -z-10 h-[28rem] w-[28rem] rounded-full bg-wheat-light/15 blur-[110px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:radial-gradient(#F9F8F3_1px,transparent_1px)] [background-size:26px_26px]"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 py-20 sm:px-6 md:py-24 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-28">
        {/* Copy */}
        <div className="animate-fade-up">
          <p className="inline-flex items-center gap-2 rounded-full border border-wheat/40 bg-white/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-wheat-light backdrop-blur">
            <Sparkles className="h-3.5 w-3.5" aria-hidden />
            {SITE.estLabel} • Bara, Nepal
          </p>

          <h1 className="mt-6 font-serif text-balance text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
            Sustainable livestock, aquaculture &amp;{" "}
            <span className="bg-gradient-to-r from-wheat-light to-wheat bg-clip-text text-transparent">
              integrated farming
            </span>{" "}
            in Mahagadhimai.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
            {SITE.name} raises healthy freshwater fish, local chicks, broiler
            poultry, goats and swine alongside paddy, vegetables and melons —
            one closed-loop farm serving wholesale traders, retailers and
            neighbouring farmers across Bara.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#commodities"
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-wheat px-7 py-3.5 font-semibold text-forest-dark shadow-lg shadow-black/20 transition hover:-translate-y-0.5 hover:bg-wheat-light focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wheat-light"
            >
              Explore Farm Products
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden />
            </a>
            <InquiryButton
              inquiryType="Wholesale / Bulk Order"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 bg-white/5 px-7 py-3.5 font-semibold text-cream backdrop-blur transition hover:-translate-y-0.5 hover:border-wheat-light hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wheat-light"
            >
              <HandCoins className="h-4 w-4 text-wheat-light" aria-hidden />
              Request Wholesale Rate
            </InquiryButton>
          </div>

          <dl className="mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-cream/15 pt-8">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-serif text-3xl font-bold lining-nums text-wheat-light sm:text-4xl">
                  {s.value}
                </dd>
                <dd className="mt-1 text-xs leading-snug text-cream/70 sm:text-sm">
                  {s.label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Emblem card */}
        <div className="relative mx-auto w-full max-w-md animate-fade-up [animation-delay:150ms]">
          <div
            aria-hidden
            className="absolute -inset-3 rounded-[2.25rem] bg-gradient-to-br from-wheat-light/50 via-wheat/10 to-transparent blur-sm"
          />
          <div className="relative rounded-[2rem] border border-wheat/40 bg-cream p-8 text-center text-ink shadow-2xl shadow-black/30">
            <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-forest px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-wheat-light">
              <BadgeCheck className="h-3.5 w-3.5" aria-hidden />
              {SITE.estLabel}
            </span>

            <div className="mx-auto mt-4 w-fit animate-float rounded-full bg-gradient-to-br from-wheat-light to-wheat p-1.5 shadow-xl shadow-forest/25">
              <Logo size={200} ringClassName="ring-4 ring-cream" preload />
            </div>

            <p className="mt-7 text-[11px] font-bold uppercase tracking-[0.25em] text-wheat">
              Official Company Emblem
            </p>
            <h2 className="mt-2 font-serif text-2xl font-bold text-forest">
              Enlighten Agro &amp; Livestock
            </h2>
            <p className="text-sm font-medium text-ink/60">Private Limited • {SITE.estLabel}</p>

            <div className="mt-5 flex items-center justify-center gap-2 rounded-xl bg-forest/5 px-4 py-3 text-sm text-forest">
              <MapPin className="h-4 w-4 shrink-0 text-wheat" aria-hidden />
              <span className="font-medium">{SITE.address.full}</span>
            </div>

            <ul className="mt-5 flex flex-wrap justify-center gap-2 font-nepali" aria-label="Core commodities">
              {COMMODITIES.filter((c) => c.category === "core").map((c) => (
                <li
                  key={c.id}
                  className="rounded-full border border-forest/15 bg-white px-3 py-1 text-xs font-medium text-forest"
                >
                  {c.nepali}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Curved divider into cream page */}
      <svg
        aria-hidden
        viewBox="0 0 1440 60"
        preserveAspectRatio="none"
        className="block h-10 w-full text-cream sm:h-14"
      >
        <path fill="currentColor" d="M0 60V30C240 0 480 0 720 22s480 38 720 8v30z" />
      </svg>
    </section>
  );
}
