import Image from "next/image";
import Link from "next/link";
import { businessHref, type Business } from "@/lib/businesses";
import { ChevronIcon } from "@/components/Icons";

// One clickable business card. Used on the Businesses page and on Home.
export default function BusinessCard({ business }: { business: Business }) {
  return (
    <Link
      href={businessHref(business)}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-paper shadow-sm ring-1 ring-ink/10 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-post/10"
    >
      {/* Logo on a plain white tile, the same size for every business */}
      <div className="relative h-44 bg-white sm:h-48">
        <Image
          src={business.logo}
          alt={business.logoAlt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 640px) 45vw, 100vw"
          className="object-contain p-5 mix-blend-multiply"
        />
      </div>

      {/* Thin bar in the business's own color */}
      <div
        aria-hidden="true"
        className="h-1 w-full"
        style={{ backgroundColor: business.theme.accent }}
      />

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="font-display text-2xl font-semibold leading-tight">
          {business.name}
        </h3>
        <p className="mt-2 flex-1 leading-relaxed text-slate">
          {business.summary}
        </p>
        <span className="mt-4 inline-flex items-center gap-1 font-medium text-ink">
          View details
          <ChevronIcon
            direction="right"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </div>
    </Link>
  );
}