"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { SITE } from "@/data/site";

/** Vector crest used whenever `public/logo.png` is missing or fails to load. */
export function CrestFallback({
  className = "",
  decorative = false,
}: {
  className?: string;
  /** Hide from assistive tech when a parent already provides the label */
  decorative?: boolean;
}) {
  // Unique ids so several crests on one page don't share textPath targets.
  const uid = useId();
  const topId = `${uid}-crest-top`;
  const bottomId = `${uid}-crest-bottom`;

  return (
    <svg
      viewBox="0 0 120 120"
      className={className}
      {...(decorative
        ? { "aria-hidden": true }
        : { role: "img", "aria-label": `${SITE.name} crest` })}
    >
      <defs>
        <path id={topId} d="M22 60a38 38 0 0 1 76 0" />
        <path id={bottomId} d="M18 60a42 42 0 0 0 84 0" />
      </defs>
      <circle cx="60" cy="60" r="58" fill="#14451D" />
      <circle cx="60" cy="60" r="52" fill="none" stroke="#C89428" strokeWidth="3" />
      <circle cx="60" cy="60" r="34" fill="#0E3315" stroke="#E2B24A" strokeWidth="1.5" />
      <text fill="#E2B24A" fontSize="9" fontWeight="700" letterSpacing="1.5">
        <textPath href={`#${topId}`} startOffset="50%" textAnchor="middle">
          ENLIGHTEN AGRO
        </textPath>
      </text>
      <text fill="#F9F8F3" fontSize="7.5" fontWeight="600" letterSpacing="1.2">
        <textPath href={`#${bottomId}`} startOffset="50%" textAnchor="middle">
          {`& LIVESTOCK • ${SITE.estLabel.toUpperCase()}`}
        </textPath>
      </text>
      {/* wheat stalk */}
      <path d="M60 84V40" stroke="#E2B24A" strokeWidth="2.5" strokeLinecap="round" />
      <g fill="#E2B24A">
        <ellipse cx="54" cy="50" rx="3.4" ry="6.5" transform="rotate(-32 54 50)" />
        <ellipse cx="66" cy="50" rx="3.4" ry="6.5" transform="rotate(32 66 50)" />
        <ellipse cx="54" cy="61" rx="3.4" ry="6.5" transform="rotate(-32 54 61)" />
        <ellipse cx="66" cy="61" rx="3.4" ry="6.5" transform="rotate(32 66 61)" />
        <ellipse cx="60" cy="38" rx="3" ry="6" />
      </g>
      {/* field / water line */}
      <path
        d="M40 78c7-4 33-4 40 0"
        stroke="#F9F8F3"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

interface LogoProps {
  size?: number;
  className?: string;
  /** Override the default gold frame ring */
  ringClassName?: string;
  preload?: boolean;
}

/**
 * Circular framed company logo. The vector crest is always painted underneath;
 * `public/logo.png` fades in on top once it has loaded. If the PNG is missing
 * the crest simply stays visible — no broken-image flash, even before JS runs.
 */
export default function Logo({
  size = 48,
  className = "",
  ringClassName = "ring-2 ring-wheat/70",
  preload,
}: LogoProps) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);

  return (
    <span
      role="img"
      aria-label={`${SITE.name} logo`}
      className={`relative inline-flex shrink-0 overflow-hidden rounded-full bg-white shadow-sm ${ringClassName} ${className}`}
      style={{ width: size, height: size }}
    >
      <CrestFallback className="absolute inset-0 h-full w-full" decorative />
      {!failed && (
        <Image
          src={SITE.logo}
          alt=""
          width={size}
          height={size}
          preload={preload}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            loaded ? "opacity-100" : "opacity-0"
          }`}
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
