import Image from "next/image";
import Link from "next/link";
import { businessHref, type Business } from "@/lib/businesses";
import { ChevronIcon } from "./Icons";

// One clickable business card, used on the Businesses page and on Home.
// Each card takes the colors of its own logo.
export default function BusinessCard({ business }: { business: Business }) {
  const t = business.theme;

  return (
    <Link
      href={businessHref(business)}
      className="group relative flex h-full flex-col items-center overflow-hidden rounded-2xl p-6 text-center text-fog ring-1 ring-white/10 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-black/40 sm:p-7"
      style={{
        backgroundImage: `radial-gradient(18rem 12rem at 85% 0%, ${t.accent}40, transparent 70%), linear-gradient(160deg, ${t.deep}, ${t.dark})`,
      }}
    >
      {/* Logo in a round badge with a ring in the business color */}
      <div
        className="relative h-28 w-28 shrink-0 overflow-hidden rounded-full transition duration-300 group-hover:scale-105"
        style={{
          backgroundColor: t.tint,
          boxShadow: `0 0 0 3px ${t.accent}, 0 12px 28px -8px rgba(0, 0, 0, 0.6)`,
        }}
      >
        <Image
          src={business.logo}
          alt={business.logoAlt}
          fill
          sizes="112px"
          className="object-contain mix-blend-multiply"
          style={{ padding: `${business.logoPadding ?? 12}%` }}
        />
      </div>

      <h3 className="mt-5 font-display text-2xl font-semibold leading-tight">
        {business.name}
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-fog/75 sm:text-base">
        {business.summary}
      </p>
      <span
        className="mt-4 inline-flex items-center gap-1 font-medium"
        style={{ color: t.accentSoft }}
      >
        View details
        <ChevronIcon
          direction="right"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      </span>
    </Link>
  );
}