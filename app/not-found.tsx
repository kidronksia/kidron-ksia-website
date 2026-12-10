import Link from "next/link";

// Shown for any address that does not exist on the site.
export default function NotFound() {
  return (
    <section className="hero-bg">
      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-6rem)] max-w-3xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6">
        <p className="fade-up bg-gradient-to-r from-brass to-brass-soft bg-clip-text font-display text-8xl font-bold leading-none text-transparent sm:text-9xl">
          404
        </p>
        <h1
          className="fade-up mt-4 font-display text-4xl font-bold sm:text-5xl"
          style={{ animationDelay: "100ms" }}
        >
          We could not find that page
        </h1>
        <p
          className="fade-up mt-4 max-w-md text-lg leading-relaxed text-fog/80"
          style={{ animationDelay: "200ms" }}
        >
          The page may have moved, or the address may be typed wrong. You can
          head back home or reach us directly.
        </p>

        <div
          className="fade-up mt-8 flex flex-col gap-3 sm:flex-row"
          style={{ animationDelay: "300ms" }}
        >
          <Link
            href="/"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-brass px-7 py-3 font-semibold text-ink shadow-lg shadow-brass/20 transition-colors hover:bg-brass-soft"
          >
            Back to Home
          </Link>
          <Link
            href="/businesses"
            className="glass inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 font-semibold transition-colors hover:border-brass hover:text-brass"
          >
            Our businesses
          </Link>
          <Link
            href="/contact"
            className="glass inline-flex min-h-12 items-center justify-center rounded-full px-7 py-3 font-semibold transition-colors hover:border-brass hover:text-brass"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}