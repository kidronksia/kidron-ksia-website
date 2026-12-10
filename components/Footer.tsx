import Image from "next/image";
import Link from "next/link";
import { businessHref, businesses } from "@/lib/businesses";
import { navLinks, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-post-deep text-fog/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-10 text-center sm:px-6 md:grid-cols-2 md:gap-10 md:text-left lg:grid-cols-[1.2fr_0.5fr_0.9fr_1.7fr]">
        {/* Company */}
        <div>
          <div className="flex flex-col items-center gap-3 md:flex-row">
            <Image
              src="/images/kidron-ksia-logo.jpg"
              alt=""
              width={48}
              height={48}
              className="h-12 w-12 rounded-full ring-2 ring-brass/50"
            />
            <p className="font-display text-2xl font-bold leading-tight text-fog">
              {site.name}
            </p>
          </div>
          <p className="mx-auto mt-3 max-w-xs text-sm md:mx-0">
            Security and investigation services for homes, businesses, and
            events.
          </p>
        </div>

        {/* Pages */}
        <nav aria-label="Footer">
          <p className="font-display text-lg font-semibold text-fog">Pages</p>
          <ul className="mt-2 space-y-1 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className="hover:text-brass">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Businesses */}
        <nav aria-label="Our businesses">
          <p className="font-display text-lg font-semibold text-fog">
            Our businesses
          </p>
          <ul className="mt-2 space-y-1 text-sm">
            {businesses.map((business) => (
              <li key={business.slug}>
                <Link href={businessHref(business)} className="hover:text-brass">
                  {business.shortName}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Contact, split in two columns so the footer stays short */}
        <div>
          <p className="font-display text-lg font-semibold text-fog">
            Reach us
          </p>
          <div className="mt-2 grid gap-x-8 gap-y-4 text-sm sm:grid-cols-2 lg:grid-cols-1">
            <ul className="space-y-1">
              {site.mobileNumbers.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-brass">
                    {n.display}
                  </a>
                </li>
              ))}
              {site.emails.map((email) => (
                <li key={email}>
                  <a href={`mailto:${email}`} className="break-all hover:text-brass">
                    {email}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="space-y-1">
              <li>
                <a
                  href={site.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-brass"
                >
                  Facebook page
                </a>
              </li>
              <li>{site.addressLines.join(" ")}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 py-4 text-center text-xs text-fog/60">
        © {site.name}
      </div>
    </footer>
  );
}