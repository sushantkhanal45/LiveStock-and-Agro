import Image from "next/image";
import { COMPANY } from "@/content/company";
import type { Product } from "@/content/products";
import { cn } from "@/lib/cn";

interface ProductMediaProps {
  product: Product;
  className?: string;
  /** Larger icon/text for the detail page hero */
  large?: boolean;
  preload?: boolean;
}

/**
 * Product visual. Shows the real photo when `product.image` is set, otherwise
 * a branded illustration (icon + Nepali name on a patterned panel).
 */
export default function ProductMedia({ product, className, large, preload }: ProductMediaProps) {
  const Icon = product.icon;
  const livestock = product.category === "livestock";

  if (product.image) {
    return (
      <div className={cn("relative overflow-hidden bg-forest/10", className)}>
        <Image
          src={product.image}
          alt={`${product.name} at the ${COMPANY.shortName} farm`}
          fill
          sizes={large ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
          preload={preload}
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={cn(
        "relative isolate flex items-center justify-center overflow-hidden",
        livestock
          ? "bg-gradient-to-br from-forest-dark via-forest to-forest-light text-wheat-light"
          : "bg-gradient-to-br from-[#F3E7C6] via-[#F7EFD9] to-[#EAD9A8] text-forest",
        className,
      )}
    >
      <div
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 [background-size:18px_18px]",
          livestock
            ? "opacity-[0.12] [background-image:radial-gradient(#F9F8F3_1px,transparent_1px)]"
            : "opacity-[0.18] [background-image:radial-gradient(#14451D_1px,transparent_1px)]",
        )}
      />
      <div
        aria-hidden
        className={cn(
          "absolute -right-10 -top-10 -z-10 rounded-full blur-2xl",
          large ? "h-72 w-72" : "h-40 w-40",
          livestock ? "bg-wheat/25" : "bg-white/60",
        )}
      />
      <span
        aria-hidden
        lang="ne"
        className={cn(
          "pointer-events-none absolute bottom-2 left-4 -z-10 whitespace-nowrap font-nepali font-bold leading-none",
          large ? "text-7xl" : "text-5xl",
          livestock ? "text-white/[0.07]" : "text-forest/[0.07]",
        )}
      >
        {product.nepali}
      </span>
      <span
        className={cn(
          "inline-flex items-center justify-center rounded-full ring-1 transition duration-500 group-hover:scale-110",
          large ? "h-36 w-36" : "h-20 w-20",
          livestock ? "bg-white/10 ring-wheat/40" : "bg-white/70 ring-forest/15",
        )}
      >
        <Icon className={large ? "h-16 w-16" : "h-9 w-9"} aria-hidden strokeWidth={1.6} />
      </span>
    </div>
  );
}
