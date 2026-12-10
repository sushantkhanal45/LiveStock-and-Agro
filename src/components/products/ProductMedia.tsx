import Image from "next/image";
import { photoFor } from "@/content/photos";
import type { Product } from "@/content/products";
import { cn } from "@/lib/cn";

interface ProductMediaProps {
  product: Product;
  className?: string;
  /** Full-size image + larger fallback illustration for the detail page */
  large?: boolean;
  preload?: boolean;
}

/**
 * Product visual. Shows the product photo (card-size in grids, full-size on
 * the detail page); falls back to a branded illustration if no photo exists.
 */
export default function ProductMedia({ product, className, large, preload }: ProductMediaProps) {
  const Icon = product.icon;
  const livestock = product.category === "livestock";
  const photo = photoFor(product.slug);

  if (photo) {
    return (
      <div className={cn("relative overflow-hidden bg-forest/10", className)}>
        <Image
          src={large ? photo.src : photo.card}
          alt={photo.alt}
          width={large ? 1600 : 800}
          height={large ? 1000 : 500}
          preload={preload}
          loading={preload ? undefined : "lazy"}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {/* Soft brand tint keeps mixed stock photos visually consistent */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-forest-dark/35 via-transparent to-transparent" />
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
