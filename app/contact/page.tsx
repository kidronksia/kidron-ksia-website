import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import {
  ClockIcon,
  FacebookIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/Icons";
import OfficeMap from "@/components/OfficeMap";
import Reveal from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Call, text, email, message us on Facebook, or visit the Kidron Security Investigation Agency office in San Fernando City, La Union.",
};

// A full-width row that is easy to tap with a thumb
const rowClass =
  "flex min-h-12 items-center justify-between gap-3 rounded-xl bg-ink/5 px-4 py-3 font-medium text-ink ring-1 ring-ink/10 transition-colors hover:bg-brass/15 hover:ring-brass/50";

const actionClass =
  "flex min-h-20 flex-col items-center justify-center gap-1.5 rounded-2xl px-2 py-3 text-sm font-semibold transition-colors";

function ContactCard({
  icon,
  title,
  note,
  children,
}: {
  icon: ReactNode;
  title: string;
  note: string;
  children: ReactNode;
}) {
  return (
    <div className="flex h-full flex-col rounded-2xl bg-paper p-4 shadow-xl shadow-post/10 ring-1 ring-ink/10 sm:p-6">
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-post text-brass sm:h-12 sm:w-12">
          {icon}
        </span>
        <div className="min-w-0">
          <h2 className="font-display text-2xl font-semibold leading-tight">
            {title}
          </h2>
          <p className="text-sm text-slate">{note}</p>
        </div>
      </div>
      <div className="mt-4 space-y-2">{children}</div>
    </div>
  );
}

export default function ContactPage() {
  const mainMobile = site.mobileNumbers[0];

  return (
    <>
      {/* Page title, with one-tap buttons on phones */}
      <section className="hero-bg">
        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-28 pt-10 sm:px-6 md:pb-36 md:pt-16">
          <h1 className="fade-up font-display text-5xl font-bold sm:text-6xl">
            Contact us
          </h1>
          <p
            className="fade-up mt-3 max-w-xl text-lg leading-relaxed text-fog/80 sm:mt-4"
            style={{ animationDelay: "150ms" }}
          >
            Call, text, email, message us on Facebook, or visit the office.
            Pick whatever is easiest for you.
          </p>

          <div
            className="fade-up mt-6 grid grid-cols-3 gap-2 md:hidden"
            style={{ animationDelay: "250ms" }}
          >
            <a href={mainMobile.href} className={`${actionClass} bg-brass text-ink`}>
              <PhoneIcon className="h-6 w-6" />
              Call
            </a>
            <a
              href={mainMobile.href.replace("tel:", "sms:")}
              className={`${actionClass} glass`}
            >
              <MailIcon className="h-6 w-6 text-brass" />
              Text
            </a>
            <a
              href={site.map.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${actionClass} glass`}
            >
              <PinIcon className="h-6 w-6 text-brass" />
              Directions
            </a>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 pb-12 sm:px-6 md:-mt-24 md:pb-24">
        {/* Ways to reach us */}
        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          <Reveal className="h-full">
            <ContactCard
              title="Call or text"
              note="Tap a number to call"
              icon={<PhoneIcon className="h-6 w-6" />}
            >
              {site.mobileNumbers.map((n) => (
                <a key={n.href} href={n.href} className={rowClass}>
                  <span>{n.display}</span>
                  <PhoneIcon className="h-5 w-5 shrink-0 text-brass" />
                </a>
              ))}
            </ContactCard>
          </Reveal>

          <Reveal className="h-full" delay={100}>
            <ContactCard
              title="Email"
              note="Tap an address to write to us"
              icon={<MailIcon className="h-6 w-6" />}
            >
              {site.emails.map((email) => (
                <a key={email} href={`mailto:${email}`} className={rowClass}>
                  <span className="min-w-0 text-sm [overflow-wrap:anywhere] sm:text-base">
                    {email}
                  </span>
                  <MailIcon className="h-5 w-5 shrink-0 text-brass" />
                </a>
              ))}
            </ContactCard>
          </Reveal>

          <Reveal className="h-full" delay={200}>
            <ContactCard
              title="Facebook"
              note="Send us a message anytime"
              icon={<FacebookIcon className="h-6 w-6" />}
            >
              <a
                href={site.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={rowClass}
              >
                <span>Open our Facebook page</span>
                <FacebookIcon className="h-5 w-5 shrink-0 text-brass" />
              </a>
            </ContactCard>
          </Reveal>
        </div>

        {/* Office: details on top, wide map in the middle, phones underneath */}
        <Reveal className="mt-4 sm:mt-5">
          <div className="overflow-hidden rounded-3xl bg-paper shadow-xl shadow-post/10 ring-1 ring-ink/10">
            <div className="hero-bg">
              <div className="relative z-10 flex flex-col gap-6 p-5 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
                <div>
                  <h2 className="font-display text-3xl font-bold sm:text-4xl">
                    Visit our office
                  </h2>
                  <div className="mt-4 flex items-start gap-3">
                    <PinIcon className="mt-1 h-5 w-5 shrink-0 text-brass" />
                    <address className="not-italic leading-relaxed text-fog/80">
                      {site.addressLines.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                    </address>
                  </div>
                  <p className="mt-3 flex items-start gap-3 text-fog/80">
                    <ClockIcon className="mt-0.5 h-5 w-5 shrink-0 text-brass" />
                    <span>
                      Open {site.hours.days}, {site.hours.time}
                    </span>
                  </p>
                </div>

                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                  <a
                    href={site.map.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-brass px-7 py-3 font-semibold text-ink transition-colors hover:bg-brass-soft"
                  >
                    Get directions
                  </a>
                  <a
                    href={site.map.openUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 font-semibold"
                  >
                    Open in Google Maps
                  </a>
                </div>
              </div>
            </div>

            <div className="flex h-64 flex-col border-y-4 border-brass sm:h-80 lg:h-96">
              <OfficeMap className="h-full w-full flex-1" />
            </div>

            <div className="p-4 sm:p-8">
              <h3 className="font-display text-2xl font-semibold">
                Office phones
              </h3>
              <ul className="mt-4 grid gap-3 min-[360px]:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
                {site.officePhones.map((p) => (
                  <li key={p.href}>
                    <a
                      href={p.href}
                      className="flex h-full flex-col items-center gap-2 rounded-2xl bg-ink/5 px-2 py-4 text-center ring-1 ring-ink/10 transition-colors hover:bg-brass/15 hover:ring-brass/50"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-post text-brass">
                        <PhoneIcon className="h-5 w-5" />
                      </span>
                      <span className="text-xs text-slate sm:text-sm">
                        {p.label}
                      </span>
                      <span className="mt-auto text-sm font-semibold text-ink sm:text-lg">
                        {p.display}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>

        {/* Online request */}
        <Reveal className="mt-4 sm:mt-5">
          <div className="hero-bg rounded-2xl px-5 py-7 sm:px-7 sm:py-8 md:px-10">
            <div className="relative z-10 flex flex-col gap-5 text-center md:flex-row md:items-center md:justify-between md:text-left">
              <div>
                <h2 className="font-display text-3xl font-bold">
                  Prefer to send an inquiry?
                </h2>
                <p className="mx-auto mt-2 max-w-lg leading-relaxed text-fog/80 md:mx-0">
                  Tell us what you need and we will call you back to talk it
                  through.
                </p>
              </div>
              <Link
                href="/appointment"
                className="inline-flex min-h-12 w-full shrink-0 items-center justify-center rounded-full bg-brass px-7 py-3 font-semibold text-ink transition-colors hover:bg-brass-soft sm:w-auto sm:self-center"
              >
                Inquire Now
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}