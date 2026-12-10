import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PinIcon, ServiceIcon, ShieldMark } from "@/components/Icons";
import Reveal from "@/components/Reveal";
import { businesses } from "@/lib/businesses";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kidron Security Investigation Agency, OPC. has provided security and investigation services from San Fernando City, La Union since 1994.",
};

// The CEO message headline, split at the colon so the second half can be gold
const headlineSplit = site.ceoMessage.headline.indexOf(": ");
const headlineLead =
  headlineSplit > -1
    ? site.ceoMessage.headline.slice(0, headlineSplit + 1)
    : site.ceoMessage.headline;
const headlineEmphasis =
  headlineSplit > -1 ? site.ceoMessage.headline.slice(headlineSplit + 2) : "";

const serviceCount = site.serviceGroups.reduce(
  (total, group) => total + group.items.length,
  0
);
const officeCount = 1 + site.branchOffices.length;

const stats = [
  { value: String(site.established), label: "Year established" },
  { value: String(officeCount), label: "Office locations" },
  { value: String(serviceCount), label: "Services offered" },
];

const timeline = [
  {
    label: String(site.established),
    text: `${site.legalName} is established, with its main office in San Fernando City, La Union.`,
  },
  {
    label: "Branches",
    text: `Branch offices open in ${site.branchOffices
      .slice(0, -1)
      .join(", ")}, and ${site.branchOffices[site.branchOffices.length - 1]}.`,
  },
  {
    label: "Today",
    text: `${serviceCount} services across security and investigation, with ${
      businesses.length - 1
    } affiliated businesses under the Kidron name.`,
  },
];

const guardPhoto = "/images/about/security-guard-services.jpg";

export default function AboutPage() {
  return (
    <>
      {/* Hero with the key numbers */}
      <section className="hero-bg hero-fade">
        {/* Group photo: shown above the text on phones, behind it on wider screens */}
        <div className="relative aspect-[4/3] w-full md:absolute md:inset-0 md:aspect-auto">
          <Image
            src={guardPhoto}
            alt="Kidron security guards in uniform in a group photo"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_60%]"
          />
          {/* Dark shading so the text stays readable */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0f1a15] via-[#0f1a15]/10 to-transparent md:bg-gradient-to-r md:from-[#0f1a15] md:via-[#0f1a15]/70 md:to-[#0f1a15]/20"
          />
        </div>

        <div className="relative z-10 mx-auto -mt-10 max-w-6xl px-4 pb-32 sm:px-6 md:mt-0 md:flex md:w-full md:min-h-[40rem] md:flex-col md:justify-center md:pb-36 md:pt-20">
          <h1 className="fade-up font-display text-5xl font-bold sm:text-6xl md:text-7xl">
            About us
          </h1>
          <p
            className="fade-up mt-4 max-w-2xl text-xl leading-relaxed text-fog/80 sm:text-2xl"
            style={{ animationDelay: "150ms" }}
          >
            Protecting people, property, and businesses{" "}
            <span className="bg-gradient-to-r from-brass to-brass-soft bg-clip-text font-semibold text-transparent">
              since {site.established}
            </span>
            .
          </p>

          <div className="mt-10 grid max-w-3xl grid-cols-3 gap-3 sm:gap-5">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className="fade-up glass rounded-2xl p-4 text-center sm:p-6"
                style={{ animationDelay: `${300 + i * 100}ms` }}
              >
                <p className="bg-gradient-to-b from-brass-soft to-brass bg-clip-text font-display text-4xl font-bold leading-none text-transparent sm:text-6xl">
                  {stat.value}
                </p>
                <p className="mt-2 text-xs text-fog/80 sm:text-base">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our story */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-24">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <Reveal>
            <h2 className="font-display text-4xl font-bold sm:text-5xl">
              Our story
            </h2>
            <div className="mt-4 space-y-4 text-lg leading-relaxed text-slate">
              <p>
                {site.legalName} was established in {site.established} and has
                its main office in San Fernando City, La Union. Over the years
                it has grown to offer a full range of security and
                investigation services, from security guards and close-in
                protection to background and confidential investigations.
              </p>
              <p>
                Today we serve clients from our main office and from branch
                offices in {site.branchOffices.slice(0, -1).join(", ")}, and{" "}
                {site.branchOffices[site.branchOffices.length - 1]}. Our motto
                says it plainly: {site.motto.toLowerCase()}.
              </p>
            </div>
          </Reveal>

          {/* Timeline */}
          <Reveal delay={100}>
            <div className="rounded-2xl bg-paper p-6 shadow-xl shadow-post/10 ring-1 ring-ink/10 sm:p-8">
              <ol className="relative space-y-8 border-l-2 border-brass/40 pl-8">
                {timeline.map((item) => (
                  <li key={item.label} className="relative">
                    <span className="absolute -left-[2.55rem] top-1.5 h-4 w-4 rounded-full bg-brass ring-4 ring-paper" />
                    <p className="font-display text-3xl font-bold text-brass">
                      {item.label}
                    </p>
                    <p className="mt-1 leading-relaxed text-slate">
                      {item.text}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Message from the President & CEO */}
      <section className="px-4 sm:px-6">
        <Reveal className="mx-auto max-w-6xl">
          <div className="hero-bg rounded-3xl">
            {/* Large faint quotation mark in the corner */}
            <svg
              aria-hidden="true"
              viewBox="0 0 64 64"
              className="pointer-events-none absolute -right-4 -top-4 h-40 w-40 text-brass opacity-10 sm:h-56 sm:w-56"
              fill="currentColor"
            >
              <path d="M8 36c0-12 6-21 18-24l2 5c-6 2-9 6-9.5 11H28v20H8V36zm28 0c0-12 6-21 18-24l2 5c-6 2-9 6-9.5 11H56v20H36V36z" />
            </svg>

            <div className="relative z-10 grid gap-8 px-5 py-10 sm:px-10 md:py-14 lg:grid-cols-[auto_1fr] lg:gap-14 lg:px-14">
              {/* Company emblem and title */}
              <div className="flex flex-col items-center text-center lg:w-56">
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 rounded-full bg-brass/30 blur-2xl"
                  />
                  <Image
                    src="/images/kidron-ksia-logo.jpg"
                    alt="Kidron Security Investigation Agency logo"
                    width={176}
                    height={176}
                    className="relative h-32 w-32 rounded-full shadow-2xl shadow-black/50 ring-4 ring-brass/60 lg:h-44 lg:w-44"
                  />
                </div>
                <p className="mt-5 font-display text-2xl font-semibold text-brass">
                  {site.leader.title}
                </p>
                <p className="mt-1 text-sm leading-snug text-fog/70">
                  {site.legalName}
                </p>
              </div>

              {/* The message */}
              <div className="lg:border-l lg:border-white/10 lg:pl-14">
                <p className="glass inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium">
                  <ShieldMark className="h-4 w-4 text-brass" />
                  A message from our {site.leader.title}
                </p>

                <h2 className="mt-5 font-display text-3xl font-bold leading-[1.1] sm:text-4xl lg:text-5xl">
                  {headlineLead}
                  {headlineEmphasis && (
                    <>
                      {" "}
                      <span className="bg-gradient-to-r from-brass to-brass-soft bg-clip-text text-transparent">
                        {headlineEmphasis}
                      </span>
                    </>
                  )}
                </h2>

                <div className="mt-6 space-y-4 border-l-2 border-brass/50 pl-5 text-lg leading-relaxed text-fog/80">
                  {site.ceoMessage.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* What we offer */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-24">
        <Reveal>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            What we offer
          </h2>
          <p className="mt-2 max-w-xl text-lg text-slate">
            Security and investigation services, all from one agency.
          </p>
        </Reveal>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-5 md:grid-cols-2">
          {site.serviceGroups.map((group, i) => (
            <Reveal key={group.title} className="h-full" delay={i * 100}>
              <div className="hero-bg h-full rounded-2xl">
                <div className="relative z-10 p-6 sm:p-8">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-brass ring-1 ring-white/15">
                    {group.title === "Security" ? (
                      <ShieldMark className="h-7 w-7" />
                    ) : (
                      <ServiceIcon name="investigation" className="h-7 w-7" />
                    )}
                  </span>
                  <h3 className="mt-5 font-display text-3xl font-semibold sm:text-4xl">
                    {group.title}
                  </h3>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="glass rounded-full px-4 py-2 text-sm sm:text-base"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Where we operate */}
      <section className="mx-auto max-w-6xl px-4 pb-14 sm:px-6 md:pb-24">
        <Reveal>
          <h2 className="font-display text-4xl font-bold sm:text-5xl">
            Where we operate
          </h2>
        </Reveal>

        <Reveal className="mt-8 sm:mt-10" delay={100}>
          <div className="grid gap-8 rounded-2xl bg-paper p-6 shadow-xl shadow-post/10 ring-1 ring-ink/10 sm:p-8 md:grid-cols-[1.1fr_1fr] md:gap-10">
            <div className="flex items-start gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-post text-brass">
                <PinIcon className="h-6 w-6" />
              </span>
              <div>
                <h3 className="font-display text-2xl font-semibold">
                  Main office
                </h3>
                <address className="mt-2 not-italic leading-relaxed text-slate">
                  {site.addressLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <Link
                  href="/contact"
                  className="mt-3 inline-block font-medium text-ink underline decoration-brass decoration-2 underline-offset-4 hover:text-brass"
                >
                  See the map and contact details
                </Link>
              </div>
            </div>

            <div className="md:border-l md:border-ink/10 md:pl-10">
              <h3 className="font-display text-2xl font-semibold">
                Branch offices
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {site.branchOffices.map((branch) => (
                  <li
                    key={branch}
                    className="rounded-full bg-post px-4 py-2 text-sm font-medium text-fog sm:text-base"
                  >
                    {branch}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Closing call to action */}
      <section className="px-4 pb-16 sm:px-6 md:pb-24">
        <Reveal className="mx-auto max-w-6xl">
          <div className="hero-bg rounded-3xl px-5 py-10 sm:px-12 md:py-16">
            <div className="relative z-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h2 className="font-display text-4xl font-bold sm:text-5xl">
                  Ready to talk?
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