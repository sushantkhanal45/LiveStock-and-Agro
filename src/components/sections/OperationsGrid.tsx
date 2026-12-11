import Image from "next/image";
import Link from "next/link";
import { REGISTERED_OPERATIONS } from "@/content/operations";
import { getProduct } from "@/content/products";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";

interface OperationsGridProps {
  className?: string;
  showLinks?: boolean;
  /** Photo cards: each operation's photo as the card background, text on a green fade. */
  photos?: boolean;
}

/** Bilingual grid of the six officially registered operations. */
export default function OperationsGrid({ className, showLinks = true, photos = false }: OperationsGridProps) {
  return (
    <ol className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", photos && "gap-5", className)}>
      {REGISTERED_OPERATIONS.map((op, i) => {
        const Icon = op.icon;
        return (
          <li
            key={op.english}
            className={cn(
              "reveal group relative isolate flex flex-col overflow-hidden rounded-2xl border p-6 transition duration-300 hover:-translate-y-1",
              photos
                ? "min-h-[22rem] border-forest/20 bg-forest-dark text-cream shadow-lg shadow-forest/15 hover:border-wheat/70 hover:shadow-xl hover:shadow-forest/25"
                : "border-forest/10 bg-white hover:border-wheat/60 hover:shadow-lg hover:shadow-forest/10",
            )}
          >
            {photos && (
              <>
                <Image
                  src={op.photo}
                  alt=""
                  fill
                  loading="lazy"
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 50vw, 100vw"
                  className="-z-20 object-cover transition duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 -z-10 bg-gradient-to-t from-forest-dark from-35% via-forest-dark/75 via-60% to-forest-dark/10"
                />
              </>
            )}

            <span
              aria-hidden
              className={cn(
                "absolute right-5 top-4 font-serif text-4xl font-bold lining-nums transition",
                photos
                  ? "text-cream/70 [text-shadow:0_1px_12px_rgba(0,0,0,0.5)] group-hover:text-wheat-light"
                  : "text-forest/8 group-hover:text-wheat/30",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
            <span
              className={cn(
                "inline-flex h-12 w-12 items-center justify-center rounded-xl transition group-hover:scale-105",
                photos ? "bg-wheat text-forest-dark shadow-lg shadow-black/25" : "bg-forest text-wheat-light",
              )}
            >
              <Icon className="h-6 w-6" aria-hidden />
            </span>

            {/* On photo cards the text sits at the foot, leaving the photo visible above. */}
            <div className={cn(photos && "mt-auto pt-24")}>
              <p lang="ne" className={cn("mt-4 font-nepali text-lg font-bold", photos ? "text-cream" : "text-forest")}>
                {op.nepali}
              </p>
              <p className={cn("text-sm font-semibold", photos ? "text-wheat-light" : "text-wheat")}>{op.english}</p>
              <p className={cn("mt-2 text-sm leading-relaxed", photos ? "text-cream/80" : "text-ink/70")}>
                {op.description}
              </p>
            </div>
            {showLinks && op.products.length > 0 && (
              <ul className={cn("flex flex-wrap gap-1.5 pt-4", !photos && "mt-auto")}>
                {op.products.map((slug) => {
                  const p = getProduct(slug);
                  return p ? (
                    <li key={slug}>
                      <Link
                        href={ROUTES.product(slug)}
                        className={cn(
                          "inline-block rounded-full border px-2.5 py-1 text-xs font-semibold transition",
                          photos
                            ? "border-cream/25 bg-white/10 text-cream backdrop-blur hover:border-wheat-light hover:bg-wheat hover:text-forest-dark"
                            : "border-forest/15 bg-cream text-forest hover:border-forest hover:bg-forest hover:text-cream",
                        )}
                      >
                        {p.name}
                      </Link>
                    </li>
                  ) : null;
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ol>
  );
}
