import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ApplicationForm from "@/components/ApplicationForm";
import { ChevronIcon } from "@/components/Icons";

export const metadata: Metadata = {
  title: "Apply Now",
  description:
    "Apply for a position at Kidron Security Investigation Agency. Fill in the form and we will get back to you.",
};

type Props = {
  searchParams: Promise<{ position?: string | string[] }>;
};

// Reads ?position=it from the address and starts the form on that position.
// The key makes the form start fresh when a different position is opened.
async function FormForPosition({ searchParams }: Props) {
  const { position } = await searchParams;
  const slug = (Array.isArray(position) ? position[0] : position) ?? "";
  return <ApplicationForm key={slug} initialPosition={slug} />;
}

export default function ApplyPage({ searchParams }: Props) {
  return (
    <>
      {/* Page title. The form card below overlaps its bottom edge. */}
      <section className="hero-bg">
        <div className="relative z-10 mx-auto max-w-3xl px-4 pb-28 pt-8 sm:px-6 md:pb-32 md:pt-10">
          <Link
            href="/careers"
            className="inline-flex items-center gap-1 text-sm font-medium text-fog/80 hover:text-fog"
          >
            <ChevronIcon direction="left" className="h-4 w-4" />
            All positions
          </Link>
          <h1 className="fade-up mt-6 font-display text-5xl font-bold sm:text-6xl">
            Apply now
          </h1>
          <p
            className="fade-up mt-4 max-w-xl text-lg leading-relaxed text-fog/80"
            style={{ animationDelay: "150ms" }}
          >
            Fill in the form below and we will get back to you.
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-16 max-w-3xl px-4 pb-16 sm:px-6 md:-mt-20 md:pb-24">
        <Suspense
          fallback={
            <div className="h-96 rounded-2xl bg-paper shadow-xl ring-1 ring-ink/10" />
          }
        >
          <FormForPosition searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  );
}