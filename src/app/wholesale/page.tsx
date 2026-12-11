import { ArrowRight, Building2, CalendarClock, ChefHat, Phone, Store, Tractor, Truck, Users } from "lucide-react";
import type { Metadata } from "next";
import FaqList from "@/components/sections/FaqList";
import OrderProcess from "@/components/sections/OrderProcess";
import CtaBand from "@/components/sections/CtaBand";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { COMPANY, PRIMARY_PHONE } from "@/content/company";
import { ORDER_FAQS } from "@/content/faqs";
import { telHref } from "@/lib/contact";
import { inquiryHref, ROUTES } from "@/lib/routes";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Wholesale & Bulk Orders",
  description: `Bulk supply of fish, broilers, chicks, goats, swine and seasonal crops for traders, hotels, meat shops and farmers. Request a wholesale rate from ${COMPANY.legalName}.`,
  path: ROUTES.wholesale,
});

const BUYERS = [
  { icon: Store, title: "Traders & wholesalers", text: "Regular lots of fish, broilers and livestock for resale in local markets." },
  { icon: ChefHat, title: "Hotels, restaurants & caterers", text: "Steady supply of fresh fish and poultry planned around your menu." },
  { icon: Building2, title: "Meat shops & butchers", text: "Live birds, goats and swine with consistent quality, batch after batch." },
  { icon: Tractor, title: "Farmers", text: "Vaccinated chicks, piglets and breeding goats to start or grow your own farm." },
  { icon: Users, title: "Institutions & events", text: "Bulk orders for festivals, community events and institutional kitchens." },
];

const BENEFITS = [
  { icon: CalendarClock, title: "Planned batches", text: "Book ahead and we plan production around your order dates." },
  { icon: Truck, title: "Pickup or delivery", text: "Collect from the farm, or arrange delivery for wholesale quantities." },
  { icon: Phone, title: "One point of contact", text: `Deal directly with ${COMPANY.contactPerson} — no middlemen.` },
];

export default function WholesalePage() {
  return (
    <>
      <JsonLd data={faqSchema(ORDER_FAQS)} />
      <PageHeader
        banner="wholesale"
        eyebrow="Wholesale & bulk orders"
        title="Reliable farm supply for your business"
        description="Fish, poultry, goats, swine and seasonal crops from a single integrated farm — with planned batches and direct contact with the farm."
        crumbs={[{ name: "Wholesale", path: ROUTES.wholesale }]}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={inquiryHref({ type: "wholesale" })} variant="gold" size="lg">
            Request wholesale rate <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
          <ButtonAnchor href={telHref(PRIMARY_PHONE)} variant="ghost-light" size="lg">
            <Phone className="h-4 w-4 text-wheat-light" aria-hidden /> {PRIMARY_PHONE.display}
          </ButtonAnchor>
        </div>
      </PageHeader>

      <Section tone="cream">
        <SectionHeading eyebrow="Who we supply" title="Built for buyers who need consistency" />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {BUYERS.map(({ icon: Icon, title, text }) => (
            <li key={title} className="reveal rounded-3xl border border-forest/10 bg-white p-6">
              <Icon className="h-8 w-8 text-wheat" aria-hidden />
              <h3 className="mt-4 font-serif text-lg font-bold text-forest">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/70">{text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="How ordering works" title="From inquiry to pickup in four steps" />
        <div className="mt-12">
          <OrderProcess />
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {BENEFITS.map(({ icon: Icon, title, text }) => (
            <div key={title} className="reveal flex gap-4 rounded-2xl bg-cream p-6">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-forest text-wheat-light">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <div>
                <h3 className="font-semibold text-forest">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-ink/70">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section tone="cream">
        <SectionHeading eyebrow="FAQ" title="Questions buyers often ask" />
        <div className="mx-auto mt-10 max-w-3xl">
          <FaqList faqs={ORDER_FAQS} />
        </div>
      </Section>

      <CtaBand title="Get a wholesale quote" text="Tell us the product, quantity and delivery point, and we'll reply with availability and today's rate." type="wholesale" />
    </>
  );
}
