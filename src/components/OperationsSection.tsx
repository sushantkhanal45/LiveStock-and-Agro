import { ArrowRight, Recycle } from "lucide-react";
import { FARMING_LOOP, REGISTERED_OPERATIONS } from "@/data/commodities";

export default function OperationsSection() {
  return (
    <section id="operations" className="relative overflow-hidden bg-white py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-wheat/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          {/* Heading */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-wheat">
              Registered Business Scope
            </p>
            <h2 className="mt-3 font-serif text-balance text-3xl font-bold leading-tight text-forest sm:text-4xl">
              <span lang="ne" className="font-nepali">
                व्यवसायका कारोबारहरु
              </span>
              <span className="mt-2 block text-2xl text-ink/80 sm:text-3xl">
                Our Agro Operations
              </span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/70">
              Enlighten Agro &amp; Livestock Pvt. Ltd. is registered to carry
              out six agricultural and livestock operations. Together they form
              a single integrated farm where nothing goes to waste.
            </p>
            <div className="mt-8 hidden rounded-2xl border border-wheat/40 bg-wheat/10 p-5 lg:block">
              <p className="flex items-center gap-2 font-semibold text-forest">
                <Recycle className="h-5 w-5 text-wheat" aria-hidden />
                Closed-loop mixed farming
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">
                Livestock manure feeds our fields and ponds; our fields feed
                our livestock. See how the loop works below.
              </p>
            </div>
          </div>

          {/* Bilingual operations grid */}
          <ol className="grid gap-4 sm:grid-cols-2">
            {REGISTERED_OPERATIONS.map((op, i) => {
              const Icon = op.icon;
              return (
                <li
                  key={op.english}
                  className="group relative rounded-2xl border border-forest/10 bg-cream p-6 transition duration-300 hover:-translate-y-1 hover:border-wheat/60 hover:bg-white hover:shadow-lg hover:shadow-forest/10"
                >
                  <span
                    aria-hidden
                    className="absolute right-5 top-4 font-serif text-4xl font-bold lining-nums text-forest/8 transition group-hover:text-wheat/30"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-forest text-wheat-light transition group-hover:scale-105">
                    <Icon className="h-6 w-6" aria-hidden />
                  </span>
                  <p lang="ne" className="mt-4 font-nepali text-lg font-bold text-forest">
                    {op.nepali}
                  </p>
                  <p className="text-sm font-semibold text-wheat">{op.english}</p>
                  <p className="mt-2 text-sm leading-relaxed text-ink/70">{op.description}</p>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Integrated farming loop */}
        <div className="mt-20 overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-dark via-forest to-forest-light p-8 text-cream shadow-2xl shadow-forest/20 sm:p-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-wheat-light">
              Integrated Farming Model • <span lang="ne" className="font-nepali normal-case tracking-normal">मिश्रित खेती</span>
            </p>
            <h3 className="mt-3 font-serif text-2xl font-bold sm:text-3xl">
              How livestock manure enriches our crops
            </h3>
            <p className="mt-3 text-cream/75">
              Our animals, ponds and fields work as one system. Manure from
              goats, swine and poultry is composted into organic fertiliser for
              paddy, vegetables and melons, while crop residues and fodder go
              back to the animals as feed.
            </p>
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {FARMING_LOOP.map((step, i) => (
              <li key={step.title} className="relative">
                <div className="h-full rounded-2xl border border-cream/15 bg-white/5 p-5 backdrop-blur transition hover:border-wheat-light/60 hover:bg-white/10">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-wheat font-bold text-forest-dark">
                    {i + 1}
                  </span>
                  <p className="mt-4 font-semibold">{step.title}</p>
                  <p lang="ne" className="font-nepali text-sm text-wheat-light">
                    {step.nepali}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-cream/70">{step.text}</p>
                </div>
                {i < FARMING_LOOP.length - 1 && (
                  <ArrowRight
                    aria-hidden
                    className="absolute -right-4 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rounded-full bg-wheat p-1 text-forest-dark lg:block"
                  />
                )}
              </li>
            ))}
          </ol>
          <p className="mt-6 flex items-center gap-2 text-sm text-cream/70">
            <Recycle className="h-4 w-4 text-wheat-light" aria-hidden />
            …and the cycle starts again — less waste, healthier soil, better produce.
          </p>
        </div>
      </div>
    </section>
  );
}
