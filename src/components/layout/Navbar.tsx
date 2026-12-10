"use client";

import { ArrowRight, ChevronDown, MapPin, Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Logo from "@/components/brand/Logo";
import { WhatsAppIcon } from "@/components/brand/icons";
import { buttonClasses } from "@/components/ui/Button";
import { COMPANY, PHONES, PRIMARY_PHONE, PRIMARY_WHATSAPP } from "@/content/company";
import { CATEGORY_META, PRODUCTS, type ProductCategory } from "@/content/products";
import { cn } from "@/lib/cn";
import { telHref, whatsappHref } from "@/lib/contact";
import { inquiryHref, MAIN_NAV, ROUTES } from "@/lib/routes";

/** Normalise "/products/" → "/products" for comparisons. */
const trim = (p: string) => (p.length > 1 ? p.replace(/\/+$/, "") : p);

function isActive(pathname: string, href: string) {
  const path = trim(pathname);
  return href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`);
}

function TopBar() {
  return (
    <div className="hidden bg-forest-dark text-sm text-cream/85 md:block">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6 lg:px-8">
        <p className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-wheat-light" aria-hidden />
          {COMPANY.address.line}, {COMPANY.address.district}
          <span className="text-wheat-light">•</span>
          {COMPANY.estLabel}
        </p>
        <div className="flex items-center gap-5">
          {PHONES.map((p) => (
            <a key={p.e164} href={telHref(p)} className="flex items-center gap-1.5 transition hover:text-wheat-light">
              <Phone className="h-3.5 w-3.5 text-wheat-light" aria-hidden />
              {p.display}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

const CATEGORIES: ProductCategory[] = ["livestock", "crops"];

function ProductsMenu({ active, onNavigate }: { active: boolean; onNavigate: () => void }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    onNavigate();
  };

  return (
    <li
      ref={ref}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <div className="flex items-center">
        <Link
          href={ROUTES.products}
          onClick={close}
          aria-current={active ? "page" : undefined}
          className={cn(
            "rounded-l-full py-2 pl-4 pr-1 text-sm font-semibold transition-colors",
            active ? "text-forest" : "text-ink/75 hover:text-forest",
          )}
        >
          Products
        </Link>
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="products-menu"
          aria-label="Show product categories"
          className="rounded-r-full py-2 pl-0.5 pr-3 text-ink/60 transition hover:text-forest"
        >
          <ChevronDown className={cn("h-4 w-4 transition-transform", open && "rotate-180")} aria-hidden />
        </button>
      </div>
      {active && <span aria-hidden className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-wheat" />}

      <div
        id="products-menu"
        className={cn(
          "absolute left-1/2 top-full z-50 w-[38rem] -translate-x-1/2 pt-3 transition duration-200",
          open ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0",
        )}
      >
        <div className="grid grid-cols-2 gap-6 rounded-3xl border border-forest/10 bg-white p-6 shadow-2xl shadow-forest/15">
          {CATEGORIES.map((cat) => (
            <div key={cat}>
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-wheat">
                {CATEGORY_META[cat].label}
              </p>
              <ul className="mt-3 space-y-1">
                {PRODUCTS.filter((p) => p.category === cat).map((p) => {
                  const Icon = p.icon;
                  return (
                    <li key={p.slug}>
                      <Link
                        href={ROUTES.product(p.slug)}
                        onClick={close}
                        className="group flex items-center gap-3 rounded-xl px-2 py-2 transition hover:bg-cream"
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-forest/5 text-forest transition group-hover:bg-forest group-hover:text-wheat-light">
                          <Icon className="h-4.5 w-4.5" aria-hidden />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-sm font-semibold text-forest">{p.name}</span>
                          <span lang="ne" className="block font-nepali text-xs text-ink/55">
                            {p.nepali}
                          </span>
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
          <Link
            href={ROUTES.products}
            onClick={close}
            className="col-span-2 flex items-center justify-between rounded-2xl bg-cream px-4 py-3 text-sm font-semibold text-forest transition hover:bg-forest hover:text-cream"
          >
            View the full product catalogue
            <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </li>
  );
}

export default function Navbar() {
  const pathname = usePathname() ?? "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll behind the mobile drawer; Escape closes it.
  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMobileOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      <TopBar />
      <header
        className={cn(
          "sticky top-0 z-40 border-b transition-all duration-300",
          scrolled
            ? "border-forest/10 bg-cream/90 shadow-[0_10px_30px_-15px_rgb(20_69_29/0.3)] backdrop-blur-xl"
            : "border-forest/5 bg-cream/80 backdrop-blur-md",
        )}
      >
        <nav aria-label="Main" className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href={ROUTES.home} onClick={closeMobile} className="flex min-w-0 items-center gap-3">
            <Logo size={48} preload decorative />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-serif text-base font-bold text-forest sm:text-lg">
                {COMPANY.shortName}
              </span>
              <span className="block truncate text-[10.5px] font-semibold uppercase tracking-[0.18em] text-wheat">
                &amp; Livestock Pvt. Ltd.
              </span>
            </span>
          </Link>

          <ul className="hidden items-center lg:flex">
            {MAIN_NAV.map((item) =>
              item.href === ROUTES.products ? (
                <ProductsMenu key={item.href} active={isActive(pathname, item.href)} onNavigate={closeMobile} />
              ) : (
                <li key={item.href} className="relative">
                  <Link
                    href={item.href}
                    aria-current={isActive(pathname, item.href) ? "page" : undefined}
                    className={cn(
                      "block rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                      isActive(pathname, item.href) ? "text-forest" : "text-ink/75 hover:text-forest",
                    )}
                  >
                    {item.label}
                  </Link>
                  {isActive(pathname, item.href) && (
                    <span aria-hidden className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-wheat" />
                  )}
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={telHref(PRIMARY_PHONE)}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-semibold text-forest transition hover:bg-forest/5 xl:inline-flex"
            >
              <Phone className="h-4 w-4 text-wheat" aria-hidden />
              {PRIMARY_PHONE.local}
            </a>
            <div className="hidden sm:block">
              <Link href={inquiryHref()} className={buttonClasses("primary", "sm", "px-5 py-2.5")}>
                Get a Quote
              </Link>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 bg-white text-forest transition hover:bg-forest/5 lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "fixed inset-0 z-50 lg:hidden",
          mobileOpen ? "visible" : "invisible",
        )}
        aria-hidden={!mobileOpen}
      >
        <button
          type="button"
          tabIndex={-1}
          aria-label="Close menu"
          onClick={closeMobile}
          className={cn(
            "absolute inset-0 bg-forest-dark/50 backdrop-blur-sm transition-opacity duration-300",
            mobileOpen ? "opacity-100" : "opacity-0",
          )}
        />
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={cn(
            "absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col overflow-y-auto bg-cream shadow-2xl transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex items-center justify-between border-b border-forest/10 px-5 py-4">
            <span className="flex items-center gap-2.5">
              <Logo size={40} decorative />
              <span className="font-serif font-bold text-forest">{COMPANY.shortName}</span>
            </span>
            <button
              type="button"
              onClick={closeMobile}
              tabIndex={mobileOpen ? 0 : -1}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest/15 bg-white text-forest"
              aria-label="Close menu"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <ul className="space-y-1 px-4 py-4">
            {MAIN_NAV.map((item) => {
              const active = isActive(pathname, item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={closeMobile}
                    tabIndex={mobileOpen ? 0 : -1}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors",
                      active ? "bg-forest text-cream" : "text-forest hover:bg-forest/5",
                    )}
                  >
                    {item.label}
                    <ArrowRight className={cn("h-4 w-4", active ? "text-wheat-light" : "text-forest/30")} aria-hidden />
                  </Link>
                  {item.href === ROUTES.products && (
                    <ul className="mt-1 grid grid-cols-2 gap-1 pl-2">
                      {PRODUCTS.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={ROUTES.product(p.slug)}
                            onClick={closeMobile}
                            tabIndex={mobileOpen ? 0 : -1}
                            className="block rounded-lg px-3 py-2 text-sm text-ink/75 transition hover:bg-forest/5 hover:text-forest"
                          >
                            {p.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-auto space-y-2 border-t border-forest/10 p-4">
            <Link
              href={inquiryHref()}
              onClick={closeMobile}
              tabIndex={mobileOpen ? 0 : -1}
              className={buttonClasses("primary", "md", "w-full")}
            >
              Get a Quote
            </Link>
            <div className="grid grid-cols-2 gap-2">
              <a
                href={telHref(PRIMARY_PHONE)}
                tabIndex={mobileOpen ? 0 : -1}
                className={buttonClasses("outline", "sm", "w-full py-2.5")}
              >
                <Phone className="h-4 w-4" aria-hidden /> Call
              </a>
              <a
                href={whatsappHref(PRIMARY_WHATSAPP)}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={mobileOpen ? 0 : -1}
                className={buttonClasses("whatsapp", "sm", "w-full py-2.5")}
              >
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
