import type { Metadata } from "next";
import { Suspense } from "react";
import ContactChannels from "@/components/contact/ContactChannels";
import { InquiryForm, InquiryFormFromUrl } from "@/components/contact/InquiryForm";
import FaqList from "@/components/sections/FaqList";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { COMPANY } from "@/content/company";
import { ORDER_FAQS } from "@/content/faqs";
import { ROUTES } from "@/lib/routes";
import { faqSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "Contact & Order Inquiry",
  description: `Request today's rate or book an order with ${COMPANY.legalName}. Call, WhatsApp or send an inquiry — farm in ${COMPANY.address.full}.`,
  path: ROUTES.contact,
});

export default function ContactPage() {
  const faqs = ORDER_FAQS.slice(0, 4);
  return (
    <>
      <PageHeader
        banner="contact"
        eyebrow="Contact & Orders"
        title="Book an order or ask for today's rate"
        description="Send us an inquiry and our team will call you back. For urgent orders, call or WhatsApp us directly."
        crumbs={[{ name: "Contact", path: ROUTES.contact }]}
      />

      <Section tone="white" id="inquiry" aria-labelledby="inquiry-heading">
        <div className="grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="relative rounded-[2rem] border border-forest/10 bg-cream p-6 shadow-xl shadow-forest/5 sm:p-10">
            <div aria-hidden className="absolute inset-x-10 top-0 h-1 rounded-b-full bg-gradient-to-r from-wheat via-wheat-light to-wheat" />
            <h2 id="inquiry-heading" className="font-serif text-2xl font-bold text-forest">
              Order inquiry form
            </h2>
            <p className="mb-8 mt-1 text-sm text-ink/60">Fields marked * are required.</p>
            <Suspense fallback={<InquiryForm />}>
              <InquiryFormFromUrl />
            </Suspense>
          </div>
          <aside aria-label="Direct contact options">
            <ContactChannels />
          </aside>
        </div>
      </Section>

      <Section tone="cream">
        <JsonLd data={faqSchema(faqs)} />
        <SectionHeading eyebrow="Before you call" title="Common questions" />
        <div className="mx-auto mt-10 max-w-3xl">
          <FaqList faqs={faqs} />
        </div>
      </Section>
    </>
  );
}
