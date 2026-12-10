import { businesses } from "./businesses";
import { positions } from "./careers";
import { site } from "./site";

// The questions and answers shown by the chat assistant.
// Most answers are built from the company data, so they stay correct when
// the hours, address, businesses, or positions change.

export type FaqLink = { label: string; href: string; external?: boolean };

export type Faq = {
  id: string;
  question: string;
  answer: string;
  links?: FaqLink[];
};

const [opens, closes] = site.hours.time.split(" to ");
const services = site.serviceGroups.flatMap((group) => group.items);
const affiliated = businesses.filter((b) => b.slug !== "ksia");

function list(items: string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}

const facebook: FaqLink = {
  label: "Open our Facebook page",
  href: site.facebookUrl,
  external: true,
};

export const faqs: Faq[] = [
  {
    id: "about",
    question: "What is Kidron?",
    answer: `${site.legalName} has provided security and investigation services from San Fernando City, La Union since ${site.established}. We offer security guards, VIP escort, close-in security, and a full range of investigations, and we work alongside ${affiliated.length} affiliated businesses. Our motto: ${site.motto.toLowerCase()}.`,
    links: [{ label: "About us", href: "/about" }],
  },
  {
    id: "hours",
    question: "What are your opening and closing hours?",
    answer: `We open at ${opens} and close at ${closes}, ${site.hours.days}. This applies to all of our businesses.`,
    links: [{ label: "Contact page", href: "/contact" }],
  },
  {
    id: "location",
    question: "Where is your office?",
    answer: `Our main office is at ${site.addressLines.join(" ")}`,
    links: [
      { label: "Get directions", href: site.map.directionsUrl, external: true },
      { label: "Contact page", href: "/contact" },
    ],
  },
  {
    id: "contact",
    question: "How can I contact you?",
    answer: `You can call or text ${site.mobileNumbers
      .map((n) => n.display)
      .join(" or ")}, email ${site.emails.join(" or ")}, or message us on our Facebook page.`,
    links: [{ label: "Contact page", href: "/contact" }, facebook],
  },
  {
    id: "services",
    question: "What services do you offer?",
    answer: `Our services are: ${list(services)}.`,
    links: [{ label: "See our services", href: "/#services" }],
  },
  {
    id: "businesses",
    question: "What are your other businesses?",
    answer: `Besides ${businesses[0].name}, we have ${list(
      affiliated.map((b) => b.name)
    )}.`,
    links: [{ label: "Our businesses", href: "/businesses" }],
  },
  {
    id: "inquire",
    question: "How do I send an inquiry?",
    answer:
      "Press Inquire Now, choose the business and the service or product you need, add your details, and send. We will call you back to confirm.",
    links: [{ label: "Inquire Now", href: "/appointment" }],
  },
  {
    id: "hiring",
    question: "Are you hiring?",
    answer: `Yes. We are hiring for: ${list(
      positions.map((p) => `${p.title} (${p.placement})`)
    )}.`,
    links: [
      { label: "See open positions", href: "/careers" },
      { label: "Apply now", href: "/careers/apply" },
    ],
  },
  {
    id: "apply",
    question: "How do I apply for a job?",
    answer:
      "Open the Careers page, choose a position, and fill in the application form. You can attach your resume as a PDF or Word file, up to 4 MB.",
    links: [{ label: "Apply now", href: "/careers/apply" }],
  },
  {
    id: "branches",
    question: "Do you have branch offices?",
    answer: `Yes. Besides our main office in San Fernando City, we have branch offices in ${list(
      site.branchOffices
    )}.`,
    links: [{ label: "Where we operate", href: "/about" }],
  },
  {
    id: "licensed",
    question: "Are you licensed?",
    answer: "Yes. Our businesses are licensed and operate with the required permits.",
  },
  {
    id: "facebook",
    question: "Can I message you on Facebook?",
    answer:
      "Yes. Open our Facebook page and press Message. We will reply as soon as we can.",
    links: [facebook],
  },
];