import Link from "next/link";
import { REGISTERED_OPERATIONS } from "@/content/operations";
import { getProduct } from "@/content/products";
import { cn } from "@/lib/cn";
import { ROUTES } from "@/lib/routes";

/** Bilingual grid of the six officially registered operations. */
export default function OperationsGrid({ className, showLinks = true }: { className?: string; showLinks?: boolean }) {
  return (
    <ol className={cn("grid gap-4 sm:grid-cols-2 lg:grid-cols-3", className)}>
      {REGISTERED_OPERATIONS.map((op, i) => {
        const Icon = op.icon;
        return (
          <li
            key={op.english}
            className="reveal group relative flex flex-col rounded-2xl border border-forest/10 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-wheat/60 hover:shadow-lg hover:shadow-forest/10"
          >
            <span aria-hidden className="absolute right-5 top-4 font-serif text-4xl font-bold lining-nums text-forest/8 transition group-hover:text-wheat/30">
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
            {showLinks && op.products.length > 0 && (
              <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
                {op.products.map((slug) => {
                  const p = getProduct(slug);
                  return p ? (
                    <li key={slug}>
                      <Link
                        href={ROUTES.product(slug)}
                        className="inline-block rounded-full border border-forest/15 bg-cream px-2.5 py-1 text-xs font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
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
