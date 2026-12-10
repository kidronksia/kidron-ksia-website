import { NextResponse } from "next/server";
import {
  educationOptions,
  experienceOptions,
  getPosition,
  positionLabel,
  regions,
} from "@/lib/careers";
import {
  formatDate,
  isEmail,
  isMobile,
  isPastDate,
  nowInManila,
  oneLine,
  resumeKind,
  text,
} from "@/lib/forms";
import { recipients, renderEmail, sendMail } from "@/lib/mail";
import { site } from "@/lib/site";
import { clientIp, verifyTurnstile } from "@/lib/turnstile";

const MAX_RESUME_BYTES = 4 * 1024 * 1024;

function fail(error: string, status: number) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  let data: FormData;
  try {
    data = await request.formData();
  } catch {
    return fail("Invalid request.", 400);
  }

  // Hidden field: only bots fill it in. Pretend it worked.
  if (text(data, "website")) return NextResponse.json({ ok: true });

  // ---- Human check (Cloudflare Turnstile) ----
  try {
    const passed = await verifyTurnstile(
      text(data, "turnstileToken", 2100),
      clientIp(request)
    );
    if (!passed) {
      return fail("The verification failed. Please try again.", 400);
    }
  } catch (error) {
    console.error("Turnstile check failed:", error);
    return fail("We could not verify the request.", 500);
  }

  // ---- Read and check everything again on the server ----
  const positionSlug = text(data, "position", 40);
  const position = positionSlug === "general" ? null : getPosition(positionSlug);
  const region = text(data, "region", 80);
  // Sent as "La Union, Region I (Ilocos Region)" or "Anywhere in Region I ..."
  const branch = text(data, "branch", 120);
  const chosenRegion = regions.find((r) => r.name === region);
  const validLocation =
    !!chosenRegion &&
    (branch === `Anywhere in ${region}` ||
      chosenRegion.places.some((place) => branch === `${place}, ${region}`));
  const firstName = text(data, "firstName", 80);
  const lastName = text(data, "lastName", 80);
  const email = text(data, "email", 254);
  const mobile = text(data, "mobile", 30);
  const birthdate = text(data, "birthdate", 10);
  const address = text(data, "address", 200);
  const education = text(data, "education", 60);
  const experience = text(data, "experience", 60);

  const valid =
    (positionSlug === "general" || position) &&
    (!position?.atBranches || validLocation) &&
    firstName &&
    lastName &&
    isEmail(email) &&
    isMobile(mobile) &&
    isPastDate(birthdate) &&
    address &&
    educationOptions.includes(education) &&
    experienceOptions.includes(experience) &&
    data.get("consent");

  if (!valid) {
    return fail("Please check the form and try again.", 400);
  }

  const fullName = `${firstName} ${lastName}`;

  // ---- The resume, if one was attached ----
  let resume: { filename: string; content: Buffer } | null = null;
  const file = data.get("resume");
  if (file instanceof File && file.size > 0) {
    if (file.size > MAX_RESUME_BYTES) {
      return fail("The resume is too large. Please choose a file under 4 MB.", 400);
    }
    const buffer = Buffer.from(await file.arrayBuffer());
    const kind = resumeKind(buffer, file.name);
    if (!kind) {
      return fail("The resume must be a PDF or Word file.", 400);
    }
    resume = { filename: `Resume - ${fullName}${kind}`, content: buffer };
  }

  const positionTitle = position ? position.title : "General application";
  const placement = position ? position.placement : "";
  const locationLabel = position?.atBranches ? branch : "";

  // ---- Email to the company ----
  try {
    const rows: [string, string][] = [
      ["Position", positionTitle],
      ...(placement ? ([["Placement", placement]] as [string, string][]) : []),
      ...(locationLabel
        ? ([["Preferred location", locationLabel]] as [string, string][])
        : []),
      ["Name", fullName],
      ["Email", email],
      ["Mobile number", mobile],
      ["Birthdate", formatDate(birthdate)],
      ["Address", address],
      ["Highest education", education],
      ["Work experience", experience],
      ["Resume", resume ? `Attached (${resume.filename})` : "Not provided"],
    ];
    const details = renderEmail({
      preheader: `${fullName} applied for ${positionTitle}`,
      heading: "New application received",
      paragraphs: [
        `${fullName} applied through the website for ${
          position ? positionLabel(position) : "a general application"
        }.`,
      ],
      rowsTitle: "Applicant details",
      rows,
      actions: [
        { label: "Reply by email", href: `mailto:${email}` },
        { label: "Call", href: `tel:${mobile.replace(/[^0-9+]/g, "")}` },
      ],
      note: `Received through the Kidron website on ${nowInManila()}.${
        resume ? " The resume is attached to this email." : ""
      }`,
    });
    await sendMail({
      to: recipients(),
      subject: oneLine(
        `New application: ${positionTitle}${
          placement ? ` (${placement})` : ""
        } - ${fullName}`
      ),
      text: details.text,
      html: details.html,
      replyTo: email,
      attachments: resume ? [resume] : undefined,
    });
    console.log(`Application email sent to ${recipients().join(", ")}`);
  } catch (error) {
    console.error("Application email failed:", error);
    return fail("We could not send your application.", 500);
  }

  // ---- Confirmation to the applicant ----
  // If this one fails, the application itself was still delivered.
  try {
    const confirmation = renderEmail({
      preheader: "We have received your application.",
      heading: "Thank you for your application",
      greeting: `Dear ${firstName} ${lastName},`,
      paragraphs: [
        `Thank you for your interest in joining ${site.name}. We have received your application for ${
          position ? `the position of ${position.title}` : "employment with us"
        }.`,
        "Our team will review your application and will contact you should your qualifications match our needs. Please keep your phone available.",
      ],
      rowsTitle: "Your application",
      rows: [
        ["Position", positionTitle],
        ...(placement ? ([["Placement", placement]] as [string, string][]) : []),
        ...(locationLabel
          ? ([["Preferred location", locationLabel]] as [string, string][])
          : []),
      ],
      closing: ["Sincerely,", site.legalName],
      showContact: true,
      note: "This is an automated confirmation. If you did not submit this application, you may disregard this message.",
    });
    await sendMail({
      to: email,
      subject: `Thank you for your application - ${site.name}`,
      text: confirmation.text,
      html: confirmation.html,
    });
  } catch (error) {
    console.error("Application confirmation email failed:", error);
  }

  return NextResponse.json({ ok: true });
}