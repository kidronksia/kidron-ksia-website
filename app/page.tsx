import Link from "next/link";
import type { ReactNode } from "react";
import BusinessCard from "@/components/BusinessCard";
import HeroLogo from "@/components/HeroLogo";
import {
  ChatIcon,
  ClockIcon,
  FacebookIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "@/components/Icons";
import OfficeMap from "@/components/OfficeMap";
import Reveal from "@/components/Reveal";
import ServicesSlider from "@/components/ServicesSlider";
import { businesses } from "@/lib/businesses";
import { applyHref, positions } from "@/lib/careers";
import { site } from "@/lib/site";

const linkClass =
  "font-medium text-ink underline decoration-brass decoration-2 underline-offset-4 hover:text-brass";

// Numbers come from the company data, so they stay correct if it changes.
const officeCount = 1 + site.branchOffices.length;
const serviceCount = site.serviceGroups.reduce(
  (total, group) => total + group.items.length,
  0
);

function ContactCard({
  icon,
  title,
  children,
  iconHref,
  iconLabel,
  external = false,
}: {
  icon: ReactNode;
  title: string;
  children: ReactNode;
  iconHref?: string;
  iconLabel?: string;
  external?: boolean;
}) {
  const box =
    "mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-post text-brass sm:h-12 sm:w-12";
  return (
    <div className="h-full rounded-2xl border border-ink/10 bg-fog p-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-post/10 sm:p-6">
      {iconHref ? (
        <a
          href={iconHref}
          aria-label={iconLabel}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className={`${box} transition duration-200 hover:scale-110 hover:bg-brass hover:text-post`}
        >
          {icon}
        </a>
      ) : (
        <div className={box}>{icon}</div>
      )}
      <h3 className="mt-3 font-display text-xl font-semibold sm:mt-4 sm:text-2xl">
        {title}
      </h3>
      <div className="mt-2 space-y-1 break-words text-sm sm:text-base">
        {children}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-bg hero-fade">
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 px-4 pb-28 pt-12 sm:px-6 md:min-h-[min(100svh,64rem)] md:grid-cols-[1.5fr_1fr] md:gap-10 md:pb-32 md:pt-16">
          <div className="text-center md:text-left">
            <h1 className="fade-up mx-auto max-w-3xl font-display text-5xl font-bold leading-[1.05] sm:text-6xl md:mx-0 xl:text-7xl">
              Security and investigation services.{" "}
              <span className="block whitespace-nowrap bg-gradient-to-r from-brass to-brass-soft bg-clip-text text-transparent [font-size:min(2.9rem,10.5vw)] sm:inline sm:whitespace-normal sm:[font-size:inherit]">
                We serve to protect.
              </span>
            </h1>
            <p
              className="fade-up mx-auto mt-6 max-w-xl text-lg leading-relaxed text-fog/80 md:mx-0"
              style={{ animationDelay: "150ms" }}
            >
              {site.name} provides guards, investigations, and security
              assessments. Tell us what you need and we will get back to you.
            </p>
            <div
              className="fade-up mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center md:justify-start"
              style={{ animationDelay: "300ms" }}
            >
              <Link
                href="/appointment"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-brass px-7 py-3 font-semibold text-ink shadow-lg shadow-brass/20 transition-colors hover:bg-brass-soft"
              >
                Inquire Now
              </Link>
              <a
                href="#services"
                className="glass inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 font-semibold transition-colors hover:border-brass hover:text-brass"
              >
                See our services
              </a>
            </div>
          </div>

          {/* Logo: small above the text on phones, beside it on larger screens */}
          <div
            className="fade-up order-first flex justify-center md:order-none md:justify-end"
            style={{ animationDelay: "250ms" }}
          >
            <HeroLogo />
          </div>
        </div>
      </section>

      {/* Services slider */}
      <ServicesSlider />

      {/* Our businesses */}
      <section className="hero-bg">
        <div className="relative z-10 mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-24">
          <Reveal>
            <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <div>
                <h2 className="font-display text-4xl font-bold sm:text-5xl">
                  Our businesses
                </h2>
                <p className="mt-2 max-w-xl text-lg text-fog/80">
                  {site.name} and its affiliated businesses, all in San Fernando
                  City, La Union.
                </p>
              </div>
              <Link
                href="/businesses"
                className="glass inline-flex min-h-12 shrink-0 items-center justify-center rounded-full px-7 py-3 font-semibold transition-colors hover:border-brass hover:text-brass"
              >
                See all businesses
              </Link>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {businesses.map((business, i) => (
              <Reveal
                key={business.slug}
                className="h-full"
                delay={(i % 3) * 100}
              >
                <BusinessCard business={business} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How to reach us */}
      <section className="bg-paper">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-24">
          <Reveal>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              Call, message, or visit us
            </h2>
            <p className="mt-2 max-w-xl text-lg text-slate">
              Reach us the way that is easiest for you. You can also send an
              inquiry online.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
            <Reveal delay={0}>
              <ContactCard
                title="Call or text"
                iconHref={site.mobileNumbers[0].href}
                iconLabel="Call us"
                icon={<PhoneIcon className="h-6 w-6" />}
              >
                {site.mobileNumbers.map((n) => (
                  <p key={n.href}>
                    <a href={n.href} className={linkClass}>
                      {n.display}
                    </a>
                  </p>
                ))}
              </ContactCard>
            </Reveal>

            <Reveal delay={100}>
              <ContactCard
                title="Email"
                iconHref={`mailto:${site.emails[0]}`}
                iconLabel="Send us an email"
                icon={<MailIcon className="h-6 w-6" />}
              >
                {site.emails.map((email) => (
                  <p key={email}>
                    <a href={`mailto:${email}`} className={linkClass}>
                      {email}
                    </a>
                  </p>
                ))}
              </ContactCard>
            </Reveal>

            <Reveal delay={200}>
              <ContactCard
                title="Facebook"
                iconHref={site.facebookUrl}
                iconLabel="Open our Facebook page"
                external
                icon={<FacebookIcon className="h-6 w-6" />}
              >
                <p>
                  <a
                    href={site.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Message us on our page
                  </a>
                </p>
              </ContactCard>
            </Reveal>

            <Reveal delay={300}>
              <ContactCard
                title="Visit the office"
                iconHref={site.map.openUrl}
                iconLabel="Open the office location in Google Maps"
                external
                icon={<PinIcon className="h-6 w-6" />}
              >
                {site.addressLines.map((line) => (
                  <p key={line} className="text-slate">
                    {line}
                  </p>
                ))}
              </ContactCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why clients choose us */}
      <div className="bg-fog">
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Why clients choose us
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
          {/* Since 1994 */}
          <Reveal className="h-full md:col-span-2">
            <div className="hero-bg flex h-full flex-col justify-center rounded-2xl p-7 sm:p-9">
              <div className="relative z-10">
                <p className="bg-gradient-to-r from-brass to-brass-soft bg-clip-text font-display text-7xl font-bold leading-none text-transparent sm:text-8xl">
                  {site.established}
                </p>
                <h3 className="mt-3 font-display text-3xl font-semibold">
                  Serving clients since {site.established}
                </h3>
                <p className="mt-2 max-w-lg text-lg leading-relaxed text-fog/80">
                  Over three decades of security and investigation work, run
                  from our main office in San Fernando City, La Union.
                </p>
              </div>
            </div>
          </Reveal>

          {/* Offices */}
          <Reveal className="h-full" delay={100}>
            <div className="h-full rounded-2xl bg-paper p-7 shadow-sm ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-post/10">
              <p className="font-display text-6xl font-bold leading-none text-brass">
                {officeCount}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold">
                Office locations
              </h3>
              <p className="mt-2 leading-relaxed text-slate">
                Our main office in San Fernando City, plus branches in{" "}
                {site.branchOffices.slice(0, -1).join(", ")}, and{" "}
                {site.branchOffices[site.branchOffices.length - 1]}.
              </p>
            </div>
          </Reveal>

          {/* Services */}
          <Reveal className="h-full" delay={100}>
            <div className="h-full rounded-2xl bg-paper p-7 shadow-sm ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-post/10">
              <p className="font-display text-6xl font-bold leading-none text-brass">
                {serviceCount}
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold">
                Services under one roof
              </h3>
              <p className="mt-2 leading-relaxed text-slate">
                From security guards and escorts to a full range of
                investigations, all from one agency.
              </p>
            </div>
          </Reveal>

          {/* Easy to reach */}
          <Reveal className="h-full md:col-span-2" delay={200}>
            <div className="flex h-full flex-col justify-center gap-5 rounded-2xl bg-brass/15 p-7 ring-1 ring-brass/30 sm:flex-row sm:items-center sm:justify-between sm:p-9">
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-post text-brass">
                  <ChatIcon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-display text-2xl font-semibold">
                    Easy to reach
                  </h3>
                  <p className="mt-1 max-w-md leading-relaxed text-slate">
                    Call, text, email, or message us on Facebook, and we will
                    get back to you.
                  </p>
                </div>
              </div>
              <Link
                href="/contact"
                className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-post px-7 py-3 font-semibold text-fog transition-colors hover:bg-post-deep"
              >
                Contact us
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
      </div>

      {/* We're hiring */}
      <section className="bg-fog px-4 pb-14 sm:px-6 md:pb-24">
        <Reveal className="mx-auto max-w-6xl">
          <div className="hero-bg rounded-3xl">
            <div className="relative z-10 grid items-center gap-8 px-5 py-10 sm:px-10 md:py-14 lg:grid-cols-[1fr_1.1fr] lg:gap-14 lg:px-14">
              <div>
                <h2 className="font-display text-4xl font-bold sm:text-5xl">
                  We’re{" "}
                  <span className="bg-gradient-to-r from-brass to-brass-soft bg-clip-text text-transparent">
                    hiring
                  </span>
                </h2>
                <p className="mt-3 max-w-md text-lg leading-relaxed text-fog/80">
                  Join the Kidron team. We have openings for security guards
                  and other positions.
                </p>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/careers"
                    className="inline-flex min-h-12 items-center justify-center rounded-full bg-brass px-7 py-3 font-semibold text-ink shadow-lg shadow-brass/20 transition-colors hover:bg-brass-soft"
                  >
                    See open positions
                  </Link>
                  <Link
                    href={applyHref()}
                    className="glass inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 font-semibold transition-colors hover:border-brass hover:text-brass"
                  >
                    Apply now
                  </Link>
                </div>
              </div>

              <ul className="grid gap-3 sm:grid-cols-2">
                {positions.map((position) => (
                  <li key={position.slug}>
                    <Link
                      href={applyHref(position)}
                      className="glass block h-full rounded-xl px-4 py-3 transition-colors hover:border-brass"
                    >
                      <span className="block font-display text-xl font-semibold leading-tight">
                        {position.title}
                      </span>
                      <span className="mt-1 block text-sm leading-snug text-fog/70">
                        {position.placement}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Find our office */}
      <section className="bg-paper">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-14 sm:px-6 md:py-24 lg:grid-cols-[1fr_1.5fr]">
          <Reveal>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              Find our office
            </h2>
            <address className="mt-4 text-lg not-italic leading-relaxed text-slate">
              {site.addressLines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={site.map.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-brass px-7 py-3 font-semibold text-ink transition-colors hover:bg-brass-soft"
            >
              Get directions
            </a>
          </Reveal>

          <Reveal delay={100}>
            <div className="overflow-hidden rounded-3xl shadow-xl shadow-post/10 ring-1 ring-ink/10">
              <OfficeMap className="h-80 w-full md:h-[26rem]" />
              <div className="flex items-center gap-2 bg-paper px-5 py-3 text-slate">
                <ClockIcon className="h-5 w-5 shrink-0 text-brass" />
                <span>
                  Open {site.hours.days}, {site.hours.time}
                </span>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Closing call to action */}
      <section className="px-4 pb-16 sm:px-6 md:pb-24">
        <Reveal className="mx-auto max-w-6xl">
          <div className="hero-bg rounded-3xl px-6 py-12 sm:px-12 md:py-16">
            <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-display text-4xl font-bold sm:text-5xl">
                  Not sure what you need?
                </h2>
                <p className="mt-2 max-w-lg text-lg text-fog/80">
                  Send an inquiry and we will call you back to talk
                  it through.
                </p>
              </div>
              <Link
                href="/appointment"
                className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-brass px-8 py-3 text-lg font-semibold text-ink shadow-lg shadow-brass/20 transition-colors hover:bg-brass-soft"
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