export type ServiceIconName =
  | "guard"
  | "investigation"
  | "event"
  | "escort"
  | "consulting";

export type Service = {
  slug: string;
  title: string;
  category: "Security" | "Investigation";
  summary: string;
  icon: ServiceIconName;
  image: string;
  imageAlt: string;
  // Which part of the photo stays visible when it is cropped to fit
  imagePosition?: string;
};

// The ten services from the company flyer, alternating between security and
// investigation so the slider feels varied.
// PLACEHOLDER PHOTOS: five photos are reused with different crops. Swap in a
// real photo for each service by changing its `image` path.
const guards = "/images/services/security-guard-services.jpg";
const escort = "/images/services/escort-protection-services.jpg";
const crowd = "/images/services/event-security-services.jpg";
const desk = "/images/services/investigation-services.jpg";
const control = "/images/services/security-assessment.jpg";

export const services: Service[] = [
  {
    slug: "security-guards",
    title: "Security Guards",
    category: "Security",
    summary:
      "Trained guards for offices, stores, schools, and residential areas, assigned by shift and post.",
    icon: "guard",
    image: guards,
    imageAlt: "Security guard speaking on a handheld radio",
  },
  {
    slug: "confidential-investigation",
    title: "Confidential Investigation",
    category: "Investigation",
    summary:
      "Fact-finding and case support handled with care and kept private.",
    icon: "investigation",
    image: desk,
    imageAlt: "Investigator's desk with case files, a camera, and a magnifying glass",
    imagePosition: "20% center",
  },
  {
    slug: "vip-escort",
    title: "VIP Escort",
    category: "Security",
    summary:
      "Escort and protection for VIPs and their valuables while in transit.",
    icon: "escort",
    image: escort,
    imageAlt: "Security team escorting a client to a waiting car",
    imagePosition: "70% center",
  },
  {
    slug: "background-investigation",
    title: "Background Investigation",
    category: "Investigation",
    summary:
      "Checking a person's history, such as work record and references, before you hire or partner.",
    icon: "investigation",
    image: desk,
    imageAlt: "Investigator's desk with case files, a camera, and a magnifying glass",
    imagePosition: "85% center",
  },
  {
    slug: "close-in-security",
    title: "Close-In Security",
    category: "Security",
    summary:
      "Personal protection from right beside the person who needs it, wherever they go.",
    icon: "escort",
    image: crowd,
    imageAlt: "Security officer with an earpiece watching over a crowd",
    imagePosition: "25% center",
  },
  {
    slug: "credit-investigation",
    title: "Credit Investigation",
    category: "Investigation",
    summary:
      "A look into a person's or business's credit standing before you lend or make a deal.",
    icon: "investigation",
    image: desk,
    imageAlt: "Investigator's desk with case files, a camera, and a magnifying glass",
    imagePosition: "50% 20%",
  },
  {
    slug: "security-survey-planning",
    title: "Security Survey & Planning",
    category: "Security",
    summary:
      "A walkthrough of your site that finds weak points and ends in a clear security plan.",
    icon: "consulting",
    image: control,
    imageAlt: "Security staff monitoring camera feeds in a control room",
    imagePosition: "20% center",
  },
  {
    slug: "house-detectives",
    title: "House Detectives",
    category: "Investigation",
    summary:
      "Detectives who keep watch over a premises and look into theft and other incidents.",
    icon: "investigation",
    image: desk,
    imageAlt: "Investigator's desk with case files, a camera, and a magnifying glass",
    imagePosition: "50% 80%",
  },
  {
    slug: "security-consultancy",
    title: "Security Consultancy",
    category: "Security",
    summary:
      "Expert advice on protecting your people, property, and daily operations.",
    icon: "consulting",
    image: control,
    imageAlt: "Security staff monitoring camera feeds in a control room",
    imagePosition: "85% center",
  },
  {
    slug: "surveillance-operation",
    title: "Surveillance Operation",
    category: "Investigation",
    summary:
      "Discreet observation and monitoring to gather the facts you need.",
    icon: "investigation",
    image: control,
    imageAlt: "Security staff monitoring camera feeds on a tablet",
    imagePosition: "60% center",
  },
];