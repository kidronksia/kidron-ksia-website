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
import {
  applicationEmail,
  educationOptions,
  experienceOptions,
  getPosition,
  placeLabel,
  positionLabel,
  positions,
  regions,
} from "@/lib/careers";
import { privacyConsent } from "@/lib/privacy";
import { site } from "@/lib/site";
import { ChatIcon } from "./Icons";
import Turnstile from "./Turnstile";

// PLACEHOLDER FORM. The fields below are test fields and will be updated.
// The form is sent to /api/apply, which emails the company.

const MAX_RESUME_MB = 4;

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

export default function ApplicationForm({
  initialPosition = "",
}: {
  // The position chosen on the Careers page, for example "it"
  initialPosition?: string;
}) {
  const [position, setPosition] = useState(
    getPosition(initialPosition) ? initialPosition : ""
  );
  const [region, setRegion] = useState("");
  const [fileName, setFileName] = useState("");
  const [fileError, setFileError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [token, setToken] = useState("");
  const [resetKey, setResetKey] = useState(0);
  const [done, setDone] = useState<{ firstName: string; position: string } | null>(
    null
  );
  const topRef = useRef<HTMLDivElement>(null);

  // Scroll to the thank-you card once it is on the screen
  useEffect(() => {
    if (done) {
      topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [done]);

  const selected = getPosition(position);
  const places = regions.find((r) => r.name === region)?.places ?? [];

  const onFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFileName("");
      setFileError("");
      return;
    }
    if (file.size > MAX_RESUME_MB * 1024 * 1024) {
      setFileError(`That file is too big. Please choose one under ${MAX_RESUME_MB} MB.`);
      setFileName("");
      e.target.value = "";
      return;
    }
    setFileError("");
    setFileName(file.name);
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
      const response = await fetch("/api/apply", {
        method: "POST",
        body: data,
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || !result?.ok) {
        throw new Error(result?.error ?? "Not sent");
      }

      setDone({
        firstName: String(data.get("firstName") ?? ""),
        position: selected ? positionLabel(selected) : "a general application",
      });
    } catch (err) {
      const reason =
        err instanceof Error && err.message.startsWith("The resume")
          ? `${err.message} `
          : "";
      setError(
        `${reason}We could not send your application. Please try again, or call ${site.mobileNumbers[0].display} or message us on our Facebook page.`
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
          We received your application for{" "}
          <span className="font-medium text-ink">{done.position}</span>. We
          will contact you using the details you gave us.
        </p>
        <p className="mx-auto mt-4 max-w-md text-slate">
          Want a faster reply? Message us on our Facebook page and mention your
          name and the position.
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
            href="/careers"
            className="inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 font-semibold ring-1 ring-ink/20 transition-colors hover:bg-ink/5"
          >
            Back to Careers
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
        Application form
      </h2>
      <p className="mt-1 text-slate">
        Fields marked <span className="text-red-700">*</span> are required.
      </p>

      {selected && (
        <p className="mt-4 rounded-xl bg-brass/15 px-4 py-3 text-sm ring-1 ring-brass/30 sm:text-base">
          <span className="font-medium">Applying for:</span>{" "}
          {positionLabel(selected)}
        </p>
      )}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5">
        <Field label="Position" htmlFor="position" required wide>
          <select
            id="position"
            name="position"
            required
            value={position}
            onChange={(e) => setPosition(e.target.value)}
            className={inputClass}
          >
            <option value="" disabled>
              Choose a position
            </option>
            {positions.map((p) => (
              <option key={p.slug} value={p.slug}>
                {positionLabel(p)}
              </option>
            ))}
          </select>
        </Field>

        {selected?.atBranches && (
          <>
            <Field label="Preferred region" htmlFor="region" required wide>
              <select
                id="region"
                name="region"
                required
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className={inputClass}
              >
                <option value="" disabled>
                  Choose a region
                </option>
                {regions.map((r) => (
                  <option key={r.name} value={r.name}>
                    {r.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field
              label="Preferred province or city"
              htmlFor="branch"
              required
              wide
              hint="Choose a region first, then a place in that region."
            >
              {/* The key clears the choice when the region changes */}
              <select
                key={region}
                id="branch"
                name="branch"
                required
                disabled={!region}
                defaultValue=""
                className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-60`}
              >
                <option value="" disabled>
                  {region ? "Choose a province or city" : "Choose a region first"}
                </option>
                {places.map((place) => (
                  <option key={place} value={`${place}, ${region}`}>
                    {placeLabel(place)}
                  </option>
                ))}
                {region && (
                  <option value={`Anywhere in ${region}`}>
                    Anywhere in this region
                  </option>
                )}
              </select>
            </Field>
          </>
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

        <Field label="Birthdate" htmlFor="birthdate" required>
          <input
            id="birthdate"
            name="birthdate"
            type="date"
            required
            autoComplete="bday"
            className={inputClass}
          />
        </Field>

        <Field label="Address" htmlFor="address" required>
          <input
            id="address"
            name="address"
            type="text"
            required
            autoComplete="street-address"
            placeholder="Barangay, city or municipality, province"
            className={inputClass}
          />
        </Field>

        <Field label="Highest education" htmlFor="education" required>
          <select
            id="education"
            name="education"
            required
            defaultValue=""
            className={inputClass}
          >
            <option value="" disabled>
              Choose one
            </option>
            {educationOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field label="Work experience" htmlFor="experience" required>
          <select
            id="experience"
            name="experience"
            required
            defaultValue=""
            className={inputClass}
          >
            <option value="" disabled>
              Choose one
            </option>
            {experienceOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </Field>

        <Field
          label="Resume"
          htmlFor="resume"
          wide
          hint={`PDF or Word file, up to ${MAX_RESUME_MB} MB.`}
        >
          <input
            id="resume"
            name="resume"
            type="file"
            accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
            onChange={onFileChange}
            aria-describedby="resume-status"
            className="mt-1 block w-full rounded-xl border border-dashed border-ink/25 bg-fog/50 px-4 py-3 text-sm text-slate file:mr-4 file:rounded-full file:border-0 file:bg-post file:px-4 file:py-2 file:font-semibold file:text-fog hover:file:bg-post-deep"
          />
          <p
            id="resume-status"
            className={`mt-1 text-sm ${fileError ? "text-red-700" : "text-slate"}`}
            role={fileError ? "alert" : undefined}
          >
            {fileError || (fileName ? `Selected: ${fileName}` : "")}
          </p>
        </Field>
      </div>

      <p className="mt-5 rounded-xl bg-fog px-4 py-3 text-sm leading-relaxed text-slate ring-1 ring-ink/10">
        You can email your other requirements to{" "}
        <a
          href={`mailto:${applicationEmail}`}
          className="font-medium text-ink underline decoration-brass decoration-2 underline-offset-4 [overflow-wrap:anywhere]"
        >
          {applicationEmail}
        </a>
        . Use the subject: Position – Branch – Full Name.
      </p>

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
          {privacyConsent.application} <span className="text-red-700">*</span>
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
        {submitting ? "Sending…" : "Submit application"}
      </button>
    </form>
  );
}