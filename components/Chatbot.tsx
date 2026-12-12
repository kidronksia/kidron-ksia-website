"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { faqs, type Faq, type FaqLink } from "@/lib/faq";
import { site } from "@/lib/site";

// A simple question-and-answer chatbot. Visitors pick a question and get an
// answer. There is no typing and no AI. The questions are in lib/faq.ts.

type Message = {
  id: number;
  from: "bot" | "user";
  text: string;
  links?: FaqLink[];
};

const SEEN_KEY = "kidron-chat-seen"; // remembers that the visitor was greeted
const GREETING =
  "Hello! I am the Kidron chatbot. How can I help you today? Choose a question below, or message us on Facebook for anything else.";

const greeting: Message = { id: 0, from: "bot", text: GREETING };

const robotPicture = "/images/kidron-robot-icon.png";

function CloseIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}

const linkButton =
  "inline-flex items-center rounded-full bg-[#bfe0c8] px-4 py-1.5 text-sm font-semibold text-post ring-1 ring-post/10 transition-colors hover:bg-[#a9d3b4]";

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([greeting]);
  const [typing, setTyping] = useState(false);
  const [unread, setUnread] = useState(false); // the red "1" on the button
  const [teaser, setTeaser] = useState(false); // the small greeting pop-up
  const nextId = useRef(1);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const scroller = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  // First visit: after a moment, show the red "1" and the greeting pop-up
  useEffect(() => {
    let seen = false;
    try {
      seen = localStorage.getItem(SEEN_KEY) === "1";
    } catch {
      // storage is blocked: treat the visitor as new
    }
    if (seen) return;
    const show = setTimeout(() => {
      setUnread(true);
      setTeaser(true);
    }, 1800);
    const hide = setTimeout(() => setTeaser(false), 12000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  const rememberGreeted = () => {
    try {
      localStorage.setItem(SEEN_KEY, "1");
    } catch {
      // ignore
    }
  };

  const openChat = () => {
    rememberGreeted();
    setUnread(false);
    setTeaser(false);
    setOpen(true);
  };

  const dismissTeaser = () => {
    rememberGreeted();
    setTeaser(false);
  };

  // Keep the newest message in view
  useEffect(() => {
    scroller.current?.scrollTo({
      top: scroller.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages, typing, open]);

  // Close with the Escape key, and move focus into the chat when it opens
  useEffect(() => {
    if (!open) return;
    closeButton.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const ask = (faq: Faq) => {
    if (typing) return;
    const userId = nextId.current++;
    const botId = nextId.current++;
    setMessages((m) => [...m, { id: userId, from: "user", text: faq.question }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setMessages((m) => [
        ...m,
        { id: botId, from: "bot", text: faq.answer, links: faq.links },
      ]);
      setTyping(false);
    }, 600);
  };

  const botAvatar = (
    <Image
      src={robotPicture}
      alt=""
      width={32}
      height={32}
      className="mb-0.5 h-8 w-8 shrink-0 rounded-full"
    />
  );

  return (
    <>
      {/* Gentle floating motion for the chat button. It pauses on hover and is
          switched off for visitors who prefer reduced motion. */}
      <style>{`
        @keyframes kidron-float {
          0%, 100% { translate: 0 0; }
          50% { translate: 0 -7px; }
        }
        @keyframes kidron-wiggle {
          0%, 86%, 100% { rotate: 0deg; }
          89% { rotate: -10deg; }
          92% { rotate: 10deg; }
          95% { rotate: -6deg; }
          98% { rotate: 3deg; }
        }
        @media (prefers-reduced-motion: no-preference) {
          .kidron-chat-bob {
            animation:
              kidron-float 3.2s ease-in-out infinite,
              kidron-wiggle 7s ease-in-out 2s infinite;
          }
          .kidron-chat-bob:hover {
            animation-play-state: paused;
          }
        }
      `}</style>

      {open && (
        <div
          role="dialog"
          aria-label="Kidron chatbot"
          className="fade-up fixed bottom-24 right-4 z-50 flex h-[min(36rem,calc(100svh-8rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl bg-paper shadow-2xl shadow-black/40 ring-1 ring-black/10 sm:right-6 sm:w-96"
          style={{ animationDuration: "0.3s" }}
        >
          {/* Header */}
          <div className="relative flex items-center gap-3 bg-gradient-to-br from-post via-post to-post-deep px-5 py-4 text-fog">
            <div className="relative">
              <Image
                src={robotPicture}
                alt=""
                width={44}
                height={44}
                className="h-11 w-11 rounded-full ring-2 ring-white/30"
              />
              <span className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 ring-2 ring-post" />
            </div>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="font-display text-2xl font-semibold">
                Kidron Chatbot
              </p>
              <p className="text-xs text-fog/70">Online · Replies instantly</p>
            </div>
            <button
              ref={closeButton}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close chat"
              className="flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-white/10"
            >
              <CloseIcon className="h-5 w-5" />
            </button>
            <div
              aria-hidden="true"
              className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#bfe0c8]/60 to-transparent"
            />
          </div>

          {/* Conversation */}
          <div
            ref={scroller}
            aria-live="polite"
            className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-fog px-4 py-5"
            style={{
              backgroundImage:
                "radial-gradient(rgba(22, 32, 27, 0.07) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          >
            {messages.map((message) =>
              message.from === "user" ? (
                <div
                  key={message.id}
                  className="fade-up ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-gradient-to-br from-post to-[#2b4a3a] px-4 py-2.5 text-[15px] text-fog shadow-sm"
                  style={{ animationDuration: "0.25s" }}
                >
                  {message.text}
                </div>
              ) : (
                <div
                  key={message.id}
                  className="fade-up flex items-end gap-2"
                  style={{ animationDuration: "0.25s" }}
                >
                  {botAvatar}
                  <div className="max-w-[85%] rounded-2xl rounded-bl-sm bg-paper px-4 py-3 text-[15px] leading-relaxed text-ink shadow-sm ring-1 ring-ink/10">
                    <p>{message.text}</p>
                    {message.links && (
                      <div className="mt-3 flex flex-wrap gap-2">
                        {message.links.map((link) =>
                          link.external ? (
                            <a
                              key={link.label}
                              href={link.href}
                              target="_blank"
                              rel="noopener noreferrer"
                              className={linkButton}
                            >
                              {link.label}
                            </a>
                          ) : (
                            <Link
                              key={link.label}
                              href={link.href}
                              onClick={() => setOpen(false)}
                              className={linkButton}
                            >
                              {link.label}
                            </Link>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )
            )}

            {typing && (
              <div className="flex items-end gap-2" aria-label="Typing">
                {botAvatar}
                <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-paper px-4 py-3.5 shadow-sm ring-1 ring-ink/10">
                  {[0, 150, 300].map((delay) => (
                    <span
                      key={delay}
                      className="h-2 w-2 animate-bounce rounded-full bg-slate/60 motion-reduce:animate-none"
                      style={{ animationDelay: `${delay}ms` }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Suggested questions */}
          <div className="shrink-0 border-t border-ink/10 bg-paper px-4 pb-4 pt-3">
            <p className="text-xs font-medium text-slate">Suggested questions</p>
            <div className="mt-2 flex max-h-36 flex-wrap gap-2 overflow-y-auto pr-1">
              {faqs.map((faq) => (
                <button
                  key={faq.id}
                  type="button"
                  onClick={() => ask(faq)}
                  disabled={typing}
                  className="rounded-full bg-fog px-3.5 py-2 text-left text-sm font-medium ring-1 ring-post/10 transition-colors hover:bg-[#bfe0c8]/60 hover:ring-[#7fb28e] disabled:opacity-60"
                >
                  {faq.question}
                </button>
              ))}
            </div>
            <a
              href={site.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex min-h-10 items-center justify-center rounded-full bg-post px-4 text-sm font-semibold text-fog transition-colors hover:bg-post-deep"
            >
              Message us on Facebook
            </a>
          </div>
        </div>
      )}

      {/* First-visit greeting pop-up */}
      {teaser && !open && (
        <div
          className="fade-up fixed bottom-5 right-[5.25rem] z-50 flex max-w-[min(17rem,calc(100vw-6.5rem))] items-start gap-1 rounded-2xl rounded-br-sm bg-paper py-3 pl-4 pr-2 shadow-xl shadow-black/25 ring-1 ring-ink/10 sm:right-[6.25rem]"
          style={{ animationDuration: "0.4s" }}
        >
          <button
            type="button"
            onClick={openChat}
            className="text-left text-sm leading-snug"
          >
            <span className="block font-semibold">Kidron Chatbot</span>
            Hello! I am the Kidron chatbot. How can I help you today?
          </button>
          <button
            type="button"
            onClick={dismissTeaser}
            aria-label="Dismiss"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate hover:bg-ink/10"
          >
            <CloseIcon className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* The round button in the corner */}
      <button
        type="button"
        onClick={() => (open ? setOpen(false) : openChat())}
        aria-label={
          open
            ? "Close chat"
            : unread
              ? "Chat with us, 1 new message"
              : "Chat with us"
        }
        aria-expanded={open}
        className={`fixed bottom-5 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-post text-fog shadow-xl shadow-black/30 ring-2 ring-white/80 transition duration-300 hover:scale-105 sm:right-6${open ? "" : " kidron-chat-bob"}`}
      >
        {open ? (
          <CloseIcon className="h-6 w-6" />
        ) : (
          <Image
            src={robotPicture}
            alt=""
            width={56}
            height={56}
            priority
            className="h-full w-full rounded-full"
          />
        )}

        {/* Red notification badge */}
        {unread && !open && (
          <span className="absolute -right-1 -top-1 flex h-5 w-5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500/70 motion-reduce:animate-none" />
            <span className="relative inline-flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold text-white ring-2 ring-paper">
              1
            </span>
          </span>
        )}
      </button>
    </>
  );
}