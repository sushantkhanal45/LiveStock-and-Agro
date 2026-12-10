"use client";

import type { ReactNode } from "react";
import { useInquiry, type InquiryType } from "@/components/InquiryContext";

interface InquiryButtonProps {
  commodity?: string;
  inquiryType?: InquiryType;
  className?: string;
  children: ReactNode;
}

/** Button that preselects inquiry details and scrolls to the contact form. */
export default function InquiryButton({
  commodity,
  inquiryType,
  className,
  children,
}: InquiryButtonProps) {
  const { requestInquiry } = useInquiry();
  return (
    <button
      type="button"
      className={className}
      onClick={() => requestInquiry({ commodity, inquiryType })}
    >
      {children}
    </button>
  );
}
