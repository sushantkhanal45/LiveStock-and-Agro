import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { COMPANY } from "@/content/company";
import { photoFor } from "@/content/photos";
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

export default function CreditsPage() {
  const rows = PRODUCTS.map((p) => ({ product: p, photo: photoFor(p.slug) })).filter((r) => r.photo?.credit);

  return (
    <>
      <PageHeader
        eyebrow="Legal"
        title="Photo credits"
        description="Product photos on this site are illustrative images shared under Creative Commons licences. We thank the photographers below."
        crumbs={[{ name: "Photo Credits", path: ROUTES.credits }]}
      />
      <Section tone="white">
        <div className="mx-auto max-w-4xl">
          <p className="rounded-2xl border border-wheat/40 bg-wheat/10 p-5 text-sm leading-relaxed text-ink/75">
            These photos are not taken at the {COMPANY.shortName} farm. They were cropped and resized for this
            website; each adapted image is shared under the same licence as its original.
          </p>
          <ul className="mt-10 divide-y divide-forest/10 overflow-hidden rounded-3xl border border-forest/10">
            {rows.map(({ product, photo }) =>
              photo?.credit ? (
                <li key={product.slug} className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:p-6">
                  <Image
                    src={photo.card}
                    alt={photo.alt}
                    width={160}
                    height={100}
                    loading="lazy"
                    className="h-[100px] w-[160px] shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0 text-sm">
                    <Link href={ROUTES.product(product.slug)} className="font-serif text-lg font-bold text-forest hover:underline">
                      {product.name}
                    </Link>
                    <p className="mt-1 text-ink/70">{photo.alt}</p>
                    <p className="mt-2 text-ink/70">
                      Photo by{" "}
                      <a href={photo.credit.sourceUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline underline-offset-2">
                        {photo.credit.author}
                      </a>{" "}
                      via Wikimedia Commons, licensed{" "}
                      <a href={photo.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-forest underline underline-offset-2">
                        {photo.credit.license}
                      </a>
                      . Cropped and resized.
                    </p>
                  </div>
                </li>
              ) : null,
            )}
          </ul>
        </div>
      </Section>
    </>
  );
}
