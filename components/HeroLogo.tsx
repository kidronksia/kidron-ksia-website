"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// How far the logo moves (px) and tilts (degrees) at the edges of the hero.
const MOVE = 10;
const TILT = 6;

export default function HeroLogo() {
  const logoRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = logoRef.current;
    const area = el?.closest("section");
    if (!el || !area) return;

    // Only for devices with a real mouse, and not for visitors who
    // asked for reduced motion.
    const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!hasMouse.matches || reduceMotion.matches) return;

    let frame = 0;

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const r = area.getBoundingClientRect();
        // -1 at the left/top edge of the hero, +1 at the right/bottom edge
        const nx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const ny = ((e.clientY - r.top) / r.height - 0.5) * 2;
        el.style.transform = `translate3d(${nx * MOVE}px, ${ny * MOVE}px, 0) rotateY(${nx * TILT}deg) rotateX(${-ny * TILT}deg)`;
      });
    };

    const onLeave = () => {
      cancelAnimationFrame(frame);
      el.style.transform = "";
    };

    area.addEventListener("pointermove", onMove);
    area.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      area.removeEventListener("pointermove", onMove);
      area.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="relative" style={{ perspective: "800px" }}>
      {/* Soft glow behind the logo */}
      <div
        aria-hidden="true"
        className="absolute -inset-[14%] -z-10 rounded-full bg-gradient-to-tr from-brass/45 via-emerald-400/20 to-sky-400/25 blur-3xl"
      />
      <div
        ref={logoRef}
        className="transition-transform duration-200 ease-out will-change-transform"
      >
        <Image
          src="/images/kidron-ksia-logo.jpg"
          alt="Kidron Security Investigation Agency logo"
          width={600}
          height={600}
          priority
          className="h-auto w-40 rounded-full shadow-2xl shadow-black/50 ring-4 ring-white/20 sm:w-48 md:w-56 lg:w-80 xl:w-96"
        />
      </div>
    </div>
  );
}