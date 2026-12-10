import { ExternalLink, MapPin, Phone, UserRound } from "lucide-react";
import { WhatsAppIcon } from "@/components/brand/icons";
import { COMPANY, PHONES, PRIMARY_WHATSAPP } from "@/content/company";
import { MAP_EMBED_SRC, MAP_LINK, telHref, whatsappHref } from "@/lib/contact";

/** Click-to-call cards, WhatsApp button and the map location card. */
export default function ContactChannels() {
  return (
    <div className="space-y-5">
      {PHONES.map((p) => (
        <a
          key={p.e164}
          href={telHref(p)}
          className="group flex items-center gap-4 rounded-2xl border border-forest/10 bg-cream p-5 transition hover:-translate-y-0.5 hover:border-wheat/60 hover:bg-white hover:shadow-lg hover:shadow-forest/10"
        >
          <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-wheat-light transition group-hover:scale-105">
            {p.person ? <UserRound className="h-5 w-5" aria-hidden /> : <Phone className="h-5 w-5" aria-hidden />}
          </span>
          <span className="min-w-0">
            <span className="block text-xs font-semibold uppercase tracking-wider text-wheat">{p.label}</span>
            <span className="block text-lg font-bold tabular-nums text-forest">{p.display}</span>
            {p.person && <span className="block text-sm text-ink/70">{p.person}</span>}
          </span>
          <Phone className="ml-auto h-5 w-5 shrink-0 text-forest/30 transition group-hover:text-forest" aria-hidden />
        </a>
      ))}

      <a
        href={whatsappHref(PRIMARY_WHATSAPP, `Namaste! I'd like to inquire about ${COMPANY.shortName} products.`)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-5 py-4 font-semibold text-white shadow-lg shadow-[#25D366]/25 transition hover:-translate-y-0.5 hover:brightness-95"
      >
        <WhatsAppIcon className="h-6 w-6" /> Chat on WhatsApp
      </a>

      <div className="overflow-hidden rounded-2xl border border-forest/10 bg-cream">
        <div className="aspect-[4/3] w-full bg-forest/5">
          <iframe
            title={`Map showing ${COMPANY.address.full}`}
            src={MAP_EMBED_SRC}
            className="h-full w-full border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
          />
        </div>
        <div className="flex items-start gap-3 p-5">
          <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-wheat" aria-hidden />
          <address className="min-w-0 not-italic">
            <span className="block font-semibold text-forest">{COMPANY.address.line}</span>
            <span className="block text-sm text-ink/60">
              {COMPANY.address.municipality}, {COMPANY.address.district}, {COMPANY.address.country}
            </span>
            <a
              href={MAP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-forest underline decoration-wheat decoration-2 underline-offset-4 hover:text-forest-dark"
            >
              Get directions <ExternalLink className="h-3.5 w-3.5" aria-hidden />
            </a>
          </address>
        </div>
      </div>
    </div>
  );
}
