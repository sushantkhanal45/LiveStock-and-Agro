import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8", className)}>{children}</div>;
}

type Tone = "cream" | "white" | "forest";

const tones: Record<Tone, string> = {
  cream: "bg-cream",
  white: "bg-white",
  forest: "bg-gradient-to-br from-forest-dark via-forest to-forest-light text-cream",
};

interface SectionProps {
  id?: string;
  tone?: Tone;
  className?: string;
  children: ReactNode;
  "aria-labelledby"?: string;
}

export function Section({ id, tone = "cream", className, children, ...rest }: SectionProps) {
  return (
    <section id={id} className={cn("relative py-16 sm:py-20 lg:py-24", tones[tone], className)} {...rest}>
      <Container>{children}</Container>
    </section>
  );
}

interface SectionHeadingProps {
  eyebrow?: ReactNode;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  /** Use light text for dark backgrounds */
  light?: boolean;
  id?: string;
  className?: string;
  as?: "h1" | "h2";
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  light,
  id,
  className,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className={cn(align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-2xl", className)}>
      {eyebrow && (
        <p
          className={cn(
            "text-xs font-bold uppercase tracking-[0.25em]",
            light ? "text-wheat-light" : "text-wheat",
          )}
        >
          {eyebrow}
        </p>
      )}
      <Tag
        id={id}
        className={cn(
          "mt-3 font-serif text-3xl font-bold text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-tight",
          light ? "text-cream" : "text-forest",
        )}
      >
        {title}
      </Tag>
      {description && (
        <p
          className={cn(
            "mt-4 text-base leading-relaxed text-pretty sm:text-lg",
            light ? "text-cream/75" : "text-ink/70",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
