import Image from "next/image";
import { COMPANY } from "@/content/company";
import { cn } from "@/lib/cn";

interface LogoProps {
  /** Rendered diameter in px */
  size?: number;
  className?: string;
  /** Override the default gold frame ring */
  ringClassName?: string;
  preload?: boolean;
  /** Set when the surrounding element already names the company */
  decorative?: boolean;
}

/** Pick the smallest crest asset that is still sharp on 2x screens. */
function crestFor(size: number) {
  if (size <= 64) return COMPANY.crestSrc.sm;
  if (size <= 128) return COMPANY.crestSrc.md;
  return COMPANY.crestSrc.lg;
}

/** Circular, framed company crest (cut from the official logo). */
export default function Logo({
  size = 48,
  className,
  ringClassName = "ring-2 ring-wheat/70",
  preload,
  decorative,
}: LogoProps) {
  return (
    <span
      className={cn(
        "relative inline-flex shrink-0 overflow-hidden rounded-full bg-white shadow-sm",
        ringClassName,
        className,
      )}
      style={{ width: size, height: size }}
    >
      <Image
        src={crestFor(size)}
        alt={decorative ? "" : `${COMPANY.legalName} logo`}
        width={size}
        height={size}
        preload={preload}
        className="h-full w-full object-cover"
      />
    </span>
  );
}
