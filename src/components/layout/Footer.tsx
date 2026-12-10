import { ArrowRight, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import Logo from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/brand/icons";
import { Container } from "@/components/ui/Section";
import { COMPANY, PHONES, PRIMARY_WHATSAPP } from "@/content/company";
import { REGISTERED_OPERATIONS } from "@/content/operations";
import { PRODUCTS } from "@/content/products";
import { MAP_LINK, telHref, whatsappHref } from "@/lib/contact";
import { inquiryHref, ROUTES } from "@/lib/routes";

const COMPANY_LINKS = [
  { href: ROUTES.about, label: "About Us" },
  { href: ROUTES.operations, label: "Agro Operations" },
  { href: ROUTES.wholesale, label: "Wholesale & Bulk Orders" },
  { href: ROUTES.contact, label: "Contact" },
  { href: ROUTES.privacy, label: "Privacy Notice" },
  { href: ROUTES.credits, label: "Photo Credits" },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-dark text-cream/80">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-wheat/10 blur-3xl"
      />

      {/* CTA strip */}
      <Container className="relative">
        <div className="flex flex-col items-start justify-between gap-6 border-b border-cream/10 py-12 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-2xl font-bold text-cream sm:text-3xl">
              Ready to order fresh from the farm?
            </p>
            <p className="mt-2 text-cream/70">
              Ask for today&apos;s rate on fish, poultry, goats, swine or seasonal crops.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={inquiryHref()}
              className="inline-flex items-center gap-2 rounded-full bg-wheat px-6 py-3 font-semibold text-forest-dark transition hover:-translate-y-0.5 hover:bg-wheat-light"
            >
              Request a Quote <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href={whatsappHref(PRIMARY_WHATSAPP)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-cream/25 px-6 py-3 font-semibold text-cream transition hover:border-wheat-light"
            >
              <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> WhatsApp
            </a>
          </div>
        </div>
      </Container>

      <Container className="relative pb-24 pt-14 md:pb-10">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.2fr]">
          <div>
            <Link href={ROUTES.home} className="flex items-center gap-4">
              <Logo size={64} decorative />
              <span>
                <span className="block font-serif text-xl font-bold text-cream">{COMPANY.shortName}</span>
                <span className="block text-xs font-semibold uppercase tracking-[0.18em] text-wheat-light">
                  &amp; Livestock Pvt. Ltd.
                </span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed">
              A private limited agro &amp; livestock company established in {COMPANY.established} in
              Mahagadhimai, Bara, registered for {REGISTERED_OPERATIONS.length} agricultural and
              livestock operations.
            </p>
            <span className="mt-5 inline-flex rounded-full border border-wheat/40 px-3 py-1 text-xs font-bold uppercase tracking-wider text-wheat-light">
              {COMPANY.estLabel}
            </span>
          </div>

          <nav aria-label="Company">
            <h2 className="font-serif text-base font-bold text-cream">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COMPANY_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition hover:text-wheat-light">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Products">
            <h2 className="font-serif text-base font-bold text-cream">Products</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PRODUCTS.map((p) => (
                <li key={p.slug}>
                  <Link href={ROUTES.product(p.slug)} className="transition hover:text-wheat-light">
                    {p.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-serif text-base font-bold text-cream">Get in Touch</h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={MAP_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-2.5 transition hover:text-wheat-light"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-wheat-light" aria-hidden />
                  {COMPANY.address.full}
                </a>
              </li>
              {PHONES.map((p) => (
                <li key={p.e164}>
                  <a href={telHref(p)} className="flex items-start gap-2.5 transition hover:text-wheat-light">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-wheat-light" aria-hidden />
                    <span>
                      {p.display}
                      {p.person && <span className="block text-xs text-cream/50">{p.person}</span>}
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
            © {COMPANY.established} {COMPANY.legalName} All rights reserved.
          </p>
          <p>
            {COMPANY.address.line}, {COMPANY.address.district}, {COMPANY.address.country}
          </p>
        </div>
      </Container>
    </footer>
  );
}
