// Small helpers shared by the form handlers (server side).

// Reads a text field, trims it, and caps its length
export function text(data: FormData, name: string, max = 200): string {
  const value = data.get(name);
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

// Removes line breaks so a value can never break an email subject
export function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export function isEmail(value: string): boolean {
  return value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function isMobile(value: string): boolean {
  return /^[0-9+ \-]{10,20}$/.test(value);
}

// Today's date in the Philippines, as YYYY-MM-DD
export function todayInManila(): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Manila" }).format(
    new Date()
  );
}

// The current date and time in the Philippines, for the email
export function nowInManila(): string {
  return new Date().toLocaleString("en-PH", {
    timeZone: "Asia/Manila",
    dateStyle: "medium",
    timeStyle: "short",
  });
}

// The offices are open Monday to Saturday, so Sundays are not accepted
export function isOpenDay(date: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return false;
  const day = new Date(`${date}T00:00:00Z`);
  return !Number.isNaN(day.getTime()) && day.getUTCDay() !== 0;
}

// "Monday, December 1, 2026"
export function formatDate(date: string): string {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-PH", {
    timeZone: "UTC",
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ---- Resume files ----

// Accepts only real PDF and Word files. It checks the start of the file
// itself, not just the file name, so a renamed file is rejected.
export function resumeKind(buffer: Buffer, name: string): ".pdf" | ".doc" | ".docx" | null {
  const lower = name.toLowerCase();
  const head = buffer.subarray(0, 4);
  if (lower.endsWith(".pdf") && head.toString("latin1") === "%PDF") return ".pdf";
  if (lower.endsWith(".docx") && head[0] === 0x50 && head[1] === 0x4b) return ".docx";
  if (
    lower.endsWith(".doc") &&
    head[0] === 0xd0 &&
    head[1] === 0xcf &&
    head[2] === 0x11 &&
    head[3] === 0xe0
  )
    return ".doc";
  return null;
}

// A birthdate must be a real date in the past
export function isPastDate(date: string): boolean {
  return /^\d{4}-\d{2}-\d{2}$/.test(date) && date >= "1930-01-01" && date < todayInManila();
}

// ---- Schedule (date and time) ----

// The current date and time in the Philippines, as YYYY-MM-DDTHH:mm
export function nowInManilaLocal(): string {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  })
    .format(new Date())
    .replace(" ", "T");
}

// The offices are open 8:00 AM to 5:00 PM, Monday to Saturday
const OPEN_TIME = "08:00";
const CLOSE_TIME = "17:00";

// A schedule must be a real date and time that has not passed, on a day the
// offices are open, and within office hours. Value looks like 2026-12-01T09:30
export function isValidSchedule(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value)) return false;
  const time = value.slice(11);
  return (
    isOpenDay(value.slice(0, 10)) &&
    time >= OPEN_TIME &&
    time <= CLOSE_TIME &&
    value >= nowInManilaLocal()
  );
}

// "Monday, December 1, 2026 at 9:30 AM"
export function formatSchedule(value: string): string {
  const [hours, minutes] = value.slice(11).split(":").map(Number);
  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${formatDate(value.slice(0, 10))} at ${hour12}:${String(minutes).padStart(2, "0")} ${suffix}`;
}