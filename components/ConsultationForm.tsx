"use client";

import Link from "next/link";
import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import { businesses, getBusiness } from "@/lib/businesses";
import { regions } from "@/lib/careers";
import { dutyOptions, shiftOptions } from "@/lib/inquiry";
import { privacyConsent } from "@/lib/privacy";
import { services } from "@/lib/services";
import { site } from "@/lib/site";
import { ChatIcon } from "./Icons";
import Turnstile from "./Turnstile";

// PLACEHOLDER FORM. The fields below are test fields and will be updated.
// The form is sent to /api/inquiry, which emails the company.

const inputClass =
  "mt-1 w-full rounded-xl border border-ink/15 bg-fog/70 px-4 py-3 text-base text-ink placeholder:text-slate/60 focus:border-brass focus:outline-none focus:ring-2 focus:ring-brass/40";

function Field({
  label,
  htmlFor,
  required = false,
  hint,
  wide = false,
  children,
}: {
  label: string;
  htmlFor: string;
  required?: boolean;
  hint?: string;
  wide?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={wide ? "sm:col-span-2" : undefined}>
      <label htmlFor={htmlFor} className="block text-sm font-medium">
        {label}
        {required && <span className="text-red-700"> *</span>}
      </label>
      {children}
      {hint && <p className="mt-1 text-sm text-slate">{hint}</p>}
    </div>
  );
}

function CheckIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

export default function ConsultationForm({
  initialBusiness = "",
  initialService = "",
}: {
  // Buttons around the site open this page with ?business=... or ?service=...
  initialBusiness?: string;
  initialService?: string;
}) {
  const serviceParam = services.find((s) => s.slug === initialService);
  const startBusiness = getBusiness(initialBusiness)
    ? initialBusiness
    : serviceParam
      ? "ksia"
      : "";

  const [businessSlug, setBusinessSlug] = useState(startBusiness);
  const [service, setService] = useState(
    startBusiness === "ksia" && serviceParam ? serviceParam.title : ""
  );
  const [region, setRegion] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [done, setDone] = useState<{ firstName: string; business: string } | null>(
    null
  );
  const topRef = useRef<HTMLDivElement>(null);

  // Scroll to the thank-you card once it is on the screen
  useEffect(() => {
    if (done) {
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [done]);

  const business = getBusiness(businessSlug);
  const isKsia = business?.slug === "ksia";
  const places = regions.find((r) => r.name === region)?.places ?? [];

  const onBusinessChange = (e: ChangeEvent<HTMLSelectElement>) => {
    setBusinessSlug(e.target.value);
    setService("");
    setRegion("");
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    const data = new FormData(e.currentTarget);
    if (data.get("website")) return; // hidden field: only bots fill it in

    if (!token) {
      setError("Please complete the verification box before sending.");
      return;
    }
    data.set("turnstileToken", token);

    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        body: data,
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) throw new Error("Not sent");

      setDone({
        firstName: String(data.get("firstName") ?? ""),
        business: business?.name ?? "our team",
      });
    } catch {
      setError(
        `We could not send your inquiry. Please try again, or call ${site.mobileNumbers[0].display} or message us on our Facebook page.`
      );
      setSubmitting(false);
      setResetKey((k) => k + 1);
    }
  };

  // ---- Thank-you screen ----
  if (done) {
    return (
      <div
        ref={topRef}
        className="scroll-mt-28 rounded-2xl border-t-4 border-brass bg-paper p-7 text-center shadow-xl shadow-post/10 ring-1 ring-ink/10 sm:p-10"
      >
        <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-post text-brass">
          <CheckIcon className="h-8 w-8" />
        </span>
        <h2 className="mt-5 font-display text-4xl font-bold">
          Thank you{done.firstName ? `, ${done.firstName}` : ""}!
        </h2>
        <p className="mx-auto mt-3 max-w-md text-lg leading-relaxed text-slate">
          We received your inquiry for{" "}
          <span className="font-medium text-ink">{done.business}</span>. We
          will call you back to confirm.
        </p>
        <p className="mx-auto mt-4 max-w-md text-slate">
          Want a faster reply? Message us on our Facebook page and mention your
          name and what you need.
        </p>
        <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={site.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 font-semibold text-ink transition-colors hover:bg-brass-soft"
          >
            <ChatIcon className="h-5 w-5" />
            Message us on Facebook
          </a>
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 font-semibold ring-1 ring-ink/20 transition-colors hover:bg-ink/5"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // ---- The form ----
  return (
    <form
      onSubmit={onSubmit}
      className="rounded-2xl border-t-4 border-brass bg-paper p-5 shadow-xl shadow-post/10 ring-1 ring-ink/10 sm:p-8"
    >
      <h2 className="font-display text-3xl font-semibold">
        Inquiry form
      </h2>
      <p className="mt-1 text-slate">
        Fields marked <span className="text-red-700">*</span> are required.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
        <Field label="Which business is this for?" htmlFor="business" required wide>
          <select
            id="business"
            name="business"
            required
            value={businessSlug}
            onChange={onBusinessChange}
            className={inputClass}
          >
            <option value="" disabled>
              Choose a business
            </option>
            {businesses.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.name}
              </option>
            ))}
          </select>
        </Field>

        {business && (
          <Field label="Service or product" htmlFor="service" required wide>
            <select
              id="service"
              name="service"
              required
              value={service}
              onChange={(e) => setService(e.target.value)}
              className={inputClass}
            >
              <option value="" disabled>
                Select a service or product
              </option>
              {business.services.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </Field>
        )}

        <Field label="First name" htmlFor="firstName" required>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            autoComplete="given-name"
            className={inputClass}
          />
        </Field>

        <Field label="Last name" htmlFor="lastName" required>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            autoComplete="family-name"
            className={inputClass}
          />
        </Field>

        <Field label="Email" htmlFor="email" required>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className={inputClass}
          />
        </Field>

        <Field label="Mobile number" htmlFor="mobile" required>
          <input
            id="mobile"
            name="mobile"
            type="tel"
            required
            autoComplete="tel"
            placeholder="0917 123 4567"
            pattern="[0-9+ \-]{10,}"
            title="Please enter a valid mobile number"
            className={inputClass}
          />
        </Field>

        {/* These fields are asked only for Kidron Security Investigation Agency */}
        {isKsia && (
          <>
            <Field
              label="Designation: region"
              htmlFor="region"
              hint="Optional."
            >
              <select
                id="region"
                name="region"
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className={inputClass}
              >
                <option value="">Select region</option>
                {regions.map((r) => (
                  <option key={r.name} value={r.name}>
                    {r.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              label="Province or city"
              htmlFor="location"
              hint="Optional."
            >
              {/* The key clears the choice when the region changes */}
              <select
                key={region}
                id="location"
                name="location"
                disabled={!region}
                defaultValue=""
                className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <option value="">
                  {region ? "Select province or city" : "Choose a region first"}
                </option>
                {places.map((place) => (
                  <option key={place} value={place}>
                    {place}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              label="Organization / Company name"
              htmlFor="organization"
              hint="Optional."
              wide
            >
              <input
                id="organization"
                name="organization"
                type="text"
                autoComplete="organization"
                maxLength={150}
                className={inputClass}
              />
            </Field>

            <Field label="Shift" htmlFor="shift" hint="Optional.">
              <select
                id="shift"
                name="shift"
                defaultValue=""
                className={inputClass}
              >
                <option value="">Select shift</option>
                {shiftOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Hours of duty" htmlFor="duty" hint="Optional.">
              <select
                id="duty"
                name="duty"
                defaultValue=""
                className={inputClass}
              >
                <option value="">Select hours of duty</option>
                {dutyOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </Field>
          </>
        )}
      </div>

      {/* Hidden field: real people never see it, bots fill it in */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Data Privacy Act (RA 10173) consent. The wording is in lib/privacy.ts */}
      <label className="mt-6 flex items-start gap-3 text-sm leading-relaxed text-slate">
        <input
          type="checkbox"
          name="consent"
          required
          className="mt-1 h-5 w-5 shrink-0 accent-[#17261f]"
        />
        <span>
          {privacyConsent.inquiry} <span className="text-red-700">*</span>
        </span>
      </label>

      <div className="mt-6">
        <Turnstile onToken={setToken} resetKey={resetKey} />
      </div>

      {error && (
        <p
          role="alert"
          className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-red-800 ring-1 ring-red-200"
        >
          {error}{" "}
          <a
            href={site.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium underline"
          >
            Open Facebook page
          </a>
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-brass px-8 py-3 text-lg font-semibold text-ink shadow-lg shadow-brass/20 transition-colors hover:bg-brass-soft disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {submitting ? "Sending…" : "Send inquiry"}
      </button>
    </form>
  );
}