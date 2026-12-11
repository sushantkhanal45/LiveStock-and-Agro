import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { COMPANY } from "@/content/company";
import { photoFor, SITE_PHOTOS, type PhotoCredit } from "@/content/photos";
import { PRODUCTS } from "@/content/products";
import { ROUTES } from "@/lib/routes";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageMetadata({
    title: "Photo Credits",
    description: `Credits and licences for photographs used on the ${COMPANY.legalName} website.`,
    path: ROUTES.credits,
  }),
  robots: { index: false, follow: true },
};

interface CreditRow {
  key: string;
  title: string;
  href?: string;
  image: string;
  alt: string;
  credit: PhotoCredit;
}

export default function CreditsPage() {
  const rows: CreditRow[] = [
    ...PRODUCTS.flatMap((p) => {
      const photo = photoFor(p.slug);
      return photo?.credit
        ? [{ key: p.slug, title: p.name, href: ROUTES.product(p.slug), image: photo.card, alt: photo.alt, credit: photo.credit }]
        : [];
    }),
    ...Object.entries(SITE_PHOTOS).flatMap(([key, photo]) =>
      photo.credit ? [{ key, title: photo.usedOn, image: photo.src, alt: photo.alt, credit: photo.credit }] : [],
    ),
  ];

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Photo credits"
        description="Photos on this site are illustrative images shared under Creative Commons licences. We thank the photographers below."
        crumbs={[{ name: "Photo Credits", path: ROUTES.credits }]}
      />
      <Section tone="white">
        <div className="mx-auto max-w-4xl">
          <p className="rounded-2xl border border-wheat/40 bg-wheat/10 p-5 text-sm leading-relaxed text-ink/75">
            These photos are not taken at the {COMPANY.shortName} farm. They were cropped and resized for this
            website; each adapted image is shared under the same licence as its original.
          </p>
          <ul className="mt-10 divide-y divide-forest/10 overflow-hidden rounded-3xl border border-forest/10">
            {rows.map((row) => (
              <li key={row.key} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                <Image
                  src={row.image}
                  alt={row.alt}
                  width={160}
                  height={100}
                  loading="lazy"
                  className="h-[100px] w-[160px] shrink-0 rounded-xl object-cover"
                />
                <div className="min-w-0 text-sm">
                  {row.href ? (
                    <Link href={row.href} className="font-serif text-lg font-bold text-forest hover:underline">
                      {row.title}
                    </Link>
                  ) : (
                    <p className="font-serif text-lg font-bold text-forest">{row.title}</p>
                  )}
                  <p className="mt-1 text-ink/70">{row.alt}</p>
                  <p className="mt-2 text-ink/70">
                    Photo by{" "}
                    <a href={row.credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline underline-offset-2">
                      {row.credit.author}
                    </a>{" "}
                    via Wikimedia Commons, licensed{" "}
                    <a href={row.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline underline-offset-2">
                      {row.credit.license}
                    </a>
                    . Cropped and resized.
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Section>
    </>
  );
}
