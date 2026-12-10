import { ArrowLeft, Check, Phone, Users } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { WhatsAppIcon } from "@/components/brand/icons";
import ProductCard from "@/components/products/ProductCard";
import PhotoCredit from "@/components/products/PhotoCredit";
import ProductMedia from "@/components/products/ProductMedia";
import CtaBand from "@/components/sections/CtaBand";
import { ButtonAnchor, ButtonLink } from "@/components/ui/Button";
import JsonLd from "@/components/ui/JsonLd";
import PageHeader from "@/components/ui/PageHeader";
import { Section, SectionHeading } from "@/components/ui/Section";
import { COMPANY, PRIMARY_PHONE, PRIMARY_WHATSAPP } from "@/content/company";
import { CATEGORY_META, getProduct, PRODUCTS, relatedProducts } from "@/content/products";
import { telHref, whatsappHref } from "@/lib/contact";
import { inquiryHref, ROUTES } from "@/lib/routes";
import { productSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

/** Pre-render one static page per product; unknown slugs 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/products/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};
  return pageMetadata({
    title: `${product.name} (${product.nepali})`,
    description: `${product.summary} Supplied by ${COMPANY.legalName}, ${COMPANY.address.full}.`,
    path: ROUTES.product(product.slug),
  });
}

export default async function ProductPage({ params }: PageProps<"/products/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  const category = CATEGORY_META[product.category];
  const related = relatedProducts(product);
  const waText = `Namaste! I'd like today's rate for ${product.name} (${product.nepali}).`;

  return (
    <>
      <JsonLd data={productSchema(product)} />
      <PageHeader
        eyebrow={category.label}
        title={
          <>
            {product.name}
            {product.localName && <span className="ml-3 text-3xl italic text-wheat-light sm:text-4xl">({product.localName})</span>}
          </>
        }
        description={product.summary}
        crumbs={[
          { name: "Products", path: ROUTES.products },
          { name: product.name, path: ROUTES.product(product.slug) },
        ]}
      >
        <p lang="ne" className="font-nepali text-xl font-semibold text-wheat-light">
          {product.nepali}
        </p>
      </PageHeader>

      <Section tone="white">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <ProductMedia product={product} large preload className="aspect-[16/10] rounded-[2rem] shadow-xl shadow-forest/10" />
            <PhotoCredit slug={product.slug} className="mt-3 px-2" />

            <div className="mt-10 space-y-4 text-base leading-relaxed text-ink/80 sm:text-lg">
              {product.overview.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </div>

            <h2 className="mt-12 font-serif text-2xl font-bold text-forest">Highlights</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {product.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3 rounded-2xl border border-forest/10 bg-cream p-4 text-sm text-ink/80">
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest text-wheat-light">
                    <Check className="h-3.5 w-3.5" aria-hidden />
                  </span>
                  {h}
                </li>
              ))}
            </ul>

            <h2 className="mt-12 flex items-center gap-2 font-serif text-2xl font-bold text-forest">
              <Users className="h-6 w-6 text-wheat" aria-hidden /> Ideal for
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {product.idealFor.map((b) => (
                <li key={b} className="rounded-full border border-forest/15 bg-white px-4 py-2 text-sm font-semibold text-forest">
                  {b}
                </li>
              ))}
            </ul>
          </div>

          {/* Sticky order card */}
          <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="Order this product">
            <div className="overflow-hidden rounded-[2rem] border border-forest/10 bg-cream shadow-xl shadow-forest/5">
              <div className="bg-forest px-6 py-5 text-cream sm:px-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-wheat-light">Order details</p>
                <p className="mt-1 font-serif text-2xl font-bold">{product.name}</p>
              </div>
              <dl className="divide-y divide-forest/10 px-6 sm:px-8">
                {product.specs.map((s) => (
                  <div key={s.label} className="flex justify-between gap-6 py-4 text-sm">
                    <dt className="font-semibold text-ink/60">{s.label}</dt>
                    <dd className="text-right font-semibold text-forest">{s.value}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-6 py-4 text-sm">
                  <dt className="font-semibold text-ink/60">Rate</dt>
                  <dd className="text-right font-semibold text-forest">Market rate — quoted per order</dd>
                </div>
              </dl>
              <div className="space-y-3 border-t border-forest/10 bg-white p-6 sm:p-8">
                <ButtonLink href={inquiryHref({ product: product.slug, type: "wholesale" })} size="lg" className="w-full">
                  Request wholesale rate
                </ButtonLink>
                <ButtonLink href={inquiryHref({ product: product.slug, type: "retail" })} variant="outline" size="lg" className="w-full">
                  Retail / farm pickup
                </ButtonLink>
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <ButtonAnchor href={telHref(PRIMARY_PHONE)} variant="outline" size="sm" className="w-full py-2.5">
                    <Phone className="h-4 w-4" aria-hidden /> Call
                  </ButtonAnchor>
                  <ButtonAnchor href={whatsappHref(PRIMARY_WHATSAPP, waText)} variant="whatsapp" size="sm" className="w-full py-2.5">
                    <WhatsAppIcon className="h-4 w-4" /> WhatsApp
                  </ButtonAnchor>
                </div>
              </div>
            </div>
            <Link
              href={ROUTES.products}
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-forest-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden /> All products
            </Link>
          </aside>
        </div>
      </Section>

      <Section tone="cream">
        <SectionHeading align="left" eyebrow="Also from our farm" title="Related products" />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((p) => (
            <div key={p.slug} className="reveal">
              <ProductCard product={p} showHighlights={false} />
            </div>
          ))}
        </div>
      </Section>

      <CtaBand title={`Order ${product.name.toLowerCase()} from our farm`} product={product.slug} />
    </>
  );
}
