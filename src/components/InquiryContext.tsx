"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { GENERAL_INQUIRY_ID } from "@/data/commodities";

export const INQUIRY_TYPES = [
  "Wholesale / Bulk Order",
  "Retail / Farm Pickup",
  "Partnership / General",
] as const;

export type InquiryType = (typeof INQUIRY_TYPES)[number];

interface InquiryContextValue {
  commodity: string;
  setCommodity: (id: string) => void;
  inquiryType: InquiryType;
  setInquiryType: (type: InquiryType) => void;
  /** Preselect form values, scroll to the contact form and focus it. */
  requestInquiry: (opts?: { commodity?: string; inquiryType?: InquiryType }) => void;
}

const InquiryContext = createContext<InquiryContextValue | null>(null);

export const CONTACT_SECTION_ID = "contact";
export const CONTACT_FIRST_FIELD_ID = "inquiry-name";

export function InquiryProvider({ children }: { children: ReactNode }) {
  const [commodity, setCommodity] = useState<string>(GENERAL_INQUIRY_ID);
  const [inquiryType, setInquiryType] = useState<InquiryType>(INQUIRY_TYPES[0]);

  const requestInquiry = useCallback<InquiryContextValue["requestInquiry"]>(
    (opts) => {
      if (opts?.commodity) setCommodity(opts.commodity);
      if (opts?.inquiryType) setInquiryType(opts.inquiryType);

      const section = document.getElementById(CONTACT_SECTION_ID);
      section?.scrollIntoView({ behavior: "smooth", block: "start" });

      // Focus the first field once the smooth scroll has mostly finished,
      // without causing a second jump.
      window.setTimeout(() => {
        document
          .getElementById(CONTACT_FIRST_FIELD_ID)
          ?.focus({ preventScroll: true });
      }, 700);
    },
    [],
  );

  const value = useMemo(
    () => ({ commodity, setCommodity, inquiryType, setInquiryType, requestInquiry }),
    [commodity, inquiryType, requestInquiry],
  );

  return <InquiryContext.Provider value={value}>{children}</InquiryContext.Provider>;
}

export function useInquiry(): InquiryContextValue {
  const ctx = useContext(InquiryContext);
  if (!ctx) throw new Error("useInquiry must be used inside <InquiryProvider>");
  return ctx;
}
