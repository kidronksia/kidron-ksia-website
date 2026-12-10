import type { ServiceIconName } from "@/lib/services";

type IconProps = { className?: string };

const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
};

export function ShieldMark({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 3l7.5 2.8v5.7c0 4.6-3.1 7.8-7.5 9.5-4.4-1.7-7.5-4.9-7.5-9.5V5.8L12 3z" />
      <path d="M9 11.8l2.1 2.1L15.2 9.8" />
    </svg>
  );
}

export function ServiceIcon({
  name,
  className,
}: IconProps & { name: ServiceIconName }) {
  switch (name) {
    case "guard":
      return <ShieldMark className={className} />;
    case "investigation":
      return (
        <svg {...base} className={className}>
          <circle cx="10.5" cy="10.5" r="5.5" />
          <path d="M14.8 14.8L20 20" />
        </svg>
      );
    case "event":
      return (
        <svg {...base} className={className}>
          <rect x="4" y="5.5" width="16" height="14" rx="2" />
          <path d="M4 10h16M8.5 3.5v4M15.5 3.5v4" />
        </svg>
      );
    case "escort":
      return (
        <svg {...base} className={className}>
          <circle cx="9" cy="8.5" r="3" />
          <path d="M3.5 19c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5" />
          <path d="M16 6.2a3 3 0 010 5.6M18.5 14.4c1.4.7 2.3 2.2 2.6 4.6" />
        </svg>
      );
    case "consulting":
      return (
        <svg {...base} className={className}>
          <rect x="5" y="4.5" width="14" height="16" rx="2" />
          <path d="M9 4.5h6v2.5H9zM8.5 11.5h7M8.5 15h4.5" />
        </svg>
      );
  }
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 4h3.5l1.8 4.5-2.3 1.4a11 11 0 005.1 5.1l1.4-2.3L19 14.5V18a2 2 0 01-2 2A15 15 0 013 6a2 2 0 012-2z" />
    </svg>
  );
}

export function MailIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="M3.5 7.5l8.5 6 8.5-6" />
    </svg>
  );
}

export function FacebookIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M15.5 3.5H13a3.5 3.5 0 00-3.5 3.5v2.5H7v3.5h2.5v8h3.5v-8h2.6l.9-3.5H13V7.4c0-.5.4-.9.9-.9h1.6V3.5z" />
    </svg>
  );
}

export function PinIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0113 0c0 5.4-6.5 11-6.5 11z" />
      <circle cx="12" cy="10" r="2.3" />
    </svg>
  );
}

export function ChatIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M5 5.5h14A1.5 1.5 0 0120.5 7v8a1.5 1.5 0 01-1.5 1.5h-8L6.5 20v-3.5H5A1.5 1.5 0 013.5 15V7A1.5 1.5 0 015 5.5z" />
    </svg>
  );
}

export function ClockIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

export function PlayIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M8 5.5v13l10-6.5-10-6.5z" />
    </svg>
  );
}

export function PauseIcon({ className }: IconProps) {
  return (
    <svg {...base} className={className}>
      <path d="M8.5 5.5v13M15.5 5.5v13" />
    </svg>
  );
}

export function ChevronIcon({
  className,
  direction,
}: IconProps & { direction: "left" | "right" }) {
  return (
    <svg {...base} className={className}>
      <path d={direction === "left" ? "M14.5 6l-6 6 6 6" : "M9.5 6l6 6-6 6"} />
    </svg>
  );
}