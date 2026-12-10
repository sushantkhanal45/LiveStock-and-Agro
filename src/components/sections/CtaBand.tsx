import { ArrowRight, Phone } from "lucide-react";
import Logo from "@/components/brand/Logo";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { PRIMARY_PHONE } from "@/content/company";
import { telHref } from "@/lib/contact";
import { inquiryHref, type InquiryTypeKey } from "@/lib/routes";

interface CtaBandProps {
  title?: string;
  text?: string;
  product?: string;
  type?: InquiryTypeKey;
}

/** Closing call-to-action used at the bottom of content pages. */
export default function CtaBand({
  title = "Let's talk about your order",
  text = "Share what you need and we'll come back with availability and today's rate.",
  product,
  type,
}: CtaBandProps) {
  return (
    <section className="bg-cream py-16 sm:py-20">
      <Container>
        <div className="reveal relative isolate overflow-hidden rounded-[2rem] border border-wheat/40 bg-white px-6 py-10 shadow-xl shadow-forest/5 sm:px-12 sm:py-14">
          <div aria-hidden className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-wheat/15 blur-3xl" />
          <div className="flex flex-col items-start gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-5">
              <div className="hidden shrink-0 sm:block">
                <Logo size={64} decorative />
              </div>
              <div>
                <h2 className="font-serif text-2xl font-bold text-forest text-balance sm:text-3xl">{title}</h2>
                <p className="mt-2 max-w-xl text-ink/70">{text}</p>
              </div>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
              <ButtonLink href={inquiryHref({ product, type })} size="lg">
                Request a Quote <ArrowRight className="h-4 w-4" aria-hidden />
              </ButtonLink>
              <ButtonAnchor href={telHref(PRIMARY_PHONE)} variant="outline" size="lg">
                <Phone className="h-4 w-4" aria-hidden /> {PRIMARY_PHONE.local}
              </ButtonAnchor>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
