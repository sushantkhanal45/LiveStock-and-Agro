import { MessageSquareText, Phone } from "lucide-react";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/brand/icons";
import { PRIMARY_PHONE, PRIMARY_WHATSAPP } from "@/content/company";
import { telHref, whatsappHref } from "@/lib/contact";
import { inquiryHref } from "@/lib/routes";

const WA_TEXT = "Namaste! I'd like to know about your products and today's rates.";

/**
 * Always-available contact shortcuts:
 * - mobile: a bottom action bar (Call · WhatsApp · Quote)
 * - desktop: a floating WhatsApp button
 */
export default function ContactDock() {
  return (
    <>
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 border-t border-forest/10 bg-cream/95 pb-[env(safe-area-inset-bottom)] shadow-[0_-8px_30px_-12px_rgb(20_69_29/0.3)] backdrop-blur-xl md:hidden"
      >
        <a href={telHref(PRIMARY_PHONE)} className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-forest">
          <Phone className="h-5 w-5" aria-hidden />
          Call
        </a>
        <a
          href={whatsappHref(PRIMARY_WHATSAPP, WA_TEXT)}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center gap-1 py-2.5 text-xs font-semibold text-forest"
        >
          <WhatsAppIcon className="h-5 w-5 text-[#25D366]" />
          WhatsApp
        </a>
        <Link
          href={inquiryHref()}
          className="m-1.5 flex flex-col items-center justify-center gap-0.5 rounded-xl bg-forest py-1.5 text-xs font-semibold text-cream"
        >
          <MessageSquareText className="h-5 w-5 text-wheat-light" aria-hidden />
          Get a Quote
        </Link>
      </nav>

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
