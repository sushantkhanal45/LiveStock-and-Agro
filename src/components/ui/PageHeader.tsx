import { ChevronRight, Home } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { Container } from "@/components/ui/Section";
import JsonLd from "@/components/ui/JsonLd";
import { PAGE_BANNERS, type BannerKey } from "@/content/photos";
import { breadcrumbSchema } from "@/lib/schema";

export interface Crumb {
  name: string;
  path: string;
}

interface PageHeaderProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  /** Trail after "Home"; the last item is the current page */
  crumbs: Crumb[];
  /** Background photo, from PAGE_BANNERS in src/content/photos.ts */
  banner?: BannerKey;
  children?: ReactNode;
}

/** Dark banner used at the top of every inner page, with a background photo and breadcrumbs. */
export default function PageHeader({ eyebrow, title, description, crumbs, banner = "default", children }: PageHeaderProps) {
  const trail = [{ name: "Home", path: "/" }, ...crumbs];
  const photo = PAGE_BANNERS[banner];

  return (
    <header className="relative isolate overflow-hidden bg-forest-dark text-cream">
      {/* Decorative, so empty alt. Preloaded: it is the largest thing above the fold. */}
      <Image
        src={photo.src}
        alt=""
        fill
        sizes="100vw"
        preload
        className="-z-20 object-cover"
        style={{ objectPosition: photo.focus }}
      />
      {/* Shade: an even green tint (stronger on phones, where text spans the full width),
          deepest on the left behind the text, and a soft wheat glow top-right. */}
      <div aria-hidden className="absolute inset-0 -z-10 bg-forest-dark/75 sm:bg-forest-dark/60" />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-forest-dark/80 via-forest-dark/50 to-forest-dark/10"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 right-[-8%] -z-10 h-[26rem] w-[26rem] rounded-full bg-wheat/15 blur-[110px]"
      />
      <JsonLd data={breadcrumbSchema(trail)} />

      <Container className="py-14 sm:py-16 lg:py-20">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1.5 text-sm text-cream/70">
            {trail.map((c, i) => {
              const last = i === trail.length - 1;
              return (
                <li key={c.path} className="flex items-center gap-1.5">
                  {i > 0 && <ChevronRight className="h-3.5 w-3.5 text-cream/40" aria-hidden />}
                  {last ? (
                    <span aria-current="page" className="font-semibold text-wheat-light">
                      {c.name}
                    </span>
                  ) : (
                    <Link href={c.path} className="inline-flex items-center gap-1 transition hover:text-cream">
                      {i === 0 && <Home className="h-3.5 w-3.5" aria-hidden />}
                      {c.name}
                    </Link>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-8 max-w-3xl animate-fade-up">
          {eyebrow && (
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-wheat-light">{eyebrow}</p>
          )}
          <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-balance sm:text-5xl">
            {title}
          </h1>
          {description && (
            <p className="mt-5 text-base leading-relaxed text-pretty text-cream/80 sm:text-lg">{description}</p>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </Container>
    </header>
  );
}
