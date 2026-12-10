"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { services } from "@/lib/services";
import Reveal from "./Reveal";

// Time each slide stays on screen
const INTERVAL_MS = 3000;

export default function ServicesSlider() {
  const [index, setIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const count = services.length;

  // Respect the visitor's "reduce motion" setting: no auto-advance.
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = () => setReducedMotion(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const goTo = (i: number) => setIndex((i + count) % count);

  // The progress bar in the active dot is the timer: when it finishes
  // filling (3 seconds), we move to the next slide. Hovering pauses it.
  const onBarDone = () => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    goTo(index + 1);
  };

  return (
    <section
      id="services"
      aria-roledescription="carousel"
      aria-label="Our services"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 md:py-24"
      onMouseEnter={() => setHovering(true)}
      onMouseLeave={() => setHovering(false)}
      onFocus={() => setHovering(true)}
      onBlur={() => setHovering(false)}
    >
      <Reveal>
        <h2 className="font-display text-4xl font-bold text-ink sm:text-5xl">
          What we can do for you
        </h2>
        <p className="mt-2 max-w-xl text-lg text-slate">
          From guards on post to private investigations, here is how we can
          help.
        </p>
      </Reveal>

      <Reveal delay={100}>
        <div
          className="mt-8 overflow-hidden rounded-3xl bg-post shadow-2xl shadow-post/25 ring-1 ring-ink/10"
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0].clientX;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 50) goTo(index + (dx < 0 ? 1 : -1));
            touchStartX.current = null;
          }}
        >
          <div
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${index * 100}%)` }}
            aria-live="off"
          >
            {services.map((service, i) => (
              // basis-full keeps every slide exactly as wide as the frame
              <div
                key={service.slug}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${count}`}
                inert={i !== index}
                className="grid min-w-0 shrink-0 grow-0 basis-full text-fog md:grid-cols-[1fr_1.15fr]"
              >
                <div className="relative z-10 flex flex-col items-center justify-center gap-5 p-8 text-center sm:p-10 md:items-start md:text-left lg:p-14">
                  <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-sm font-semibold text-brass-soft ring-1 ring-white/15">
                    {service.category}
                  </span>
                  <h3 className="font-display text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
                    {service.title}
                  </h3>
                  <p className="mx-auto max-w-md text-lg leading-relaxed text-fog/80 sm:text-xl md:mx-0">
                    {service.summary}
                  </p>
                  <div className="pt-1">
                    <Link
                      href={`/appointment?service=${service.slug}`}
                      className="inline-flex min-h-12 items-center rounded-full bg-brass px-7 py-3 text-lg font-semibold text-ink transition-colors hover:bg-brass-soft"
                    >
                      Ask about this service
                    </Link>
                  </div>
                </div>

                {/* Service photo, fading into the dark panel */}
                <div className="relative order-first min-h-64 sm:min-h-80 md:order-none md:min-h-[30rem]">
                  <Image
                    src={service.image}
                    alt={service.imageAlt}
                    fill
                    sizes="(min-width: 1152px) 620px, (min-width: 768px) 55vw, 100vw"
                    loading="eager"
                    className="object-cover"
                    style={{
                      objectPosition: service.imagePosition ?? "center",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-post via-post/10 to-transparent md:bg-gradient-to-r md:from-post md:via-post/15 md:to-transparent"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Dots double as a progress bar for the 3-second timer */}
      <div
        className="mt-6 flex items-center justify-center gap-1"
        role="group"
        aria-label="Choose a service"
      >
        {services.map((service, i) => {
          const active = i === index;
          return (
            <button
              key={service.slug}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show ${service.title}`}
              aria-current={active}
              className="flex h-11 items-center px-1.5"
            >
              <span
                className={`relative block h-2 overflow-hidden rounded-full transition-all duration-300 ${
                  active ? "w-12 bg-ink/15" : "w-2.5 bg-ink/25 hover:bg-ink/40"
                }`}
              >
                {active && (
                  <span
                    key={index}
                    onAnimationEnd={onBarDone}
                    className="absolute inset-0 origin-left rounded-full bg-brass"
                    style={
                      reducedMotion
                        ? undefined
                        : {
                            animation: `fill-bar ${INTERVAL_MS}ms linear forwards`,
                            animationPlayState: hovering ? "paused" : "running",
                          }
                    }
                  />
                )}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}