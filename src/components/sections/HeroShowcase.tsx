"use client";

import { ArrowUpRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { createContext, useContext, useState, useSyncExternalStore, type ReactNode } from "react";
import Logo from "@/components/brand/Logo";
import { cn } from "@/lib/cn";

/** One product the hero cycles through. Plain data, so a Server Component can pass it. */
export interface HeroSlide {
  slug: string;
  /** Word shown in the headline, e.g. "goats" */
  word: string;
  name: string;
  nepali: string;
  href: string;
  image: string;
  thumb: string;
  alt: string;
}

/** How long each product stays on screen. */
const SLIDE_MS = 3800;

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

interface RotationState {
  slides: HeroSlide[];
  index: number;
  /** Slides whose photo has been requested; the next one is fetched ahead. */
  seen: ReadonlySet<number>;
  autoplay: boolean;
  playing: boolean;
  go: (index: number) => void;
  next: () => void;
  togglePlaying: () => void;
}

const RotationContext = createContext<RotationState | null>(null);

function useRotation() {
  const value = useContext(RotationContext);
  if (!value) throw new Error("Hero rotation parts must sit inside <HeroRotation>.");
  return value;
}

/**
 * Shares one rotation between the headline word and the photo showcase, so
 * "Farm-fresh goats" always sits beside the goat photo. The showcase's
 * progress bar finishing is what advances the slide (see HeroShowcase), so
 * there is no separate timer to drift. Hover does not pause it; the Pause
 * button does (WCAG 2.2.2), and visitors who prefer reduced motion get a
 * still hero they can browse with the thumbnails.
 */
export function HeroRotation({ slides, children }: { slides: HeroSlide[]; children: ReactNode }) {
  const [{ index, seen }, setState] = useState(() => ({
    index: 0,
    seen: new Set([0]) as ReadonlySet<number>,
  }));
  const [playing, setPlaying] = useState(true);
  const reducedMotion = usePrefersReducedMotion();

  const go = (i: number) => setState((s) => ({ index: i, seen: new Set(s.seen).add(i) }));

  const value: RotationState = {
    slides,
    index,
    seen,
    autoplay: !reducedMotion,
    playing: playing && !reducedMotion,
    go,
    next: () => go((index + 1) % slides.length),
    togglePlaying: () => setPlaying((p) => !p),
  };

  return <RotationContext value={value}>{children}</RotationContext>;
}

/**
 * The changing word in the hero headline. Screen readers and search engines
 * get the full list from the headline's hidden text instead.
 */
export function RotatingWord({ className }: { className?: string }) {
  const { slides, index } = useRotation();
  return (
    <span aria-hidden className={cn("block overflow-hidden pb-[0.08em]", className)}>
      <span key={index} className="block animate-word-in whitespace-nowrap">
        {slides[index].word}
      </span>
    </span>
  );
}

/** Large product photo with caption, product thumbnails and a pause control. */
export function HeroShowcase({ badge }: { badge: { title: string; subtitle: string } }) {
  const { slides, index, seen, autoplay, playing, go, next, togglePlaying } = useRotation();
  const slide = slides[index];
  const upcoming = (index + 1) % slides.length;

  return (
    <div className="relative mx-auto w-full max-w-md lg:mr-0 lg:max-w-[29rem]">
      <div aria-hidden className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-wheat/20 blur-2xl" />

      <figure className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-wheat/30 bg-forest-dark shadow-2xl shadow-black/40 sm:aspect-[4/5]">
        {slides.map((s, i) =>
          seen.has(i) || i === upcoming ? (
            <Image
              key={s.slug}
              src={s.image}
              alt={i === index ? s.alt : ""}
              aria-hidden={i !== index}
              fill
              sizes="(min-width: 1024px) 34rem, 90vw"
              preload={i === 0}
              className={cn(
                "object-cover transition duration-[1200ms] ease-out",
                i === index ? "scale-100 opacity-100" : "scale-105 opacity-0",
              )}
            />
          ) : null,
        )}

        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-forest-dark via-forest-dark/10 to-transparent" />

        <div className="absolute left-3 top-3 flex items-center gap-2.5 rounded-2xl border border-white/20 bg-forest-dark/55 py-1.5 pl-1.5 pr-4 backdrop-blur-md sm:left-4 sm:top-4">
          <Logo size={40} decorative ringClassName="ring-2 ring-wheat/80" />
          <span className="leading-tight">
            <span className="block text-xs font-bold text-cream">{badge.title}</span>
            <span className="block text-[11px] text-cream/75">{badge.subtitle}</span>
          </span>
        </div>

        {autoplay && (
          <button
            type="button"
            onClick={togglePlaying}
            aria-label={playing ? "Pause product slideshow" : "Play product slideshow"}
            className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-forest-dark/55 text-cream backdrop-blur-md transition hover:border-wheat-light hover:text-wheat-light sm:right-4 sm:top-4"
          >
            {playing ? <Pause className="h-4 w-4" aria-hidden /> : <Play className="h-4 w-4" aria-hidden />}
          </button>
        )}

        <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-7">
          <div key={index} className="animate-fade-up">
            <p lang="ne" className="font-nepali text-sm font-medium text-wheat-light">
              {slide.nepali}
            </p>
            <div className="mt-0.5 flex items-end justify-between gap-4">
              <p className="font-serif text-2xl font-bold text-cream sm:text-3xl">{slide.name}</p>
              <Link
                href={slide.href}
                className="group inline-flex shrink-0 items-center gap-1 rounded-full bg-cream px-4 py-2 text-sm font-semibold text-forest transition hover:bg-wheat-light"
              >
                View
                <span className="sr-only"> {slide.name}</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
              </Link>
            </div>
          </div>
        </figcaption>

        {autoplay && (
          <span aria-hidden className="absolute inset-x-0 bottom-0 h-1 bg-white/10">
            {playing && (
              <span
                key={index}
                onAnimationEnd={next}
                className="block h-full origin-left bg-wheat-light"
                style={{ animation: `stage-progress ${SLIDE_MS}ms linear forwards` }}
              />
            )}
          </span>
        )}
      </figure>

      <div className="mt-4 flex justify-center gap-2.5 sm:gap-3" role="group" aria-label="Choose a product">
        {slides.map((s, i) => (
          <button
            key={s.slug}
            type="button"
            onClick={() => go(i)}
            aria-pressed={i === index}
            aria-label={`Show ${s.name}`}
            className={cn(
              "relative h-12 w-12 overflow-hidden rounded-full ring-2 ring-offset-2 ring-offset-forest-dark transition duration-300 sm:h-14 sm:w-14",
              i === index ? "scale-110 ring-wheat-light" : "opacity-70 ring-cream/20 hover:opacity-100 hover:ring-cream/50",
            )}
          >
            <Image src={s.thumb} alt="" fill sizes="56px" className="object-cover" />
          </button>
        ))}
      </div>
    </div>
  );
}
