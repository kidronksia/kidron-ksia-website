import type { Metadata } from "next";
import Link from "next/link";
import BusinessCard from "@/components/BusinessCard";
import Reveal from "@/components/Reveal";
import { businesses } from "@/lib/businesses";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Our Businesses",
  description:
    "Kidron Security Investigation Agency and its affiliated businesses in San Fernando City, La Union: security supplies, bookkeeping, manpower services, airsoft supplies, and gun repair.",
};

export default function BusinessesPage() {
  return (
    // One continuous dark background for the whole page, with soft glows in
    // the colors of the businesses behind the cards.
    <div className="hero-bg">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-brass/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 top-[45%] h-96 w-96 rounded-full bg-sky-500/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-40 left-1/3 h-80 w-80 rounded-full bg-red-600/20 blur-3xl"
      />

      {/* Title */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 pb-10 pt-12 sm:px-6 md:pb-14 md:pt-16">
        <h1 className="fade-up font-display text-5xl font-bold sm:text-6xl">
          Our businesses
        </h1>
        <p
          className="fade-up mt-4 max-w-2xl text-lg leading-relaxed text-fog/80"
          style={{ animationDelay: "150ms" }}
        >
          {site.name} and its affiliated businesses. Choose a business to see what
          it offers and how to reach it.
        </p>
      </section>

      {/* Cards and inquiry strip */}
      <section className="relative z-10 mx-auto max-w-6xl px-4 pb-16 sm:px-6 md:pb-24">
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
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

        <Reveal className="mt-10 md:mt-14">
          <div className="glass rounded-3xl px-5 py-10 sm:px-12 md:py-14">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-display text-4xl font-bold sm:text-5xl">
                  Not sure which one you need?
                </h2>
                <p className="mt-2 max-w-lg text-lg text-fog/80">
                  Send an inquiry and tell us what you are looking
                  for. We will point you to the right business and call you
                  back.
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
    </div>
  );
}