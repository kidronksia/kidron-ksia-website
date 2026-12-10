import type { Metadata } from "next";
import { Suspense } from "react";
import ConsultationForm from "@/components/ConsultationForm";

export const metadata: Metadata = {
  title: "Send an Inquiry",
  description:
    "Send an inquiry to Kidron Security Investigation Agency or one of its affiliated businesses. We will call you back.",
};

type Props = {
  searchParams: Promise<{
    business?: string | string[];
    service?: string | string[];
  }>;
};

const first = (value?: string | string[]) =>
  (Array.isArray(value) ? value[0] : value) ?? "";

// Reads ?business=... or ?service=... from the address and starts the form
// with that choice. The key makes the form start fresh when the choice changes.
async function FormForChoice({ searchParams }: Props) {
  const params = await searchParams;
  const business = first(params.business);
  const service = first(params.service);
  return (
    <ConsultationForm
      key={`${business}|${service}`}
      initialBusiness={business}
      initialService={service}
    />
  );
}

export default function AppointmentPage({ searchParams }: Props) {
  return (
    <>
      {/* Page title. The form card below overlaps its bottom edge. */}
      <section className="hero-bg">
        <div className="relative z-10 mx-auto max-w-3xl px-4 pb-28 pt-12 sm:px-6 md:pb-32 md:pt-16">
          <h1 className="fade-up font-display text-5xl font-bold sm:text-6xl">
            Send an inquiry
          </h1>
          <p
            className="fade-up mt-4 max-w-xl text-lg leading-relaxed text-fog/80"
            style={{ animationDelay: "150ms" }}
          >
            Tell us what you need and we will call you back to talk it through.
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-16 max-w-3xl px-4 pb-16 sm:px-6 md:-mt-20 md:pb-24">
        <Suspense
          fallback={
            <div className="h-96 rounded-2xl bg-paper shadow-xl ring-1 ring-ink/10" />
          }
        >
          <FormForChoice searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  );
}