"use client";

import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  LoaderCircle,
  MapPin,
  Phone,
  RotateCcw,
  Send,
  User,
} from "lucide-react";
import { useState, type FormEvent } from "react";
import {
  CONTACT_FIRST_FIELD_ID,
  CONTACT_SECTION_ID,
  INQUIRY_TYPES,
  useInquiry,
} from "@/components/InquiryContext";
import { WhatsAppIcon } from "@/components/icons";
import {
  COMMODITIES,
  GENERAL_INQUIRY_ID,
  GENERAL_INQUIRY_LABEL,
  commodityLabel,
} from "@/data/commodities";
import {
  MAP_EMBED_SRC,
  MAP_LINK,
  PHONES,
  PRIMARY_WHATSAPP,
  SITE,
  telHref,
  whatsappHref,
} from "@/data/site";

/** Inlined at build time. Empty string means "not configured yet". */
const WEBHOOK_URL = process.env.NEXT_PUBLIC_GOOGLE_SHEET_WEBHOOK_URL?.trim() ?? "";

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

interface FieldErrors {
  name?: string;
  phone?: string;
}

/**
 * Accepts common Nepal formats: 98XXXXXXXX, +977 98XXXXXXXX, 977-98..., and
 * landlines with area code such as 053-520123.
 */
function normalizeNepalPhone(raw: string): string | null {
  let digits = raw.replace(/\D/g, "");
  if (digits.startsWith("977") && digits.length > 10) digits = digits.slice(3);
  if (/^9[678]\d{8}$/.test(digits)) return digits; // mobile
  if (/^0\d{7,9}$/.test(digits)) return digits; // landline with area code
  return null;
}

function validate(name: string, phone: string): FieldErrors {
  const errors: FieldErrors = {};
  if (name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!phone.trim()) errors.phone = "Please enter a phone number we can call back.";
  else if (!normalizeNepalPhone(phone))
    errors.phone = "Enter a valid Nepal number, e.g. 98XXXXXXXX or +977 98XXXXXXXX.";
  return errors;
}

const inputBase =
  "w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 shadow-sm transition focus:outline-none focus:ring-4";
const inputOk = "border-forest/15 focus:border-forest focus:ring-forest/10";
const inputErr = "border-red-400 focus:border-red-500 focus:ring-red-500/10";

export default function ContactSection() {
  const { commodity, setCommodity, inquiryType, setInquiryType } = useInquiry();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  const summaryText = [
    `Namaste! Inquiry from ${SITE.shortName} website`,
    name && `Name: ${name}`,
    phone && `Phone: ${phone}`,
    `Item: ${commodityLabel(commodity)}`,
    `Type: ${inquiryType}`,
    message && `Details: ${message}`,
  ]
    .filter(Boolean)
    .join("\n");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validate(name, phone);
    setErrors(found);
    if (found.name || found.phone) {
      document.getElementById(found.name ? CONTACT_FIRST_FIELD_ID : "inquiry-phone")?.focus();
      return;
    }

    // Bots fill hidden fields; quietly pretend success.
    if (honeypot) {
      setStatus("success");
      return;
    }

    if (!WEBHOOK_URL) {
      setStatus("unconfigured");
      return;
    }

    setStatus("submitting");
    const payload = {
      timestamp: new Date().toISOString(),
      name: name.trim(),
      phone: normalizeNepalPhone(phone) ?? phone.trim(),
      commodity: commodityLabel(commodity),
      commodityId: commodity,
      inquiryType,
      message: message.trim(),
      source: window.location.href,
    };

    try {
      // `no-cors` + text/plain avoids a CORS preflight that Apps Script cannot
      // answer. The response is opaque, so a resolved fetch counts as success.
      await fetch(WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload),
      });
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  function resetForm() {
    setName("");
    setPhone("");
    setMessage("");
    setHoneypot("");
    setErrors({});
    setCommodity(GENERAL_INQUIRY_ID);
    setInquiryType(INQUIRY_TYPES[0]);
    setStatus("idle");
    window.setTimeout(() => document.getElementById(CONTACT_FIRST_FIELD_ID)?.focus(), 50);
  }

  const submitting = status === "submitting";

  return (
    <section id={CONTACT_SECTION_ID} className="relative bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-wheat">
            Contact &amp; Orders
          </p>
          <h2 className="mt-3 font-serif text-balance text-3xl font-bold text-forest sm:text-4xl lg:text-5xl">
            Book an order or ask for today&apos;s rate
          </h2>
          <p className="mt-4 text-base leading-relaxed text-ink/70 sm:text-lg">
            Send us an inquiry and our team will call you back. For urgent
            orders, call or WhatsApp us directly.
          </p>
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-[1.25fr_0.75fr]">
          {/* ---------------- Form card ---------------- */}
          <div className="relative rounded-[2rem] border border-forest/10 bg-cream p-6 shadow-xl shadow-forest/5 sm:p-10">
            <div
              aria-hidden
              className="absolute inset-x-10 top-0 h-1 rounded-b-full bg-gradient-to-r from-wheat via-wheat-light to-wheat"
            />

            {status === "success" ? (
              <div role="status" className="flex min-h-[28rem] flex-col items-center justify-center text-center">
                <span className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-forest text-wheat-light shadow-lg shadow-forest/30">
                  <CheckCircle2 className="h-10 w-10" aria-hidden />
                </span>
                <h3 className="mt-6 font-serif text-2xl font-bold text-forest">
                  Dhanyabad! Inquiry received.
                </h3>
                <p className="mt-3 max-w-md text-ink/70">
                  Thank you{name ? `, ${name.trim().split(" ")[0]}` : ""}. Our team will
                  call you back shortly about{" "}
                  <strong className="text-forest">{commodityLabel(commodity)}</strong>.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 font-semibold text-cream transition hover:bg-forest-dark"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden />
                    Submit another inquiry
                  </button>
                  <a
                    href={whatsappHref(PRIMARY_WHATSAPP, summaryText)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-forest/20 bg-white px-6 py-3 font-semibold text-forest transition hover:border-forest"
                  >
                    <WhatsAppIcon className="h-4 w-4 text-[#25D366]" />
                    Follow up on WhatsApp
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {/* Honeypot (hidden from people) */}
                <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Company website
                    <input
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                    />
                  </label>
                </div>

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor={CONTACT_FIRST_FIELD_ID} className="mb-2 block text-sm font-semibold text-forest">
                      Full Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id={CONTACT_FIRST_FIELD_ID}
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
                      aria-describedby={errors.name ? "inquiry-name-error" : undefined}
                      className={`${inputBase} ${errors.name ? inputErr : inputOk}`}
                      required
                    />
                    {errors.name && (
                      <p id="inquiry-name-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="inquiry-phone" className="mb-2 block text-sm font-semibold text-forest">
                      Phone Number <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-sm font-semibold text-ink/50">
                        +977
                      </span>
                      <input
                        id="inquiry-phone"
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
                          if (phone && !normalizeNepalPhone(phone))
                            setErrors((er) => ({ ...er, phone: validate(name, phone).phone }));
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? "inquiry-phone-error" : "inquiry-phone-hint"}
                        className={`${inputBase} pl-16 ${errors.phone ? inputErr : inputOk}`}
                        required
                      />
                    </div>
                    {errors.phone ? (
                      <p id="inquiry-phone-error" className="mt-1.5 text-xs font-medium text-red-600">
                        {errors.phone}
                      </p>
                    ) : (
                      <p id="inquiry-phone-hint" className="mt-1.5 text-xs text-ink/50">
                        Mobile (NTC/Ncell) or landline with area code.
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="inquiry-commodity" className="mb-2 block text-sm font-semibold text-forest">
                    Commodity / Product Interest
                  </label>
                  <div className="relative">
                    <select
                      id="inquiry-commodity"
                      name="commodity"
                      value={commodity}
                      onChange={(e) => setCommodity(e.target.value)}
                      className={`${inputBase} ${inputOk} cursor-pointer appearance-none pr-11`}
                    >
                      <optgroup label="Livestock & Aquaculture (Core)">
                        {COMMODITIES.filter((c) => c.category === "core").map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name} — {c.nepali}
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Crops & Mixed Farming">
                        {COMMODITIES.filter((c) => c.category === "crops").map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name} — {c.nepali}
                          </option>
                        ))}
                      </optgroup>
                      <option value={GENERAL_INQUIRY_ID}>{GENERAL_INQUIRY_LABEL}</option>
                    </select>
                    <ChevronDown
                      aria-hidden
                      className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-forest"
                    />
                  </div>
                </div>

                <fieldset>
                  <legend className="mb-2 block text-sm font-semibold text-forest">Inquiry Type</legend>
                  <div className="flex flex-wrap gap-2">
                    {INQUIRY_TYPES.map((type) => {
                      const checked = inquiryType === type;
                      return (
                        <label
                          key={type}
                          className={`cursor-pointer rounded-full border px-4 py-2.5 text-sm font-semibold transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-wheat/40 ${
                            checked
                              ? "border-forest bg-forest text-cream shadow-md shadow-forest/20"
                              : "border-forest/15 bg-white text-ink/75 hover:border-forest/40 hover:text-forest"
                          }`}
                        >
                          <input
                            type="radio"
                            name="inquiryType"
                            value={type}
                            checked={checked}
                            onChange={() => setInquiryType(type)}
                            className="sr-only"
                          />
                          {type}
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div>
                  <label htmlFor="inquiry-message" className="mb-2 block text-sm font-semibold text-forest">
                    Estimated Quantity / Message
                  </label>
                  <textarea
                    id="inquiry-message"
                    name="message"
                    rows={4}
                    maxLength={1000}
                    placeholder="e.g. 200 broiler birds every week, delivery to Kalaiya…"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className={`${inputBase} ${inputOk} resize-y`}
                  />
                  <p className="mt-1 text-right text-xs text-ink/40">{message.length}/1000</p>
                </div>

                {status === "unconfigured" && (
                  <div role="alert" className="rounded-2xl border border-wheat/60 bg-wheat/10 p-5 text-sm">
                    <p className="flex items-center gap-2 font-semibold text-forest">
                      <AlertTriangle className="h-4 w-4 text-wheat" aria-hidden />
                      Online form is being set up — please reach us directly.
                    </p>
                    <p className="mt-1 text-ink/70">
                      Your details are ready to send on WhatsApp, or give us a call.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      <a
                        href={whatsappHref(PRIMARY_WHATSAPP, summaryText)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-2 font-semibold text-white transition hover:brightness-95"
                      >
                        <WhatsAppIcon className="h-4 w-4" />
                        Send on WhatsApp
                      </a>
                      {PHONES.map((p) => (
                        <a
                          key={p.e164}
                          href={telHref(p)}
                          className="inline-flex items-center gap-2 rounded-full border border-forest/20 bg-white px-4 py-2 font-semibold text-forest transition hover:border-forest"
                        >
                          <Phone className="h-4 w-4" aria-hidden />
                          {p.local}
                        </a>
                      ))}
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div role="alert" className="rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-800">
                    <p className="flex items-center gap-2 font-semibold">
                      <AlertTriangle className="h-4 w-4" aria-hidden />
                      We couldn&apos;t send your inquiry. Check your connection and try again,
                      or call us on {PHONES[0].local}.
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
                      <LoaderCircle className="h-5 w-5 animate-spin" aria-hidden />
                      Sending inquiry…
                    </>
                  ) : (
                    <>
                      <Send className="h-5 w-5 text-wheat-light" aria-hidden />
                      Send Inquiry
                    </>
                  )}
                </button>
                <p className="text-center text-xs text-ink/50">
                  We only use your details to respond to this inquiry.
                </p>
              </form>
            )}
          </div>

          {/* ---------------- Direct contact ---------------- */}
          <aside className="space-y-5" aria-label="Direct contact options">
            {PHONES.map((p, i) => (
              <a
                key={p.e164}
                href={telHref(p)}
                className="group flex items-center gap-4 rounded-2xl border border-forest/10 bg-cream p-5 transition hover:-translate-y-0.5 hover:border-wheat/60 hover:bg-white hover:shadow-lg hover:shadow-forest/10"
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-forest text-wheat-light transition group-hover:scale-105">
                  {p.person ? <User className="h-5 w-5" aria-hidden /> : <Phone className="h-5 w-5" aria-hidden />}
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-semibold uppercase tracking-wider text-wheat">
                    {p.person ? "Contact Person" : `Farm Line ${i + 1}`}
                  </span>
                  <span className="block font-serif text-lg font-bold tabular-nums lining-nums text-forest">{p.local}</span>
                  {p.person && <span className="block text-sm text-ink/70">{p.person}</span>}
                </span>
                <Phone className="ml-auto h-5 w-5 shrink-0 text-forest/30 transition group-hover:text-forest" aria-hidden />
              </a>
            ))}

            <a
              href={whatsappHref(PRIMARY_WHATSAPP, `Namaste! I'd like to inquire about ${SITE.shortName} products.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 rounded-2xl bg-[#25D366] px-5 py-4 font-semibold text-white shadow-lg shadow-[#25D366]/25 transition hover:-translate-y-0.5 hover:brightness-95"
            >
              <WhatsAppIcon className="h-6 w-6" />
              Chat on WhatsApp
            </a>

            <div className="overflow-hidden rounded-2xl border border-forest/10 bg-cream">
              <div className="aspect-[4/3] w-full bg-forest/5">
                <iframe
                  title={`Map: ${SITE.address.full}`}
                  src={MAP_EMBED_SRC}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
              <div className="flex items-start gap-3 p-5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-wheat" aria-hidden />
                <div className="min-w-0">
                  <p className="font-semibold text-forest">{SITE.address.line}</p>
                  <p className="text-sm text-ink/60">
                    {SITE.address.district}, {SITE.address.country}
                  </p>
                  <a
                    href={MAP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-sm font-semibold text-forest underline decoration-wheat decoration-2 underline-offset-4 hover:text-forest-dark"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden />
                  </a>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
