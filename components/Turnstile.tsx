"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";

// Cloudflare Turnstile: the small "verify you are human" box.

type TurnstileApi = {
  render: (element: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId?: string) => void;
  remove: (widgetId?: string) => void;
};

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export default function Turnstile({
  onToken,
  resetKey = 0,
}: {
  // Called with the token when the visitor passes, and with "" when it expires
  onToken: (token: string) => void;
  // Change this number to ask for a fresh check (a token works only once)
  resetKey?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<string | null>(null);
  const [ready, setReady] = useState(false);
  const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

  // Draw the box once Cloudflare's script has loaded
  useEffect(() => {
    if (!ready || !siteKey || !containerRef.current || widgetId.current) return;
    widgetId.current = window.turnstile!.render(containerRef.current, {
      sitekey: siteKey,
      size: "flexible",
      callback: (token: string) => onToken(token),
      "expired-callback": () => onToken(""),
      "error-callback": () => onToken(""),
    });
    return () => {
      if (widgetId.current && window.turnstile) {
        window.turnstile.remove(widgetId.current);
      }
      widgetId.current = null;
    };
  }, [ready, siteKey, onToken]);

  // Ask for a fresh check after a failed send
  useEffect(() => {
    if (resetKey > 0 && widgetId.current && window.turnstile) {
      window.turnstile.reset(widgetId.current);
      onToken("");
    }
  }, [resetKey, onToken]);

  if (!siteKey) {
    return (
      <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800 ring-1 ring-red-200">
        The Turnstile site key is missing. Add NEXT_PUBLIC_TURNSTILE_SITE_KEY to
        .env.local and restart the dev server.
      </p>
    );
  }

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        strategy="afterInteractive"
        onReady={() => setReady(true)}
      />
      <div ref={containerRef} className="min-h-[65px]" />
    </>
  );
}