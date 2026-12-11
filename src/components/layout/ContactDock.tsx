"use client";

import { MessageCircle, MessageSquareText, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { WhatsAppIcon } from "@/components/brand/icons";
import { PRIMARY_PHONE, PRIMARY_WHATSAPP } from "@/content/company";
import { cn } from "@/lib/cn";
import { telHref, whatsappHref } from "@/lib/contact";
import { inquiryHref } from "@/lib/routes";

const WA_TEXT = "Namaste! I'd like to know about your products and today's rates.";

/**
 * Always-available contact shortcuts:
 * - mobile: a round button at the bottom right that opens Call · WhatsApp · Quote
 * - desktop: a floating WhatsApp button
 */
export default function ContactDock() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // Close after navigating, on Escape, or on a tap outside the menu.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const item =
    "flex items-center gap-3 rounded-full bg-white py-2 pl-2 pr-5 text-sm font-semibold text-forest shadow-lg shadow-black/15 ring-1 ring-forest/10";

  return (
    <>
      <div
        ref={rootRef}
        className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] right-4 z-30 flex flex-col items-end gap-3 md:hidden"
      >
        <ul
          id="quick-contact"
          aria-label="Quick contact"
          className={cn(
            "flex flex-col items-end gap-2.5 transition-all duration-200",
            open ? "translate-y-0 opacity-100" : "pointer-events-none invisible translate-y-3 opacity-0",
          )}
        >
          <li>
            <a href={telHref(PRIMARY_PHONE)} className={item} onClick={() => setOpen(false)}>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-forest text-cream">
                <Phone className="h-4 w-4" aria-hidden />
              </span>
              Call us
            </a>
          </li>
          <li>
            <a
              href={whatsappHref(PRIMARY_WHATSAPP, WA_TEXT)}
              target="_blank"
              rel="noopener noreferrer"
              className={item}
              onClick={() => setOpen(false)}
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-[#25D366] text-white">
                <WhatsAppIcon className="h-5 w-5" />
              </span>
              Chat on WhatsApp
            </a>
          </li>
          <li>
            <Link href={inquiryHref()} className={item} onClick={() => setOpen(false)}>
              <span className="grid h-9 w-9 place-items-center rounded-full bg-wheat text-forest-dark">
                <MessageSquareText className="h-4 w-4" aria-hidden />
              </span>
              Get a Quote
            </Link>
          </li>
        </ul>

        <button
          type="button"
          aria-expanded={open}
          aria-controls="quick-contact"
          aria-label={open ? "Close contact options" : "Contact us"}
          onClick={() => setOpen((v) => !v)}
          className="grid h-14 w-14 place-items-center rounded-full bg-forest text-cream shadow-xl shadow-black/25 ring-2 ring-wheat/60 transition active:scale-95"
        >
          {open ? <X className="h-6 w-6" aria-hidden /> : <MessageCircle className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      <a
        href={whatsappHref(PRIMARY_WHATSAPP, WA_TEXT)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group fixed bottom-6 right-6 z-30 hidden items-center gap-2 rounded-full bg-[#25D366] p-3.5 text-white shadow-xl shadow-black/20 transition hover:-translate-y-0.5 hover:pr-5 md:inline-flex"
      >
        <WhatsAppIcon className="h-7 w-7" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40">
          Chat on WhatsApp
        </span>
      </a>
    </>
  );
}
