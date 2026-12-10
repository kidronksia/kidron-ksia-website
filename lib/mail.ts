import nodemailer from "nodemailer";
import { emailLogoBase64 } from "./emailLogo";
import { site } from "./site";

// Server-only helpers for sending email through Gmail.
// Do not import this file from a component marked "use client".

function setting(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing setting ${name}. Add it to .env.local`);
  }
  return value;
}

// The addresses that receive applications and inquiries
export function recipients(): string[] {
  return setting("MAIL_TO")
    .split(",")
    .map((address) => address.trim())
    .filter(Boolean);
}

type Transporter = ReturnType<typeof nodemailer.createTransport>;

let transporter: Transporter | undefined;

function getTransporter(): Transporter {
  if (!transporter) {
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: setting("GMAIL_USER"),
        pass: setting("GMAIL_APP_PASSWORD"),
      },
    });
  }
  return transporter;
}

export type MailOptions = {
  to: string | string[];
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
  attachments?: { filename: string; content: Buffer }[];
};

export async function sendMail(options: MailOptions): Promise<void> {
  const fromName = process.env.MAIL_FROM_NAME || "Kidron KSIA";
  const message = {
    from: `"${fromName}" <${setting("GMAIL_USER")}>`,
    ...options,
    attachments: [
      ...(options.attachments ?? []),
      // The logo shown in the email header
      {
        filename: "kidron-ksia-logo.png",
        content: Buffer.from(emailLogoBase64, "base64"),
        cid: "kidron-logo",
        contentDisposition: "inline" as const,
      },
    ],
  };

  try {
    await getTransporter().sendMail(message);
  } catch (error) {
    // Codes 400 to 499 mean a temporary problem: wait, then try once more
    const code = (error as { responseCode?: number }).responseCode;
    if (!code || code < 400 || code >= 500) throw error;
    console.warn(`Mail server answered ${code}. Trying once more...`);
    await new Promise((resolve) => setTimeout(resolve, 3000));
    await getTransporter().sendMail(message);
  }
}

// ---- Building the message ----

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export type Row = [label: string, value: string];

export type EmailContent = {
  preheader?: string; // the short preview shown in the inbox list
  heading: string;
  greeting?: string;
  paragraphs?: string[];
  rowsTitle?: string;
  rows?: Row[];
  actions?: { label: string; href: string }[];
  closing?: string[]; // for example: "Sincerely," and the company name
  showContact?: boolean; // adds the company contact details at the bottom
  note?: string; // small print at the very bottom
};

// Colors and fonts used in the emails
const INK = "#16201b";
const SLATE = "#4a5750";
const BRASS = "#b8923a";
const POST = "#17261f";
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Segoe UI', Arial, Helvetica, sans-serif";

export function renderEmail(content: EmailContent): { text: string; html: string } {
  const e = escapeHtml;

  // ---- Plain-text version ----
  const textParts: string[] = [content.heading, ""];
  if (content.greeting) textParts.push(content.greeting, "");
  for (const p of content.paragraphs ?? []) textParts.push(p, "");
  if (content.rows?.length) {
    if (content.rowsTitle) textParts.push(content.rowsTitle);
    for (const [label, value] of content.rows) {
      textParts.push(`${label}: ${value || "-"}`);
    }
    textParts.push("");
  }
  for (const a of content.actions ?? []) textParts.push(`${a.label}: ${a.href}`);
  if (content.actions?.length) textParts.push("");
  for (const line of content.closing ?? []) textParts.push(line);
  if (content.closing?.length) textParts.push("");
  if (content.showContact) {
    textParts.push(
      site.name,
      ...site.mobileNumbers.map((n) => n.display),
      ...site.emails,
      ...site.addressLines,
      site.facebookUrl,
      `Open ${site.hours.days}, ${site.hours.time}`,
      ""
    );
  }
  if (content.note) textParts.push(content.note);
  const text = textParts.join("\n");

  // ---- HTML version ----
  const paragraphs = (content.paragraphs ?? [])
    .map(
      (p) =>
        `<p style="margin:0 0 14px;font-family:${SANS};font-size:15px;line-height:1.65;color:${SLATE};">${e(p)}</p>`
    )
    .join("");

  const rows = content.rows?.length
    ? `<tr><td style="padding:8px 36px 4px;">
        ${
          content.rowsTitle
            ? `<div style="font-family:${SERIF};font-size:18px;color:${INK};padding-bottom:10px;border-bottom:1px solid ${BRASS};">${e(content.rowsTitle)}</div>`
            : ""
        }
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
          ${content.rows
            .map(
              ([label, value]) => `<tr>
                <td style="padding:11px 0;width:38%;font-family:${SANS};font-size:12px;letter-spacing:.8px;text-transform:uppercase;color:${BRASS};vertical-align:top;border-bottom:1px solid #e6ebe6;">${e(label)}</td>
                <td style="padding:11px 0;font-family:${SANS};font-size:15px;color:${INK};vertical-align:top;border-bottom:1px solid #e6ebe6;">${e(value || "-")}</td>
              </tr>`
            )
            .join("")}
        </table>
      </td></tr>`
    : "";

  const actions = content.actions?.length
    ? `<tr><td style="padding:22px 36px 6px;">
        ${content.actions
          .map(
            (a) =>
              `<a href="${e(a.href)}" style="display:inline-block;margin:0 10px 10px 0;padding:12px 24px;background:${BRASS};color:${POST};font-family:${SANS};font-size:14px;font-weight:bold;text-decoration:none;border-radius:24px;">${e(a.label)}</a>`
          )
          .join("")}
      </td></tr>`
    : "";

  const closing = content.closing?.length
    ? `<tr><td style="padding:22px 36px 8px;">
        ${content.closing
          .map(
            (line, i) =>
              `<div style="font-family:${i === 0 ? SANS : SERIF};font-size:${i === 0 ? 15 : 17}px;line-height:1.5;color:${i === 0 ? SLATE : INK};${i === 1 ? "margin-top:6px;" : ""}">${e(line)}</div>`
          )
          .join("")}
      </td></tr>`
    : "";

  const contact = content.showContact
    ? `<tr><td style="padding:26px 36px 8px;">
        <div style="border-top:1px solid #e6ebe6;padding-top:18px;font-family:${SANS};font-size:13px;line-height:1.7;color:${SLATE};">
          <strong style="color:${INK};">${e(site.name)}</strong><br>
          ${site.addressLines.map((l) => e(l)).join("<br>")}<br>
          ${site.mobileNumbers.map((n) => e(n.display)).join(" &nbsp;|&nbsp; ")}<br>
          ${site.emails.map((m) => e(m)).join(" &nbsp;|&nbsp; ")}<br>
          <a href="${e(site.facebookUrl)}" style="color:${BRASS};">${e(site.facebookUrl.replace("https://www.", ""))}</a><br>
          Open ${e(site.hours.days)}, ${e(site.hours.time)}
        </div>
      </td></tr>`
    : "";

  const note = content.note
    ? `<tr><td style="padding:18px 36px 28px;font-family:${SANS};font-size:12px;line-height:1.6;color:#7d8a82;">${e(content.note)}</td></tr>`
    : `<tr><td style="height:24px;"></td></tr>`;

  const html = `<!doctype html>
<html>
<body style="margin:0;padding:0;background:#e9eee9;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent;">${e(content.preheader ?? content.heading)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#e9eee9;padding:24px 12px;">
    <tr><td align="center">
      <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="width:100%;max-width:600px;background:#fbfbf8;border:1px solid #d8dfd9;border-radius:14px;overflow:hidden;">
        <tr><td align="center" style="background:${POST};padding:30px 24px 24px;">
          <img src="cid:kidron-logo" width="72" height="72" alt="Kidron KSIA" style="display:block;margin:0 auto 14px;border-radius:50%;border:3px solid ${BRASS};">
          <div style="font-family:${SERIF};font-size:22px;letter-spacing:.4px;color:#edf0ee;">${e(site.name)}</div>
          <div style="font-family:${SERIF};font-style:italic;font-size:14px;color:#e3d3a6;margin-top:5px;">${e(site.motto)}.</div>
        </td></tr>
        <tr><td style="height:4px;background:${BRASS};font-size:0;line-height:0;">&nbsp;</td></tr>
        <tr><td style="padding:34px 36px 6px;">
          <h1 style="margin:0 0 18px;font-family:${SERIF};font-weight:normal;font-size:26px;line-height:1.25;color:${INK};">${e(content.heading)}</h1>
          ${content.greeting ? `<p style="margin:0 0 14px;font-family:${SANS};font-size:15px;line-height:1.65;color:${INK};">${e(content.greeting)}</p>` : ""}
          ${paragraphs}
        </td></tr>
        ${rows}
        ${actions}
        ${closing}
        ${contact}
        ${note}
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  return { text, html };
}