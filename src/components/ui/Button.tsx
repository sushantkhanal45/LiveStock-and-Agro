import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "gold" | "outline" | "ghost-light" | "whatsapp";
type Size = "sm" | "md" | "lg";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wheat disabled:cursor-not-allowed disabled:opacity-70";

const variants: Record<Variant, string> = {
  primary:
    "bg-forest text-cream shadow-md shadow-forest/20 hover:-translate-y-0.5 hover:bg-forest-dark",
  gold: "bg-wheat text-forest-dark shadow-lg shadow-black/15 hover:-translate-y-0.5 hover:bg-wheat-light",
  outline:
    "border border-forest/20 bg-white text-forest hover:-translate-y-0.5 hover:border-forest hover:bg-forest/5",
  "ghost-light":
    "border border-cream/30 bg-white/5 text-cream backdrop-blur hover:-translate-y-0.5 hover:border-wheat-light hover:bg-white/10",
  whatsapp:
    "bg-[#25D366] text-white shadow-md shadow-[#25D366]/25 hover:-translate-y-0.5 hover:brightness-95",
};

const sizes: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-sm sm:text-base",
  lg: "px-7 py-3.5 text-base",
};

/** Class string for button-styled elements (usable in Server Components). */
export function buttonClasses(variant: Variant = "primary", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

interface ButtonLinkProps extends Omit<ComponentProps<typeof Link>, "className"> {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

/** Internal navigation styled as a button. */
export function ButtonLink({ variant, size, className, children, ...props }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, size, className)} {...props}>
      {children}
    </Link>
  );
}

interface ButtonAnchorProps extends ComponentProps<"a"> {
  variant?: Variant;
  size?: Size;
}

/** External / tel: / wa.me links styled as a button. */
export function ButtonAnchor({ variant, size, className, children, ...props }: ButtonAnchorProps) {
  const external = typeof props.href === "string" && /^https?:/.test(props.href);
  return (
    <a
      className={buttonClasses(variant, size, className)}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {children}
    </a>
  );
}
