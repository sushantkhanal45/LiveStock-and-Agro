import { ArrowUpRight, Check } from "lucide-react";
import Link from "next/link";
import ProductMedia from "@/components/products/ProductMedia";
import { CATEGORY_META, type Product } from "@/content/products";
import { cn } from "@/lib/cn";
import { inquiryHref, ROUTES } from "@/lib/routes";

interface ProductCardProps {
  product: Product;
  /** Show the highlight checklist (off for compact grids) */
  showHighlights?: boolean;
  className?: string;
}

export default function ProductCard({ product, showHighlights = true, className }: ProductCardProps) {
  const href = ROUTES.product(product.slug);

  return (
    <article
      className={cn(
        "group relative flex h-full flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-wheat/60 hover:shadow-xl hover:shadow-forest/10",
        className,
      )}
    >
      <ProductMedia product={product} className="aspect-[16/10]" />

      <span className="absolute left-4 top-4 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-forest shadow-sm backdrop-blur">
        {CATEGORY_META[product.category].shortLabel}
      </span>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-serif text-xl font-bold text-forest">
          {/* Stretched link makes the whole card clickable */}
          <Link href={href} className="after:absolute after:inset-0 after:content-['']">
            {product.name}
          </Link>
          {product.localName && (
            <span className="ml-1.5 text-base font-semibold italic text-wheat">({product.localName})</span>
          )}
        </h3>
        <p lang="ne" className="mt-0.5 font-nepali text-sm font-semibold text-ink/55">
          {product.nepali}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-ink/75">{product.summary}</p>

        {showHighlights && (
          <ul className="mt-4 space-y-2 text-sm text-ink/80">
            {product.highlights.slice(0, 3).map((h) => (
              <li key={h} className="flex items-start gap-2">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-wheat" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
        )}

        <div className="relative z-10 mt-auto flex items-center gap-2 pt-6">
          <Link
            href={inquiryHref({ product: product.slug })}
            className="inline-flex flex-1 items-center justify-center rounded-xl bg-forest px-4 py-2.5 text-sm font-semibold text-cream transition hover:bg-forest-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wheat"
          >
            Inquire
          </Link>
          <Link
            href={href}
            aria-label={`View details for ${product.name}`}
            className="inline-flex items-center justify-center gap-1 rounded-xl border border-forest/15 px-4 py-2.5 text-sm font-semibold text-forest transition hover:border-forest hover:bg-forest/5"
          >
            Details
            <ArrowUpRight className="h-4 w-4 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  );
}
