import { MapPin, Phone } from "lucide-react";
import Logo from "@/components/Logo";
import { WhatsAppIcon } from "@/components/icons";
import { COMMODITIES, REGISTERED_OPERATIONS } from "@/data/commodities";
import {
  NAV_LINKS,
  PHONES,
  PRIMARY_WHATSAPP,
  SITE,
  telHref,
  whatsappHref,
} from "@/data/site";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-dark text-cream/80">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-wheat/10 blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1fr_1fr]">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-4">
              <Logo size={64} />
              <div>
                <p className="font-serif text-xl font-bold text-cream">Enlighten Agro</p>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-wheat-light">
                  &amp; Livestock Pvt. Ltd.
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              A private limited agro &amp; livestock company established in{" "}
              {SITE.established} in Mahagadhimai, Bara, registered for{" "}
              {REGISTERED_OPERATIONS.length} operations spanning paddy, poultry,
              livestock, mixed farming, vegetables, melons and tuber crops.
            </p>
            <span className="mt-5 inline-flex items-center rounded-full border border-wheat/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-wheat-light">
              {SITE.estLabel}
            </span>
          </div>

          {/* Quick links */}
          <nav aria-label="Footer">
            <h3 className="font-serif text-base font-bold text-cream">Quick Links</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="transition hover:text-wheat-light">
                    {l.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#top" className="transition hover:text-wheat-light">
                  Back to top
                </a>
              </li>
            </ul>
          </nav>

          {/* Commodities */}
          <div>
            <h3 className="font-serif text-base font-bold text-cream">Commodities</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMMODITIES.map((c) => (
                <li key={c.id}>
                  {c.name}{" "}
                  <span lang="ne" className="font-nepali text-cream/50">
                    · {c.nepali}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-serif text-base font-bold text-cream">Get in Touch</h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-wheat-light" aria-hidden />
                <span>{SITE.address.full}</span>
              </li>
              {PHONES.map((p) => (
                <li key={p.e164}>
                  <a
                    href={telHref(p)}
                    className="flex items-start gap-2.5 transition hover:text-wheat-light"
                  >
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-wheat-light" aria-hidden />
                    <span>
                      {p.display}
                      {p.person && (
                        <span className="block text-xs text-cream/50">{p.person}</span>
                      )}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={whatsappHref(PRIMARY_WHATSAPP)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 transition hover:text-wheat-light"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                  WhatsApp us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-cream/10 pt-6 text-xs text-cream/50 sm:flex-row">
          <p>
            © {SITE.established} {SITE.name} All rights reserved.
          </p>
          <p>
            {SITE.address.line}, {SITE.address.district} • {SITE.estLabel}
          </p>
        </div>
      </div>
    </footer>
  );
}
