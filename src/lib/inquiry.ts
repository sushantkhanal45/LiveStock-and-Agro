import type { InquiryTypeKey } from "@/lib/routes";

export const INQUIRY_TYPES: { key: InquiryTypeKey; label: string }[] = [
  { key: "wholesale", label: "Wholesale / Bulk Order" },
  { key: "retail", label: "Retail / Farm Pickup" },
  { key: "partnership", label: "Partnership / General" },
];

export const isInquiryType = (v: string | null): v is InquiryTypeKey =>
  INQUIRY_TYPES.some((t) => t.key === v);

export const inquiryTypeLabel = (key: InquiryTypeKey) =>
  INQUIRY_TYPES.find((t) => t.key === key)?.label ?? key;

export interface InquiryPayload {
  timestamp: string;
  name: string;
  phone: string;
  commodity: string;
  commodityId: string;
  inquiryType: string;
  message: string;
  source: string;
}

/** Inlined at build time. Empty string means "not configured yet". */
export const WEBHOOK_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEET_WEBHOOK_URL?.trim() ?? "";

export const isWebhookConfigured = () => WEBHOOK_URL.length > 0;

/**
 * Send an inquiry to the Google Apps Script web app.
 *
 * `no-cors` + `text/plain` avoids a CORS preflight that Apps Script cannot
 * answer. The response is opaque, so a resolved fetch counts as success.
 */
export async function submitInquiry(payload: InquiryPayload): Promise<void> {
  if (!WEBHOOK_URL) throw new Error("Inquiry webhook URL is not configured");
  await fetch(WEBHOOK_URL, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(payload),
  });
}
