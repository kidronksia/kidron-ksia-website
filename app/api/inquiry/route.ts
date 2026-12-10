import { NextResponse } from "next/server";
import { getBusiness } from "@/lib/businesses";
import { regions } from "@/lib/careers";
import { isEmail, isMobile, nowInManila, oneLine, text } from "@/lib/forms";
import { dutyOptions, shiftOptions } from "@/lib/inquiry";
import { recipients, renderEmail, sendMail } from "@/lib/mail";
import { site } from "@/lib/site";
import { clientIp, verifyTurnstile } from "@/lib/turnstile";

// An optional row is added to the email only when the visitor filled it in
function optional(label: string, value: string): [string, string][] {
  return value ? [[label, value]] : [];
}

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
  const business = getBusiness(text(data, "business"));
  const service = text(data, "service");
  const firstName = text(data, "firstName", 80);
  const lastName = text(data, "lastName", 80);
  const email = text(data, "email", 254);
  const mobile = text(data, "mobile", 30);

  // Designation (region and place), organization, shift, and hours of duty are asked only for
  // Kidron Security Investigation Agency. Other businesses need just the basics.
  const isKsia = business?.slug === "ksia";
  const region = isKsia ? text(data, "region", 80) : "";
  const location = isKsia ? text(data, "location", 80) : "";
  const chosenRegion = regions.find((r) => r.name === region);
  const organization = isKsia ? text(data, "organization", 150) : "";
  const shift = isKsia ? text(data, "shift", 40) : "";
  const duty = isKsia ? text(data, "duty", 40) : "";

  const valid =
    business &&
    business.services.includes(service) &&
    firstName &&
    lastName &&
    isEmail(email) &&
    isMobile(mobile) &&
    (region === "" || chosenRegion) &&
    (location === "" || chosenRegion?.places.includes(location)) &&
    (shift === "" || shiftOptions.includes(shift)) &&
    (duty === "" || dutyOptions.includes(duty)) &&
    data.get("consent");

  if (!valid || !business) {
    return fail("Please check the form and try again.", 400);
  }

  const fullName = `${firstName} ${lastName}`;

  // ---- Email to the company ----
  try {
    const details = renderEmail({
      preheader: `${fullName} sent an inquiry about ${service}`,
      heading: "New inquiry received",
      paragraphs: [
        `${fullName} sent an inquiry through the website for ${business.name}.`,
      ],
      rowsTitle: "Inquiry details",
      rows: [
        ["Business", business.name],
        ["Service or product", service],
        ["Name", fullName],
        ["Email", email],
        ["Mobile number", mobile],
        ...optional("Designation (region)", region),
        ...optional("Designation (province / city)", location),
        ...optional("Organization / Company", organization),
        ...optional("Shift", shift),
        ...optional("Hours of duty", duty),
      ],
      actions: [
        { label: "Reply by email", href: `mailto:${email}` },
        { label: "Call", href: `tel:${mobile.replace(/[^0-9+]/g, "")}` },
      ],
      note: `Received through the Kidron website on ${nowInManila()}.`,
    });
    await sendMail({
      to: recipients(),
      subject: oneLine(
        `New inquiry: ${business.shortName} - ${service} - ${fullName}`
      ),
      text: details.text,
      html: details.html,
      replyTo: email,
    });
    console.log(`Inquiry email sent to ${recipients().join(", ")}`);
  } catch (error) {
    console.error("Inquiry email failed:", error);
    return fail("We could not send your inquiry.", 500);
  }

  // ---- Confirmation to the visitor ----
  // If this one fails, the inquiry itself was still delivered.
  try {
    const confirmation = renderEmail({
      preheader: "We have received your inquiry and will be in touch shortly.",
      heading: "Thank you for your inquiry",
      greeting: `Dear ${firstName} ${lastName},`,
      paragraphs: [
        `Thank you for contacting ${business.name}. We have received your inquiry, and a member of our team will contact you shortly to confirm the details.`,
        `Our offices are open ${site.hours.days}, ${site.hours.time}. If your matter is urgent, you are welcome to call us or message us on our Facebook page.`,
      ],
      rowsTitle: "Your inquiry",
      rows: [
        ["Business", business.name],
        ["Service or product", service],
        ...optional("Designation (region)", region),
        ...optional("Designation (province / city)", location),
        ...optional("Shift", shift),
        ...optional("Hours of duty", duty),
      ],
      closing: ["Sincerely,", site.legalName],
      showContact: true,
      note: "This is an automated confirmation. If you did not send this inquiry, you may disregard this message.",
    });
    await sendMail({
      to: email,
      subject: `Thank you for your inquiry - ${site.name}`,
      text: confirmation.text,
      html: confirmation.html,
    });
  } catch (error) {
    console.error("Inquiry confirmation email failed:", error);
  }

  return NextResponse.json({ ok: true });
}