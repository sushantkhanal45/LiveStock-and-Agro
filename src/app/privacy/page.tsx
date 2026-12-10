import type { Metadata } from "next";
import PageHeader from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { COMPANY, PHONES } from "@/content/company";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Privacy Notice",
    description: `How ${COMPANY.legalName} handles the details you share through this website.`,
    path: ROUTES.privacy,
  }),
  robots: { index: false, follow: true },
};

const SECTIONS = [
  {
    h: "What we collect",
    p: "When you send an inquiry, we collect the details you enter: your name, phone number, the product you are interested in, the type of inquiry and any message. We do not ask for payment details on this website.",
  },
  {
    h: "How we use it",
    p: "We use your details only to respond to your inquiry — for example to call you back with availability and rates, or to arrange an order. We do not sell or rent your information.",
  },
  {
    h: "Where it is stored",
    p: "Inquiries are saved to a private Google Sheet that only our team can access. If you contact us on WhatsApp or by phone, those conversations are handled by those services under their own terms.",
  },
  {
    h: "Third-party services",
    p: "Our contact page shows an embedded Google Map, which loads from Google. Fonts are served from this website itself. Opening the map or WhatsApp links connects you to Google or WhatsApp, which have their own privacy policies.",
  },
  {
    h: "Your choices",
    p: "You can ask us to update or delete the details you sent at any time by calling us on the numbers below.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Privacy notice"
        description="A short, plain-language explanation of how we handle the details you share with us."
        crumbs={[{ name: "Privacy Notice", path: ROUTES.privacy }]}
      />
      <Section tone="white">
        <div className="mx-auto max-w-3xl space-y-10">
          {SECTIONS.map((s) => (
            <section key={s.h}>
              <h2 className="font-serif text-2xl font-bold text-forest">{s.h}</h2>
              <p className="mt-3 leading-relaxed text-ink/75">{s.p}</p>
            </section>
          ))}
          <section className="rounded-2xl border border-forest/10 bg-cream p-6">
            <h2 className="font-serif text-xl font-bold text-forest">Contact</h2>
            <p className="mt-2 text-ink/75">
              {COMPANY.legalName}, {COMPANY.address.full}
              <br />
              Phone: {PHONES.map((p) => p.display).join(" / ")}
            </p>
          </section>
        </div>
      </Section>
    </>
  );
}
