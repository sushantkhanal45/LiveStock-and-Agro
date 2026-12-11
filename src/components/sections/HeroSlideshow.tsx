"use client";

import { ArrowUpRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** One full-screen photo. Plain data, so the Server Component can pass it. */
export interface HeroSlide {
  slug: string;
  name: string;
  nepali: string;
  href: string;
  image: string;
  alt: string;
  /** CSS object-position: keeps the subject in frame on narrow (portrait) screens. */
  focus: string;
}

/** How long each photo stays on screen. */
const SLIDE_MS = 6500;
/** Crossfade length. */
const FADE_MS = 1800;
/** Slow zoom length: covers the photo's whole time on screen, fade-out included. */
const ZOOM_MS = SLIDE_MS + FADE_MS * 2;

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

/**
 * Full-screen cinematic hero: farm photos crossfade behind the headline with
 * a slow zoom. The active indicator's fill animation ending is what advances
 * the slide, so pausing it pauses the show with no timer to drift. Hover does
 * not pause; the Pause button does (WCAG 2.2.2). Photos load one slide ahead,
 * and visitors who prefer reduced motion get a still photo they can change
 * with the indicators.
 *
 * Smoothness rules:
 * - True crossfade: the outgoing photo stays fully opaque underneath while the
 *   incoming one fades in on top, so the dark background never shows through.
 * - Each photo's zoom is a keyframe animation that keeps running through its
 *   fade-out instead of snapping back; alternate photos zoom in and out,
 *   centred on their subject.
 * - A photo only fades in once it has loaded, so a slow network never makes
 *   it pop in; until then the previous photo stays up.
 */
export default function HeroSlideshow({ slides, children }: { slides: HeroSlide[]; children: ReactNode }) {
  const [{ index, previous, seen }, setState] = useState(() => ({
    index: 0,
    previous: -1,
    // Photos stay mounted once requested (current + one ahead), so a loaded
    // photo is never re-created and can always fade rather than pop.
    seen: new Set([0, 1 % slides.length]) as ReadonlySet<number>,
  }));
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set());
  const [paused, setPaused] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  const autoplay = !reducedMotion;
  const playing = autoplay && !paused;
  const slide = slides[index];
  const upcoming = (index + 1) % slides.length;
  // Catches photos that finished loading before React attached onLoad.
  const checkLoaded = (i: number) => (img: HTMLImageElement | null) => {
    if (img?.complete && img.naturalWidth > 0) markLoaded(i);
  };

  const go = (i: number) =>
    setState((s) =>
      i === s.index
        ? s
        : { index: i, previous: s.index, seen: new Set(s.seen).add(i).add((i + 1) % slides.length) },
    );
  const markLoaded = (i: number) => setLoaded((l) => (l.has(i) ? l : new Set(l).add(i)));

  return (
    <section className="relative isolate flex min-h-[calc(100svh-4.5rem)] flex-col overflow-hidden bg-forest-dark text-cream md:min-h-[calc(100svh-6.75rem)]">
      {/* Photos */}
      <div className="absolute inset-0 -z-20">
        {slides.map((s, i) =>
          seen.has(i) ? (
            <Image
              key={s.slug}
              src={s.image}
              alt={i === index ? s.alt : ""}
              aria-hidden={i !== index}
              fill
              sizes="100vw"
              preload={i === 0}
              ref={checkLoaded(i)}
              onLoad={() => markLoaded(i)}
              style={{
                objectPosition: s.focus,
                transformOrigin: s.focus,
                // Active photo on top; the one it replaces stays opaque beneath it.
                zIndex: i === index ? 2 : i === previous ? 1 : 0,
                // The first photo is visible at once (it is server-rendered); later ones wait for their pixels.
                opacity: i === index ? (i === 0 && previous === -1) || loaded.has(i) ? 1 : 0 : i === previous ? 1 : 0,
                transition: i === index ? `opacity ${FADE_MS}ms cubic-bezier(0.4, 0, 0.2, 1)` : "none",
                animation:
                  i === index || i === previous
                    ? `${i % 2 === 0 ? "ken-burns-in" : "ken-burns-out"} ${ZOOM_MS}ms linear both`
                    : undefined,
                willChange: i === index || i === previous ? "opacity, transform" : undefined,
              }}
              className="object-cover"
            />
          ) : null,
        )}
      </div>

      {/* Shade: brand-green tint, a soft pool of dark behind the text, and a deep fade at the foot. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-forest-dark/45" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_55%_at_50%_48%,rgba(14,51,21,0.55),transparent)]" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-forest-dark via-forest-dark/60 to-transparent" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-1/4 bg-gradient-to-b from-forest-dark/60 to-transparent" />

      <div className="flex flex-1 items-center">{children}</div>

      {/* Footer bar: what is showing, slide indicators, pause. */}
      <div className="mx-auto flex w-full max-w-7xl items-end justify-between gap-4 px-4 pb-[calc(4.75rem+env(safe-area-inset-bottom))] sm:px-6 md:pb-8 lg:px-8">
        {/* Phones: bottom padding clears the fixed Call / WhatsApp dock. */}
        <Link
          key={index}
          href={slide.href}
          className="group animate-fade-up min-w-0 rounded-xl py-1 pr-2 text-left"
        >
          <span className="block text-[11px] font-semibold uppercase tracking-[0.25em] text-cream/60">Now showing</span>
          <span className="mt-1 flex items-baseline gap-2">
            <span className="truncate font-serif text-lg font-semibold text-cream transition group-hover:text-wheat-light sm:text-xl">
              {slide.name}
            </span>
            <span lang="ne" className="hidden font-nepali text-sm text-wheat-light sm:inline">
              {slide.nepali}
            </span>
            <ArrowUpRight className="h-4 w-4 shrink-0 self-center text-wheat-light transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </span>
        </Link>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-3">
          <div className="flex" role="group" aria-label="Choose a photo">
            {slides.map((s, i) => (
              <button
                key={s.slug}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show ${s.name}`}
                aria-pressed={i === index}
                className="group px-[3px] py-3 sm:px-1.5"
              >
                <span
                  className={cn(
                    "block h-[3px] overflow-hidden rounded-full bg-cream/30 transition-all duration-500 group-hover:bg-cream/60",
                    i === index ? "w-7 sm:w-14" : "w-2.5 sm:w-6",
                  )}
                >
                  {i === index && (
                    <span
                      key={`${index}-${playing}`}
                      onAnimationEnd={playing ? () => go(upcoming) : undefined}
                      className="block h-full origin-left bg-wheat-light"
                      style={playing ? { animation: `stage-progress ${SLIDE_MS}ms linear forwards` } : undefined}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          {autoplay && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play photo slideshow" : "Pause photo slideshow"}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-cream/30 text-cream/85 backdrop-blur transition hover:border-wheat-light hover:text-wheat-light"
            >
              {paused ? <Play className="h-3.5 w-3.5" aria-hidden /> : <Pause className="h-3.5 w-3.5" aria-hidden />}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
