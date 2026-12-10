"use client";

import { Check, MessageSquareText } from "lucide-react";
import { useId, useState } from "react";
import { useInquiry } from "@/components/InquiryContext";
import {
  COMMODITIES,
  COMMODITY_FILTERS,
  type Commodity,
  type CommodityFilter,
} from "@/data/commodities";

function CommodityCard({ item, index }: { item: Commodity; index: number }) {
  const { requestInquiry } = useInquiry();
  const Icon = item.icon;
  const isCore = item.category === "core";

  return (
    <article
      className="group relative flex h-full animate-fade-up flex-col overflow-hidden rounded-3xl border border-forest/10 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-wheat/60 hover:shadow-xl hover:shadow-forest/10"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      {/* Gold sheen on hover */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-wheat/0 blur-2xl transition duration-500 group-hover:bg-wheat/25"
      />

      <div className="flex items-start justify-between gap-3">
        <span
          className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl transition duration-300 group-hover:scale-110 group-hover:rotate-3 ${
            isCore
              ? "bg-forest text-wheat-light"
              : "bg-wheat/15 text-forest"
          }`}
        >
          <Icon className="h-7 w-7" aria-hidden />
        </span>
        <span
          className={`rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider ${
            isCore ? "bg-wheat/15 text-wheat" : "bg-forest/8 text-forest/70"
          }`}
        >
          {isCore ? "Livestock • Core" : "Crops"}
        </span>
      </div>

      <h3 className="mt-5 font-serif text-xl font-bold text-forest">
        {item.name}
        {item.localName && (
          <span className="ml-1.5 text-base font-semibold italic text-wheat">
            ({item.localName})
          </span>
        )}
      </h3>
      <p className="mt-0.5 font-nepali text-sm font-semibold text-ink/60" lang="ne">
        {item.nepali}
      </p>

      <p className="mt-3 text-sm leading-relaxed text-ink/75">{item.description}</p>

      <ul className="mt-4 space-y-2 text-sm text-ink/80">
        {item.highlights.map((h) => (
          <li key={h} className="flex items-start gap-2">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-wheat" aria-hidden />
            {h}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <button
          type="button"
          onClick={() => requestInquiry({ commodity: item.id })}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-forest/15 bg-cream px-4 py-3 text-sm font-semibold text-forest transition group-hover:border-forest group-hover:bg-forest group-hover:text-cream focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wheat"
          aria-label={`Inquire about ${item.name}`}
        >
          <MessageSquareText className="h-4 w-4" aria-hidden />
          Inquire About This Item
        </button>
      </div>
    </article>
  );
}

export default function CommodityGrid() {
  const [filter, setFilter] = useState<CommodityFilter["id"]>("all");
  const tabsId = useId();

  const visible =
    filter === "all" ? COMMODITIES : COMMODITIES.filter((c) => c.category === filter);

  const countFor = (id: CommodityFilter["id"]) =>
    id === "all" ? COMMODITIES.length : COMMODITIES.filter((c) => c.category === id).length;

  return (
    <section id="commodities" className="bg-field-pattern py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-wheat">
            Commodity hamro ma vako
          </p>
          <h2 className="mt-3 font-serif text-balance text-3xl font-bold text-forest sm:text-4xl lg:text-5xl">
            Our Commodities
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">
            Explore what we raise and grow at our Mahagadhimai farm. Pick any
            item to send a quick inquiry — we&apos;ll get back with today&apos;s
            availability and rates.
          </p>
        </div>

        {/* Filter tabs */}
        <div
          role="tablist"
          aria-label="Filter commodities"
          className="mx-auto mt-10 flex w-fit max-w-full gap-1 overflow-x-auto rounded-full border border-forest/10 bg-white p-1.5 shadow-sm"
        >
          {COMMODITY_FILTERS.map((f) => {
            const selected = filter === f.id;
            return (
              <button
                key={f.id}
                id={`${tabsId}-${f.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls={`${tabsId}-panel`}
                onClick={() => setFilter(f.id)}
                className={`flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition sm:px-5 ${
                  selected
                    ? "bg-forest text-cream shadow-md shadow-forest/25"
                    : "text-ink/70 hover:bg-forest/5 hover:text-forest"
                }`}
              >
                <span className="sm:hidden">{f.shortLabel}</span>
                <span className="hidden sm:inline">{f.label}</span>
                <span
                  className={`rounded-full px-2 py-0.5 text-[11px] font-bold ${
                    selected ? "bg-wheat text-forest-dark" : "bg-forest/8 text-forest/70"
                  }`}
                >
                  {countFor(f.id)}
                </span>
              </button>
            );
          })}
        </div>

        <div
          id={`${tabsId}-panel`}
          role="tabpanel"
          aria-labelledby={`${tabsId}-${filter}`}
          aria-live="polite"
          // Re-mount on filter change so the entrance animation replays.
          key={filter}
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {visible.map((item, i) => (
            <CommodityCard key={item.id} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
