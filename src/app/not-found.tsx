import { ArrowRight, Home } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import Logo from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import { PRODUCTS } from "@/content/products";
import { inquiryHref, ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="bg-field-pattern py-20 sm:py-28">
      <Container className="text-center">
        <Logo size={96} className="mx-auto" decorative />
        <p className="mt-8 font-serif text-7xl font-bold lining-nums text-wheat">404</p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-forest sm:text-4xl">This page has wandered off the farm</h1>
        <p className="mx-auto mt-4 max-w-xl text-ink/70">
          The page you&apos;re looking for doesn&apos;t exist or has moved. Try one of these instead:
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href={ROUTES.home}>
            <Home className="h-4 w-4" aria-hidden /> Back to home
          </ButtonLink>
          <ButtonLink href={inquiryHref()} variant="outline">
            Contact us <ArrowRight className="h-4 w-4" aria-hidden />
          </ButtonLink>
        </div>
        <ul className="mx-auto mt-12 flex max-w-2xl flex-wrap justify-center gap-2">
          {PRODUCTS.map((p) => (
            <li key={p.slug}>
              <Link
                href={ROUTES.product(p.slug)}
                className="inline-block rounded-full border border-forest/15 bg-white px-4 py-2 text-sm font-semibold text-forest transition hover:border-forest hover:bg-forest hover:text-cream"
              >
                {p.name}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
