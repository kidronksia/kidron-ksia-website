import type { Metadata } from "next";
import Link from "next/link";
import {
  ClockIcon,
  FacebookIcon,
  MailIcon,
  PinIcon,
} from "@/components/Icons";
import PositionIcon from "@/components/PositionIcon";
import Reveal from "@/components/Reveal";
import {
  applicationEmail,
  applyHref,
  branchChoices,
  positions,
} from "@/lib/careers";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "We are hiring. See the open positions at Kidron Security Investigation Agency and apply now.",
};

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

const mailHref = `mailto:${applicationEmail}?subject=${encodeURIComponent(
  "Position – Branch – Full Name"
)}`;

// Opens a new message in Gmail on the web. Used on larger screens, because a
// "mailto:" link does nothing on a computer with no email app set up.
const gmailHref = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
  applicationEmail
)}&su=${encodeURIComponent("Position – Branch – Full Name")}`;

const cardClass =
  "rounded-3xl bg-paper p-5 shadow-xl shadow-post/10 ring-1 ring-ink/10 sm:p-8";

export default function CareersPage() {
  return (
    <>
      {/* Page title. Kept general so it fits any role we hire for. */}
      <section className="hero-bg">
        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-28 pt-10 text-center sm:px-6 md:pb-36 md:pt-16">
          <p className="fade-up glass inline-flex rounded-full px-5 py-1.5 text-sm font-semibold uppercase tracking-widest">
            We are hiring
          </p>
          <h1
            className="fade-up mt-4 font-display text-6xl font-bold leading-none sm:text-7xl md:text-8xl"
            style={{ animationDelay: "100ms" }}
          >
            Apply{" "}
            <span className="bg-gradient-to-r from-brass to-brass-soft bg-clip-text text-transparent">
              now
            </span>
          </h1>
          <p
            className="fade-up mx-auto mt-4 max-w-xl text-lg leading-relaxed text-fog/80"
            style={{ animationDelay: "200ms" }}
          >
            Build your career with Kidron. Choose an open position below and
            send us your application.
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-16 max-w-5xl px-4 pb-16 sm:px-6 md:-mt-20 md:pb-24">
        {/* Open positions: one card for each entry in lib/careers.ts */}
        <div className={cardClass}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Open positions
            </h2>
            <p className="rounded-full bg-brass/15 px-3 py-1 text-sm font-medium ring-1 ring-brass/30">
              {positions.length} open
            </p>
          </div>

          <ul className="mt-5 space-y-3">
            {positions.map((position) => (
              <li
                key={position.slug}
                className="rounded-2xl bg-ink/5 p-4 ring-1 ring-ink/10 sm:p-5"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex flex-1 items-start gap-4">
                    <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-post to-post-deep text-brass ring-1 ring-brass/30">
                      <PositionIcon name={position.icon} className="h-7 w-7" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-display text-2xl font-semibold leading-tight sm:text-3xl">
                        {position.title}
                      </h3>
                      <p className="mt-1 flex flex-wrap gap-x-3 gap-y-1 text-sm text-slate">
                        <span className="inline-flex items-center gap-1">
                          <ClockIcon className="h-4 w-4 text-brass" />
                          {position.type}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <PinIcon className="h-4 w-4 shrink-0 text-brass" />
                          {position.placement}
                        </span>
                      </p>
                    </div>
                  </div>
                  <Link
                    href={applyHref(position)}
                    aria-label={`Apply now for ${position.title}`}
                    className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-brass px-8 py-3 font-semibold text-ink transition-colors hover:bg-brass-soft"
                  >
                    Apply now
                  </Link>
                </div>

                {/* Tap to open, so the list stays short on phones */}
                <details className="group mt-4 border-t border-ink/10 pt-2">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 font-medium [&::-webkit-details-marker]:hidden">
                    <span>View details and requirements</span>
                    <span
                      aria-hidden="true"
                      className="text-2xl leading-none text-brass transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-2 leading-relaxed text-slate">
                    {position.summary}
                  </p>
                  <ul className="mt-4 grid gap-3 min-[400px]:grid-cols-2 lg:grid-cols-3">
                    {position.requirements.map((requirement) => (
                      <li key={requirement} className="flex items-center gap-3">
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-post text-brass">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        <span className="text-sm font-medium leading-snug sm:text-base">
                          {requirement}
                        </span>
                      </li>
                    ))}
                  </ul>
                </details>
              </li>
            ))}
          </ul>
        </div>

        {/* Branches */}
        <Reveal className="mt-4 sm:mt-5">
          <div className={cardClass}>
            <h2 className="font-display text-3xl font-bold sm:text-4xl">
              Our branches
            </h2>
            <ul className="mt-5 grid gap-2 sm:grid-cols-2 sm:gap-3">
              {branchChoices.map((branch, i) => (
                <li
                  key={branch}
                  className={`flex items-center gap-3 rounded-xl px-4 py-3 font-medium ${
                    i === 0
                      ? "bg-post text-fog sm:col-span-2"
                      : "bg-ink/5 ring-1 ring-ink/10"
                  }`}
                >
                  <PinIcon className="h-5 w-5 shrink-0 text-brass" />
                  <span>{branch} Branch</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Apply by email */}
        <Reveal className="mt-4 sm:mt-5">
          <div className="hero-bg rounded-3xl">
            <div className="relative z-10 px-5 py-8 text-center sm:px-10 md:py-12">
              <h2 className="font-display text-4xl font-bold sm:text-5xl">
                Apply by email
              </h2>
              <p className="mt-3 text-fog/80">Send your requirements to</p>
              <a
                href={mailHref}
                className="mt-1 inline-block text-xl font-semibold text-brass underline underline-offset-4 [overflow-wrap:anywhere] sm:text-3xl"
              >
                {applicationEmail}
              </a>
              <p className="glass mx-auto mt-4 max-w-md rounded-xl px-4 py-3 text-sm sm:text-base">
                Subject: <strong>Position – Branch – Full Name</strong>
              </p>
              <p className="mt-4 hidden text-sm text-fog/70 md:block">
                Not using Gmail? Copy the address above into your own email, or{" "}
                <a href={mailHref} className="underline underline-offset-4">
                  open your email app
                </a>
                .
              </p>
              <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
                {/* Phones: open the email app */}
                <a
                  href={mailHref}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 font-semibold text-ink transition-colors hover:bg-brass-soft md:hidden"
                >
                  <MailIcon className="h-5 w-5" />
                  Email your application
                </a>
                {/* Computers: open Gmail in a new tab */}
                <a
                  href={gmailHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden min-h-12 items-center justify-center gap-2 rounded-full bg-brass px-7 py-3 font-semibold text-ink transition-colors hover:bg-brass-soft md:inline-flex"
                >
                  <MailIcon className="h-5 w-5" />
                  Email with Gmail
                </a>
                <a
                  href={site.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-7 py-3 font-semibold"
                >
                  <FacebookIcon className="h-5 w-5" />
                  Find us on Facebook
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}