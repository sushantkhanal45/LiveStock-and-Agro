"use client";

import { AlertTriangle, CheckCircle2, ChevronDown, LoaderCircle, Phone, RotateCcw, Send } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { WhatsAppIcon } from "@/components/brand/icons";
import { COMPANY, PHONES, PRIMARY_WHATSAPP } from "@/content/company";
import { CATEGORY_META, GENERAL_INQUIRY, getProduct, PRODUCTS, productLabel } from "@/content/products";
import { cn } from "@/lib/cn";
import { normalizeNepalPhone, telHref, whatsappHref } from "@/lib/contact";
import {
  INQUIRY_TYPES,
  inquiryTypeLabel,
  isInquiryType,
  isWebhookConfigured,
  submitInquiry,
} from "@/lib/inquiry";
import { ROUTES, type InquiryTypeKey } from "@/lib/routes";

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

interface FieldErrors {
  name?: string;
  phone?: string;
}

const FIELD_IDS = {
  name: "inquiry-name",
  phone: "inquiry-phone",
  product: "inquiry-product",
  message: "inquiry-message",
} as const;

function validate(name: string, phone: string): FieldErrors {
  const errors: FieldErrors = {};
  if (name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!phone.trim()) errors.phone = "Please enter a phone number we can call back.";
  else if (!normalizeNepalPhone(phone)) errors.phone = "Enter a valid Nepal number, e.g. 98XXXXXXXX or +977 98XXXXXXXX.";
  return errors;
}

const inputBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 shadow-sm transition focus:outline-none focus:ring-4";
const inputOk = "border-forest/15 focus:border-forest focus:ring-forest/10";
const inputErr = "border-red-400 focus:border-red-500 focus:ring-red-500/10";

interface InquiryFormProps {
  initialProduct?: string;
  initialType?: InquiryTypeKey;
}

export function InquiryForm({ initialProduct = GENERAL_INQUIRY.slug, initialType = "wholesale" }: InquiryFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [product, setProduct] = useState(initialProduct);
  const [type, setType] = useState<InquiryTypeKey>(initialType);
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const summary = [
    `Namaste! Inquiry from the ${COMPANY.shortName} website`,
    name && `Name: ${name}`,
    phone && `Phone: ${phone}`,
    `Item: ${productLabel(product)}`,
    `Type: ${inquiryTypeLabel(type)}`,
    message && `Details: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(name, phone);
    setErrors(found);
    if (found.name || found.phone) {
      document.getElementById(found.name ? FIELD_IDS.name : FIELD_IDS.phone)?.focus();
      return;
    }
    if (honeypot) {
      setStatus("success"); // bots fill hidden fields — quietly drop
      return;
    }
    if (!isWebhookConfigured()) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");
    try {
      await submitInquiry({
        timestamp: new Date().toISOString(),
        name: name.trim(),
        phone: normalizeNepalPhone(phone) ?? phone.trim(),
        commodity: productLabel(product),
        commodityId: product,
        inquiryType: inquiryTypeLabel(type),
        message: message.trim(),
        source: window.location.href,
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function reset() {
    setName("");
    setPhone("");
    setMessage("");
    setHoneypot("");
    setErrors({});
    setProduct(GENERAL_INQUIRY.slug);
    setType("wholesale");
    setStatus("idle");
    window.setTimeout(() => document.getElementById(FIELD_IDS.name)?.focus(), 50);
  }

  if (status === "success") {
    const p = getProduct(product);
    return (
      <div role="status" className="flex min-h-[30rem] flex-col items-center justify-center text-center">
        <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-forest text-wheat-light shadow-lg shadow-forest/30">
          <CheckCircle2 className="h-10 w-10" aria-hidden />
        </span>
        <h2 className="mt-6 font-serif text-2xl font-bold text-forest">Dhanyabad! Inquiry received.</h2>
        <p className="mt-3 max-w-md text-ink/70">
          Thank you{name ? `, ${name.trim().split(" ")[0]}` : ""}. Our team will call you back about{" "}
          <strong className="text-forest">{productLabel(product)}</strong>.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 font-semibold text-cream transition hover:bg-forest-dark"
          >
            <RotateCcw className="h-4 w-4" aria-hidden /> Submit another inquiry
          </button>
          <a
            href={whatsappHref(PRIMARY_WHATSAPP, summary)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 bg-white px-6 py-3 font-semibold text-forest transition hover:border-forest"
          >
            <WhatsAppIcon className="h-4 w-4 text-[#25D366]" /> Follow up on WhatsApp
          </a>
        </div>
        {p && (
          <Link href={ROUTES.product(p.slug)} className="mt-6 text-sm font-semibold text-forest underline decoration-wheat decoration-2 underline-offset-4">
            Back to {p.name}
          </Link>
        )}
      </div>
    );
  }

  const submitting = status === "submitting";

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6" aria-describedby="inquiry-privacy">
      {/* Honeypot — hidden from people, tempting for bots */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        {/* Label and name are deliberately meaningless so browser autofill
            (which keys on words like "company"/"website") never fills it. */}
        <label>
          Leave this field empty
          <input
            type="text"
            name="xq_hp_7"
            tabIndex={-1}
            autoComplete="new-password"
            data-lpignore="true"
            data-1p-ignore
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={FIELD_IDS.name} className="mb-2 block text-sm font-semibold text-forest">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id={FIELD_IDS.name}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="e.g. Ram Bahadur Yadav"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((er) => ({ ...er, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? `${FIELD_IDS.name}-error` : undefined}
            className={cn(inputBase, errors.name ? inputErr : inputOk)}
            required
          />
          {errors.name && (
            <p id={`${FIELD_IDS.name}-error`} className="mt-1.5 text-xs font-medium text-red-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor={FIELD_IDS.phone} className="mb-2 block text-sm font-semibold text-forest">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id={FIELD_IDS.phone}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="98XXXXXXXX"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((er) => ({ ...er, phone: undefined }));
            }}
            onBlur={() => {
              if (phone && !normalizeNepalPhone(phone)) setErrors((er) => ({ ...er, phone: validate(name, phone).phone }));
            }}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? `${FIELD_IDS.phone}-error` : `${FIELD_IDS.phone}-hint`}
            className={cn(inputBase, errors.phone ? inputErr : inputOk)}
            required
          />
          {errors.phone ? (
            <p id={`${FIELD_IDS.phone}-error`} className="mt-1.5 text-xs font-medium text-red-600">
              {errors.phone}
            </p>
          ) : (
            <p id={`${FIELD_IDS.phone}-hint`} className="mt-1.5 text-xs text-ink/50">
              Mobile (NTC/Ncell) or landline with area code.
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor={FIELD_IDS.product} className="mb-2 block text-sm font-semibold text-forest">
          Product Interest
        </label>
        <div className="relative">
          <select
            id={FIELD_IDS.product}
            name="product"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            className={cn(inputBase, inputOk, "cursor-pointer appearance-none pr-11")}
          >
            {(["livestock", "crops"] as const).map((cat) => (
              <optgroup key={cat} label={CATEGORY_META[cat].label}>
                {PRODUCTS.filter((p) => p.category === cat).map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name} — {p.nepali}
                  </option>
                ))}
              </optgroup>
            ))}
            <option value={GENERAL_INQUIRY.slug}>{GENERAL_INQUIRY.label}</option>
          </select>
          <ChevronDown aria-hidden className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest" />
        </div>
      </div>

      <fieldset>
        <legend className="mb-2 block text-sm font-semibold text-forest">Inquiry Type</legend>
        <div className="flex flex-wrap gap-2">
          {INQUIRY_TYPES.map((t) => {
            const checked = type === t.key;
            return (
              <label
                key={t.key}
                className={cn(
                  "cursor-pointer rounded-full border px-4 py-2.5 text-sm font-semibold transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-wheat/40",
                  checked
                    ? "border-forest bg-forest text-cream shadow-md shadow-forest/20"
                    : "border-forest/15 bg-white text-ink/75 hover:border-forest/40 hover:text-forest",
                )}
              >
                <input
                  type="radio"
                  name="inquiryType"
                  value={t.key}
                  checked={checked}
                  onChange={() => setType(t.key)}
                  className="sr-only"
                />
                {t.label}
              </label>
            );
          })}
        </div>
      </fieldset>

      <div>
        <label htmlFor={FIELD_IDS.message} className="mb-2 block text-sm font-semibold text-forest">
          Estimated Quantity / Message
        </label>
        <textarea
          id={FIELD_IDS.message}
          name="message"
          rows={4}
          maxLength={1000}
          placeholder="e.g. 200 broiler birds every week, delivery to Kalaiya…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className={cn(inputBase, inputOk, "resize-y")}
        />
        <p className="mt-1 text-right text-xs text-ink/40">{message.length}/1000</p>
      </div>

      {status === "unconfigured" && (
        <div role="alert" className="rounded-2xl border border-wheat/60 bg-wheat/10 p-5 text-sm">
          <p className="flex items-center gap-2 font-semibold text-forest">
            <AlertTriangle className="h-4 w-4 text-wheat" aria-hidden />
            Online form is being set up — please send this to us directly.
          </p>
          <p className="mt-1 text-ink/70">Your details are ready to send on WhatsApp, or give us a call.</p>
          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href={whatsappHref(PRIMARY_WHATSAPP, summary)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 font-semibold text-white transition hover:brightness-95"
            >
              <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp
            </a>
            {PHONES.map((p) => (
              <a
                key={p.e164}
                href={telHref(p)}
                className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-4 py-2 font-semibold text-forest transition hover:border-forest"
              >
                <Phone className="h-4 w-4" aria-hidden /> {p.local}
              </a>
            ))}
          </div>
        </div>
      )}

      {status === "error" && (
        <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">
          <p className="flex items-center gap-2 font-semibold">
            <AlertTriangle className="h-4 w-4" aria-hidden />
            We couldn&apos;t send your inquiry. Check your connection and try again, or call {PHONES[0].local}.
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-forest px-6 py-4 font-semibold text-cream shadow-lg shadow-forest/25 transition hover:-translate-y-0.5 hover:bg-forest-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-wheat disabled:translate-y-0 disabled:cursor-wait disabled:opacity-80"
      >
        {submitting ? (
          <>
            <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden /> Sending inquiry…
          </>
        ) : (
          <>
            <Send className="h-5 w-5 text-wheat-light" aria-hidden /> Send Inquiry
          </>
        )}
      </button>
      <p id="inquiry-privacy" className="text-center text-xs text-ink/50">
        We only use your details to respond to this inquiry.{" "}
        <Link href={ROUTES.privacy} className="underline underline-offset-2 hover:text-forest">
          Privacy notice
        </Link>
      </p>
    </form>
  );
}

/**
 * Reads `?product=` and `?type=` from the URL and pre-fills the form.
 * Must be rendered inside <Suspense>; the fallback is a plain <InquiryForm />,
 * so the static HTML still contains a complete, working form.
 */
export function InquiryFormFromUrl() {
  const params = useSearchParams();
  const productParam = params.get("product");
  const typeParam = params.get("type");
  const product = productParam && getProduct(productParam) ? productParam : GENERAL_INQUIRY.slug;
  const type = isInquiryType(typeParam) ? typeParam : "wholesale";
  // Remount when the URL changes so the new defaults apply.
  return <InquiryForm key={`${product}:${type}`} initialProduct={product} initialType={type} />;
}
