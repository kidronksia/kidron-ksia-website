import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import {
  ChevronIcon,
  ClockIcon,
  FacebookIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/Icons";
import Reveal from "@/components/Reveal";
import { businesses, getBusiness, type Business } from "@/lib/businesses";
import { site, type Phone } from "@/lib/site";

type Props = { params: Promise<{ slug: string }> };

// Business pages are built ahead of time (see generateStaticParams below),
// so it is fine for navigation to wait for them. This silences the
// "URL data outside of Suspense" insight in the dev overlay.
export const instant = false;

export function generateStaticParams() {
  return businesses.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const business = getBusiness(slug);
  if (!business) return {};
  return { title: business.name, description: business.summary };
}

const linkClass =
  "font-medium text-ink underline decoration-current decoration-2 underline-offset-4 hover:opacity-70";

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

function PhoneList({ title, phones }: { title: string; phones: Phone[] }) {
  return (
    <div className="min-w-0">
      <p className="text-sm text-slate">{title}</p>
      {phones.map((p) => (
        <p key={p.href} className="leading-snug">
          {p.label && <span className="block text-xs text-slate">{p.label}</span>}
          <a href={p.href} className={linkClass}>
            {p.display}
          </a>
        </p>
      ))}
    </div>
  );
}

function ContactRow({
  icon,
  label,
  business,
  children,
}: {
  icon: ReactNode;
  label: string;
  business: Business;
  children: ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <span
        className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg"
        style={{
          backgroundColor: business.theme.dark,
          color: business.theme.accent,
        }}
      >
        {icon}
      </span>
      <div className="min-w-0 flex-1">
        <p className="font-display text-lg font-semibold leading-tight">
          {label}
        </p>
        <div className="mt-1 break-words text-sm sm:text-base">{children}</div>
      </div>
    </li>
  );
}

export default async function BusinessPage({ params }: Props) {
  const { slug } = await params;
  const business = getBusiness(slug);
  if (!business) notFound();

  const t = business.theme;
  const { contact } = business;
  const consultHref = `/appointment?business=${business.slug}`;
  const glow = t.secondary ?? t.accent;

  const heroStyle = {
    backgroundColor: t.deep,
    backgroundImage: `radial-gradient(48rem 32rem at 88% 35%, ${t.accent}47, transparent 62%), radial-gradient(40rem 30rem at 100% 100%, ${glow}38, transparent 62%), radial-gradient(44rem 28rem at 0% 0%, ${t.accentSoft}30, transparent 62%), linear-gradient(160deg, ${t.deep} 0%, ${t.dark} 55%, ${t.deep} 100%)`,
  };
  const accentButton = { backgroundColor: t.accent, color: t.onAccent };
  // Thin line in the business color along the top of each card
  const cardClass =
    "rounded-2xl border-t-4 shadow-xl shadow-black/10 ring-1 ring-ink/10";
  // Soft card color: the business tint with only a little white mixed in
  const cardStyle = {
    borderTopColor: t.accent,
    backgroundColor: `color-mix(in srgb, ${t.tint} 70%, white)`,
  };

  return (
    <div style={{ backgroundColor: t.tint }}>
      {/* Title band. The cards below overlap its bottom edge. */}
      <section className="hero-bg" style={heroStyle}>
        <div className="relative z-10 mx-auto max-w-6xl px-4 pb-28 pt-8 sm:px-6 md:pb-32 md:pt-10">
          <Link
            href="/businesses"
            className="inline-flex items-center gap-1 text-sm font-medium text-fog/80 hover:text-fog"
          >
            <ChevronIcon direction="left" className="h-4 w-4" />
            All businesses
          </Link>

          <div className="mt-6 flex flex-col items-center gap-8 text-center md:flex-row md:text-left">
            {/* Logo in a soft circular badge with a ring and glow in the business color */}
            <div className="fade-up relative shrink-0">
              <div
                aria-hidden="true"
                className="absolute -inset-5 rounded-full opacity-40 blur-2xl"
                style={{ backgroundColor: t.accent }}
              />
              <div
                className="relative h-44 w-44 overflow-hidden rounded-full sm:h-52 sm:w-52"
                style={{
                  backgroundColor: t.tint,
                  boxShadow: `0 0 0 4px ${t.accent}, 0 24px 48px -12px rgba(0, 0, 0, 0.6)`,
                }}
              >
                <Image
                  src={business.logo}
                  alt={business.logoAlt}
                  fill
                  priority
                  sizes="208px"
                  className="object-contain mix-blend-multiply"
                  style={{ padding: `${business.logoPadding ?? 12}%` }}
                />
              </div>
            </div>

            <div>
              <h1
                className="fade-up font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl"
                style={{ animationDelay: "100ms" }}
              >
                {business.name}
              </h1>
              {business.tagline && (
                <p
                  className="fade-up mx-auto mt-3 max-w-2xl text-lg leading-relaxed md:mx-0"
                  style={{ animationDelay: "200ms", color: t.accentSoft }}
                >
                  {business.tagline}
                </p>
              )}

              <ul
                className="fade-up mt-4 flex flex-wrap justify-center gap-2 md:justify-start"
                style={{ animationDelay: "250ms" }}
              >
                {business.license.licensed && (
                  <li className="glass rounded-full px-4 py-1.5 text-sm font-medium">
                    Licensed with permits
                  </li>
                )}
                {business.established && (
                  <li className="glass rounded-full px-4 py-1.5 text-sm font-medium">
                    Est. {business.established}
                  </li>
                )}
              </ul>

              <div
                className="fade-up mt-6 flex justify-center md:justify-start"
                style={{ animationDelay: "300ms" }}
              >
                <Link
                  href={consultHref}
                  style={accentButton}
                  className="inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 font-semibold shadow-lg transition hover:brightness-110"
                >
                  Inquire Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10 mx-auto -mt-16 max-w-6xl px-4 pb-10 sm:px-6 md:-mt-20 md:pb-14">
        <div className="grid items-start gap-4 sm:gap-5 lg:grid-cols-[1.5fr_1fr]">
          {/* Left: about and services, stacked so there is no empty space */}
          <div className="space-y-4 sm:space-y-5">
            <Reveal>
              <div className={`${cardClass} p-5 sm:p-7`} style={cardStyle}>
                <h2 className="font-display text-3xl font-semibold">About</h2>
                <p className="mt-3 text-lg leading-relaxed text-slate">
                  {business.description}
                </p>
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div className={`${cardClass} p-5 sm:p-7`} style={cardStyle}>
                <h2 className="font-display text-3xl font-semibold">
                  What we offer
                </h2>
                <ul className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
                  {business.services.map((service) => (
                    <li key={service} className="flex items-center gap-3">
                      <span
                        className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
                        style={accentButton}
                      >
                        <CheckIcon className="h-4 w-4" />
                      </span>
                      <span className="leading-snug">{service}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Right: contact, stays in view while scrolling on large screens */}
          <Reveal delay={150} className="lg:sticky lg:top-24">
            <div className={`${cardClass} p-5 sm:p-7`} style={cardStyle}>
              <h2 className="font-display text-3xl font-semibold">Contact</h2>
              <ul className="mt-5 space-y-5">
                <ContactRow
                  icon={<PhoneIcon className="h-5 w-5" />}
                  label="Phone"
                  business={business}
                >
                  <div className="grid grid-cols-2 gap-x-4">
                    <PhoneList title="Landline" phones={contact.landlines} />
                    <PhoneList title="Cellphone" phones={contact.mobiles} />
                  </div>
                </ContactRow>

                <ContactRow
                  icon={<MailIcon className="h-5 w-5" />}
                  label="Email"
                  business={business}
                >
                  {contact.emails.map((email) => (
                    <p key={email}>
                      <a href={`mailto:${email}`} className={linkClass}>
                        {email}
                      </a>
                    </p>
                  ))}
                </ContactRow>

                <ContactRow
                  icon={<FacebookIcon className="h-5 w-5" />}
                  label="Facebook"
                  business={business}
                >
                  <a
                    href={contact.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Open Facebook page
                  </a>
                </ContactRow>

                <ContactRow
                  icon={<PinIcon className="h-5 w-5" />}
                  label="Address"
                  business={business}
                >
                  <address className="not-italic text-slate">
                    {contact.addressLines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                </ContactRow>
              </ul>
            </div>
          </Reveal>
        </div>

        {/* Map */}
        <Reveal className="mt-4 sm:mt-5" delay={100}>
          <div className={`${cardClass} overflow-hidden`} style={cardStyle}>
            <div className="flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between sm:px-7">
              <div>
                <h2 className="font-display text-3xl font-semibold">
                  Find us
                </h2>
                <address className="mt-1 not-italic text-slate">
                  {contact.addressLines.join(" ")}
                </address>
              </div>
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={business.map.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={accentButton}
                  className="inline-flex min-h-11 items-center justify-center rounded-full px-6 py-2 font-semibold transition hover:brightness-110"
                >
                  Get directions
                </a>
                <a
                  href={business.map.openUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
            <iframe
              title={`Map showing the location of ${business.name}`}
              src={business.map.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-64 w-full border-0 md:h-80"
            />
            <div className="flex items-center gap-2 border-t border-ink/10 px-5 py-3 text-slate sm:px-7">
              <ClockIcon className="h-5 w-5 shrink-0 text-brass" />
              <span>
                Open {site.hours.days}, {site.hours.time}
              </span>
            </div>
          </div>
        </Reveal>
      </div>

      {/* Closing call to action */}
      <section className="px-4 pb-12 sm:px-6 md:pb-16">
        <Reveal className="mx-auto max-w-6xl">
          <div
            className="hero-bg rounded-3xl px-5 py-8 sm:px-12 md:py-10"
            style={heroStyle}
          >
            <div className="relative z-10 flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-display text-3xl font-bold sm:text-4xl">
                  Interested in {business.name}?
                </h2>
                <p className="mt-1 max-w-lg text-lg text-fog/80">
                  Send an inquiry and we will call you back to talk
                  it through.
                </p>
              </div>
              <Link
                href={consultHref}
                style={accentButton}
                className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full px-8 py-3 text-lg font-semibold shadow-lg transition hover:brightness-110"
              >
                Inquire Now
              </Link>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}