import { Plus } from "lucide-react";
import type { Faq } from "@/content/faqs";

/**
 * Accessible accordion built on native <details>, with no JavaScript. The
 * shared `name` makes it exclusive: opening one question closes the others
 * (browsers without support simply allow several open).
 */
export default function FaqList({ faqs, name = "faq" }: { faqs: Faq[]; name?: string }) {
  return (
    <div className="divide-y divide-forest/10 overflow-hidden rounded-3xl border border-forest/10 bg-white">
      {faqs.map((f, i) => (
        <details key={f.q} name={name} className="group" open={i === 0}>
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left font-semibold text-forest transition hover:bg-cream/60 sm:px-8">
            {f.q}
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-forest/5 text-forest transition group-open:rotate-45 group-open:bg-forest group-open:text-wheat-light">
              <Plus className="h-4 w-4" aria-hidden />
            </span>
          </summary>
          <p className="px-6 pb-6 leading-relaxed text-ink/70 sm:px-8">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
