"use client";

import { MapPin, Menu, Phone, ShoppingBasket, X } from "lucide-react";
import { useEffect, useState } from "react";
import Logo from "@/components/Logo";
import { useInquiry } from "@/components/InquiryContext";
import { NAV_LINKS, PHONES, SITE, telHref } from "@/data/site";

function TopBar() {
  return (
    <div className="bg-forest-dark text-cream/90 text-xs sm:text-sm">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-1.5 px-4 py-2 sm:flex-row sm:px-6 lg:px-8">
        <p className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-wheat-light" aria-hidden />
          <span>
            {SITE.address.line} <span className="text-wheat-light">•</span>{" "}
            {SITE.estLabel}
          </span>
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          {PHONES.map((p) => (
            <a
              key={p.e164}
              href={telHref(p)}
              className="flex items-center gap-1.5 transition-colors hover:text-wheat-light"
            >
              <Phone className="h-3.5 w-3.5 text-wheat-light" aria-hidden />
              {p.display}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const { requestInquiry } = useInquiry();

  // Elevate the header once the page is scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the nav link for the section currently in view.
  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.slice(1));
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: [0, 0.25, 0.5, 1] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock body scroll while the mobile menu is open; close it with Escape.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const bookOrder = () => {
    setOpen(false);
    requestInquiry();
  };

  return (
    <>
      <TopBar />
      <header
        className={`sticky top-0 z-50 border-b transition-all duration-300 ${
          scrolled
            ? "border-forest/10 bg-cream/85 shadow-[0_8px_30px_-12px_rgb(20_69_29/0.25)] backdrop-blur-xl"
            : "border-transparent bg-cream/70 backdrop-blur-md"
        }`}
      >
        <nav
          className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8"
          aria-label="Primary"
        >
          <a href="#top" className="flex min-w-0 items-center gap-3" aria-label={`${SITE.name} home`}>
            <Logo size={48} preload />
            <span className="min-w-0 leading-tight">
              <span className="block truncate font-serif text-base font-bold text-forest sm:text-lg">
                Enlighten Agro
              </span>
              <span className="block truncate text-[11px] font-medium uppercase tracking-[0.18em] text-wheat">
                &amp; Livestock Pvt. Ltd.
              </span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((link) => {
              const isActive = active === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      isActive
                        ? "bg-forest/10 text-forest"
                        : "text-ink/75 hover:bg-forest/5 hover:text-forest"
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={bookOrder}
              className="hidden items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-sm font-semibold text-cream shadow-md shadow-forest/20 transition hover:-translate-y-0.5 hover:bg-forest-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wheat sm:inline-flex"
            >
              <ShoppingBasket className="h-4 w-4 text-wheat-light" aria-hidden />
              Book Order
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-forest/15 bg-white text-forest transition hover:bg-forest/5 lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Mobile menu */}
        <div
          id="mobile-menu"
          className={`overflow-hidden border-t border-forest/10 bg-cream/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 lg:hidden ${
            open ? "max-h-[28rem] opacity-100" : "pointer-events-none max-h-0 opacity-0"
          }`}
          aria-hidden={!open}
        >
          <ul className="space-y-1 px-4 py-4 sm:px-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  tabIndex={open ? 0 : -1}
                  className={`block rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    active === link.href
                      ? "bg-forest text-cream"
                      : "text-forest hover:bg-forest/5"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <button
                type="button"
                onClick={bookOrder}
                tabIndex={open ? 0 : -1}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-wheat px-4 py-3 font-semibold text-forest-dark transition hover:bg-wheat-light"
              >
                <ShoppingBasket className="h-4 w-4" aria-hidden />
                Book Order
              </button>
            </li>
          </ul>
        </div>
      </header>
    </>
  );
}
