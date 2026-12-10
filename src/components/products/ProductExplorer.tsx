"use client";

import { Search, X } from "lucide-react";
import { useId, useMemo, useState } from "react";
import ProductCard from "@/components/products/ProductCard";
import { CATEGORY_META, PRODUCTS, type ProductCategory } from "@/content/products";
import { cn } from "@/lib/cn";

type Filter = "all" | ProductCategory;

const FILTERS: { id: Filter; label: string }[] = [
  { id: "all", label: "All Products" },
  { id: "livestock", label: CATEGORY_META.livestock.label },
  { id: "crops", label: CATEGORY_META.crops.label },
];

/** Product grid with category tabs and instant search (English or Nepali). */
export default function ProductExplorer() {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const id = useId();

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      if (filter !== "all" && p.category !== filter) return false;
      if (!q) return true;
      return [p.name, p.localName ?? "", p.nepali, p.summary, ...p.idealFor]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }, [filter, query]);

  const count = (f: Filter) => (f === "all" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === f).length);

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div
          role="tablist"
          aria-label="Filter by category"
          className="flex w-full gap-1 overflow-x-auto rounded-full border border-forest/10 bg-white p-1.5 shadow-sm lg:w-fit"
        >
          {FILTERS.map((f) => {
            const selected = filter === f.id;
            return (
              <button
                key={f.id}
                id={`${id}-tab-${f.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${id}-panel`}
                onClick={() => setFilter(f.id)}
                className={cn(
                  "flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition",
                  selected ? "bg-forest text-cream shadow-md shadow-forest/25" : "text-ink/70 hover:bg-forest/5 hover:text-forest",
                )}
              >
                {f.label}
                <span
                  className={cn(
                    "rounded-full px-2 py-0.5 text-[11px] font-bold",
                    selected ? "bg-wheat text-forest-dark" : "bg-forest/8 text-forest/70",
                  )}
                >
                  {count(f.id)}
                </span>
              </button>
            );
          })}
        </div>

        <label className="relative block w-full lg:w-80">
          <span className="sr-only">Search products</span>
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink/40" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search e.g. fish, बाख्रा, hotels…"
            className="w-full rounded-full border border-forest/15 bg-white py-3 pl-11 pr-10 text-sm shadow-sm placeholder:text-ink/40 focus:border-forest focus:outline-none focus:ring-4 focus:ring-forest/10"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-ink/50 hover:bg-forest/5 hover:text-forest"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </label>
      </div>

      <p className="sr-only" aria-live="polite">
        {visible.length} products shown
      </p>

      <div
        id={`${id}-panel`}
        role="tabpanel"
        aria-labelledby={`${id}-tab-${filter}`}
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
      >
        {visible.map((p, i) => (
          <div key={p.slug} className="animate-fade-up" style={{ animationDelay: `${i * 50}ms` }}>
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      {visible.length === 0 && (
        <div className="mt-10 rounded-3xl border border-dashed border-forest/20 bg-white p-10 text-center">
          <p className="font-serif text-xl font-bold text-forest">No products match “{query}”.</p>
          <p className="mt-2 text-sm text-ink/60">Try another word, or ask us directly — we may still be able to help.</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter("all");
            }}
            className="mt-5 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream"
          >
            Show all products
          </button>
        </div>
      )}
    </div>
  );
}
