"use client";

import { ArrowRight, Recycle } from "lucide-react";
import { useId, useState } from "react";
import { FARMING_LOOP } from "@/content/operations";
import { cn } from "@/lib/cn";

/**
 * Interactive explainer of the closed-loop integrated farming model.
 * Select a step to read how it feeds the next one.
 */
export default function FarmingLoop() {
  const [active, setActive] = useState(0);
  const id = useId();
  const step = FARMING_LOOP[active];
  const StepIcon = step.icon;

  return (
    <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-dark via-forest to-forest-light p-6 text-cream shadow-2xl shadow-forest/20 sm:p-10 lg:p-12">
      <div className="max-w-2xl">
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-wheat-light">
          Integrated Farming Model •{" "}
          <span lang="ne" className="font-nepali normal-case tracking-normal">
            मिश्रित खेती
          </span>
        </p>
        <h2 className="mt-3 font-serif text-2xl font-bold text-balance sm:text-3xl">
          How livestock manure enriches our crops
        </h2>
        <p className="mt-3 text-cream/75">
          Our animals, ponds and fields work as one system. Select each stage to see how it feeds
          the next.
        </p>
      </div>

      <div role="tablist" aria-label="Farming loop stages" className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {FARMING_LOOP.map((s, i) => {
          const Icon = s.icon;
          const selected = i === active;
          return (
            <div key={s.title} className="relative">
              <button
                type="button"
                role="tab"
                id={`${id}-tab-${i}`}
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                onClick={() => setActive(i)}
                className={cn(
                  "flex h-full w-full flex-col items-start rounded-2xl border p-5 text-left transition duration-300",
                  selected
                    ? "border-wheat-light bg-white/15 shadow-lg shadow-black/20"
                    : "border-cream/15 bg-white/5 hover:border-wheat-light/50 hover:bg-white/10",
                )}
              >
                <span className="flex w-full items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 items-center justify-center rounded-full font-bold transition",
                      selected ? "bg-wheat text-forest-dark" : "bg-cream/15 text-cream",
                    )}
                  >
                    {i + 1}
                  </span>
                  <Icon className={cn("h-5 w-5", selected ? "text-wheat-light" : "text-cream/50")} aria-hidden />
                </span>
                <span className="mt-4 font-semibold">{s.title}</span>
                <span lang="ne" className="font-nepali text-sm text-wheat-light">
                  {s.nepali}
                </span>
                <span className="mt-2 text-sm leading-relaxed text-cream/70">{s.text}</span>
              </button>
              {i < FARMING_LOOP.length - 1 && (
                <ArrowRight
                  aria-hidden
                  className="absolute -right-3.5 top-1/2 z-10 hidden h-6 w-6 -translate-y-1/2 rounded-full bg-wheat p-1 text-forest-dark lg:block"
                />
              )}
            </div>
          );
        })}
      </div>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${active}`}
        aria-live="polite"
        className="mt-6 flex items-start gap-4 rounded-2xl border border-wheat/30 bg-forest-dark/40 p-5 sm:p-6"
      >
        <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-wheat text-forest-dark">
          <StepIcon className="h-5 w-5" aria-hidden />
        </span>
        <div key={active} className="animate-fade-up">
          <p className="font-semibold text-wheat-light">
            Stage {active + 1}: {step.title}
          </p>
          <p className="mt-1 leading-relaxed text-cream/85">{step.detail}</p>
          <button
            type="button"
            onClick={() => setActive((active + 1) % FARMING_LOOP.length)}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-wheat-light underline decoration-wheat/50 underline-offset-4 hover:text-cream"
          >
            {active === FARMING_LOOP.length - 1 ? (
              <>
                <Recycle className="h-4 w-4" aria-hidden /> Back to the start of the loop
              </>
            ) : (
              <>
                Next stage <ArrowRight className="h-4 w-4" aria-hidden />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
