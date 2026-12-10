import type { PositionIconName } from "@/lib/careers";

// One simple line icon for each kind of position.
export default function PositionIcon({
  name,
  className,
}: {
  name: PositionIconName;
  className?: string;
}) {
  const base = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className,
  };

  switch (name) {
    case "guard":
      // Shield with a star
      return (
        <svg {...base}>
          <path d="M12 3l7.5 2.8v5.7c0 4.6-3.1 7.8-7.5 9.5-4.4-1.7-7.5-4.9-7.5-9.5V5.8L12 3z" />
          <path d="M12 8.2l1.1 2.3 2.5.3-1.8 1.7.5 2.5L12 13.8l-2.3 1.2.5-2.5-1.8-1.7 2.5-.3z" />
        </svg>
      );
    case "ladyGuard":
      // Person wearing a guard cap
      return (
        <svg {...base}>
          <path d="M8.3 8.2a3.7 3.7 0 017.4 0z" />
          <path d="M7.5 8.2h9" />
          <circle cx="12" cy="11.2" r="2.4" />
          <path d="M5 20c.6-3.6 3.4-5.5 7-5.5s6.4 1.9 7 5.5" />
        </svg>
      );
    case "it":
      // Monitor with code brackets
      return (
        <svg {...base}>
          <rect x="3" y="4.5" width="18" height="12" rx="2" />
          <path d="M9 20h6M12 16.5V20" />
          <path d="M10 8.5L8 10.5l2 2M14 8.5l2 2-2 2" />
        </svg>
      );
    case "hr":
      // Two people
      return (
        <svg {...base}>
          <circle cx="9" cy="8.5" r="3" />
          <path d="M3.5 19c.5-3.2 2.7-5 5.5-5s5 1.8 5.5 5" />
          <path d="M16 6.2a3 3 0 010 5.6M18.5 14.4c1.4.7 2.3 2.2 2.6 4.6" />
        </svg>
      );
    case "secretary":
      // Clipboard with a check
      return (
        <svg {...base}>
          <rect x="5" y="4.5" width="14" height="16" rx="2" />
          <path d="M9 4.5h6V7H9z" />
          <path d="M8.5 12.5l2 2 3.5-3.5M8.5 17.5h7" />
        </svg>
      );
    case "accountant":
      // Calculator
      return (
        <svg {...base}>
          <rect x="5" y="3.5" width="14" height="17" rx="2" />
          <rect x="8" y="6.5" width="8" height="3" rx="0.5" />
          <g fill="currentColor" stroke="none">
            <circle cx="9" cy="13" r="0.8" />
            <circle cx="12" cy="13" r="0.8" />
            <circle cx="15" cy="13" r="0.8" />
            <circle cx="9" cy="16.5" r="0.8" />
            <circle cx="12" cy="16.5" r="0.8" />
            <circle cx="15" cy="16.5" r="0.8" />
          </g>
        </svg>
      );
  }
}