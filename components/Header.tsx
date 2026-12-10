"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, site } from "@/lib/site";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-post/80 text-fog backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-3"
          onClick={() => setOpen(false)}
        >
          <Image
            src="/images/kidron-ksia-logo.jpg"
            alt="Kidron Security Investigation Agency logo"
            width={48}
            height={48}
            priority
            className="h-10 w-10 rounded-full ring-2 ring-brass/50 sm:h-12 sm:w-12"
          />
          <span className="leading-tight">
            <span className="block font-display text-2xl font-bold tracking-wide">
              {site.shortName}
            </span>
            <span className="block text-xs text-fog/70">{site.tagline}</span>
          </span>
        </Link>

        <div className="hidden items-center gap-2 md:flex">
          <nav aria-label="Main" className="flex items-center gap-1">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`relative px-2.5 py-2 text-sm font-medium transition-colors hover:text-brass lg:px-3 ${
                    active
                      ? "text-brass after:absolute after:inset-x-2.5 after:bottom-0 lg:after:inset-x-3 after:h-0.5 after:rounded-full after:bg-brass"
                      : "text-fog"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>
          <Link
            href="/appointment"
            className="ml-2 hidden rounded-full bg-brass px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-brass-soft lg:inline-flex lg:px-5"
          >
            Inquire Now
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="flex h-11 w-11 items-center justify-center rounded md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Main"
          className="border-t border-white/10 px-4 pb-5 md:hidden"
        >
          <ul className="divide-y divide-white/10">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                    className={`block py-3 text-base font-medium ${
                      active ? "text-brass" : "text-fog"
                    }`}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <Link
            href="/appointment"
            onClick={() => setOpen(false)}
            className="mt-4 inline-flex w-full items-center justify-center rounded-full bg-brass px-5 py-3 font-semibold text-ink"
          >
            Inquire Now
          </Link>
        </nav>
      )}
    </header>
  );
}