"use client";

import { ArrowRight, Pause, Play, Recycle } from "lucide-react";
import {
  useEffect,
  useId,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { FARMING_LOOP } from "@/content/operations";
import { cn } from "@/lib/cn";

/** How long each stage stays open while the loop plays on its own. */
const STAGE_MS = 6000;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** True when the visitor asked their system for less motion. */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

/**
 * Interactive explainer of the closed-loop integrated farming model.
 *
 * Once the section scrolls into view it steps through the stages on its own
 * (1 → 2 → 3 → 4 → 1 …). A progress bar on the active card shows the time
 * left, and its animation ending is what advances the loop, so pausing the
 * bar pauses the loop with no timers to keep in sync. It pauses while the
 * section is off screen or under the pointer or keyboard focus, stops when
 * the visitor picks a stage themselves, and never starts for visitors who
 * prefer reduced motion. The Pause/Play button satisfies WCAG 2.2.2.
 */
export default function FarmingLoop() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const id = useId();
  const step = FARMING_LOOP[active];
  const StepIcon = step.icon;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      {
        threshold: 0.35,
      },
    );
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  const autoplay = playing && !reducedMotion;
  const running = autoplay && inView && !hovered && !focused;

  const choose = (index: number) => {
    setActive(index);
    setPlaying(false);
  };
  const advance = () =>
    setActive((current) => (current + 1) % FARMING_LOOP.length);

  return (
    <div
      ref={rootRef}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-forest-dark via-forest to-forest-light p-6 text-cream shadow-2xl shadow-forest/20 sm:p-10 lg:p-12"
    >
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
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
            Our animals, ponds and fields work as one system. Follow each stage
            to see how it feeds the next.
          </p>
        </div>
        {!reducedMotion && (
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-cream/25 px-4 py-2 text-sm font-semibold text-cream/85 transition hover:border-wheat-light hover:text-cream sm:self-auto"
          >
            {playing ? (
              <>
                <Pause className="h-4 w-4" aria-hidden /> Pause tour
              </>
            ) : (
              <>
                <Play className="h-4 w-4" aria-hidden /> Play tour
              </>
            )}
          </button>
        )}
      </div>

      <div
        role="tablist"
        aria-label="Farming loop stages"
        className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
      >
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
                onClick={() => choose(i)}
                className={cn(
                  "relative flex h-full w-full flex-col items-start overflow-hidden rounded-2xl border p-5 text-left transition duration-300",
                  selected
                    ? "border-wheat-light bg-white/15 shadow-lg shadow-black/20"
                    : "border-cream/15 bg-white/5 hover:border-wheat-light/50 hover:bg-white/10",
                )}
              >
                <span className="flex w-full items-center justify-between">
                  <span
                    className={cn(
                      "inline-flex h-9 w-9 items-center justify-center rounded-full font-bold transition",
                      selected
                        ? "bg-wheat text-forest-dark"
                        : "bg-cream/15 text-cream",
                    )}
                  >
                    {i + 1}
                  </span>
                  <Icon
                    className={cn(
                      "h-5 w-5",
                      selected ? "text-wheat-light" : "text-cream/50",
                    )}
                    aria-hidden
                  />
                </span>
                <span className="mt-4 font-semibold">{s.title}</span>
                <span
                  lang="ne"
                  className="font-nepali text-sm text-wheat-light"
                >
                  {s.nepali}
                </span>
                <span className="mt-2 text-sm leading-relaxed text-cream/70">
                  {s.text}
                </span>
                {selected && autoplay && (
                  <span
                    key={active}
                    aria-hidden
                    onAnimationEnd={advance}
                    className="absolute inset-x-0 bottom-0 h-1 origin-left bg-wheat-light"
                    style={{
                      animation: `stage-progress ${STAGE_MS}ms linear forwards`,
                      animationPlayState: running ? "running" : "paused",
                    }}
                  />
                )}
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
        aria-live={autoplay ? "off" : "polite"}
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
            onClick={() => choose((active + 1) % FARMING_LOOP.length)}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-wheat-light underline decoration-wheat/50 underline-offset-4 hover:text-cream"
          >
            {active === FARMING_LOOP.length - 1 ? (
              <>
                <Recycle className="h-4 w-4" aria-hidden /> Back to the start of
                the loop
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
