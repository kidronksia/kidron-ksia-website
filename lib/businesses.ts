import { site, type Phone } from "./site";

// Colors for a business page, taken from its logo.
export type BusinessTheme = {
  dark: string; // main dark background
  deep: string; // darker shade, used in gradients
  accent: string; // buttons and highlights
  accentSoft: string; // lighter accent, used for hover and gradient text
  onAccent: string; // text color on top of the accent
  tint: string; // soft page background
  secondary?: string; // optional second logo color
};

export type Business = {
  slug: string;
  name: string;
  shortName: string; // used in tight spaces such as the footer
  tagline?: string;
  summary: string; // one line, shown on cards
  description: string; // shown on the business page
  logo: string;
  logoAlt: string;
  // Percent of the round logo badge left empty around the logo (default 12).
  // Round logos can use a small number; logos with square corners need more.
  logoPadding?: number;
  established?: number;
  // If set, the card links here instead of /businesses/[slug]
  href?: string;
  theme: BusinessTheme;
  services: string[];
  contact: {
    addressLines: string[];
    landlines: Phone[];
    mobiles: Phone[];
    emails: string[];
    facebookUrl: string;
  };
  map: { embedUrl: string; openUrl: string; directionsUrl: string };
  // Shown as "Licensed". The permit number appears only when it is filled in.
  license: { licensed: boolean; permitNo?: string };
};

// ---- Shared details ----

const kidronFacebook = "https://www.facebook.com/kidronksia/";

// Landlines shared by the businesses at the main office
const sharedLandlines: Phone[] = [
  { display: "(072) 888-0173", href: "tel:+63728880173" },
  { display: "(072) 603-0474", href: "tel:+63726030474" },
];

const mainOffice = {
  addressLines: site.addressLines,
  landlines: sharedLandlines,
  mobiles: site.mobileNumbers,
};

// ---- LM Gunstone has its own location ----

// The map uses the shop's own Google Maps listing (LM GUNSTONE, on Quirino St).
// The listing ID makes Google show that exact pin, with the shop's name.
const gunstoneCid = "12855691419613367950";
const gunstonePlaceId = "ChIJd15yl8WPkTMRjo4X2DuXaLI";
const gunstoneLat = 16.6071454;
const gunstoneLng = 120.3070148;
const gunstoneMap = {
  embedUrl: `https://www.google.com/maps?cid=${gunstoneCid}&z=18&output=embed`,
  openUrl: "https://maps.app.goo.gl/XgeF4of7nuZYDJVV8",
  directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${gunstoneLat},${gunstoneLng}&destination_place_id=${gunstonePlaceId}`,
};

// ---- The businesses, in display order ----

export const businesses: Business[] = [
  {
    slug: "ksia",
    name: "Kidron Security Investigation Agency",
    shortName: "KSIA",
    tagline: site.motto,
    summary: "Security and investigation services since 1994.",
    description: `${site.legalName} was established in ${site.established} and has its main office in San Fernando City, La Union. It offers a full range of security and investigation services, from security guards and close-in protection to background and confidential investigations.`,
    logo: "/images/kidron-ksia-logo.jpg",
    logoAlt: "Kidron Security Investigation Agency logo",
    logoPadding: 2,
    established: site.established,
    href: "/about", // this website is KSIA's own, so the card opens its About page
    theme: {
      dark: "#17261f",
      deep: "#0f1a15",
      accent: "#b8923a",
      accentSoft: "#e3d3a6",
      onAccent: "#16201b",
      tint: "#e8ece8",
    },
    services: site.serviceGroups.flatMap((group) => group.items),
    contact: {
      addressLines: site.addressLines,
      landlines: site.officePhones,
      mobiles: site.mobileNumbers,
      emails: site.emails,
      facebookUrl: site.facebookUrl,
    },
    map: site.map,
    license: { licensed: true }, // PLACEHOLDER: add permitNo when it is sent
  },

  {
    slug: "thrifttroopers",
    name: "ThriftTroopers Security and Military Supplies",
    shortName: "ThriftTroopers",
    tagline: "Security You Can Trust, Supplies You Can Rely On.",
    summary: "Security and military supplies in San Fernando, La Union.",
    description:
      "ThriftTroopers is a supplier of security and military supplies in the City of San Fernando, La Union. It carries uniforms, tactical gear, footwear, protective equipment, and outdoor essentials for security work and the outdoors.",
    logo: "/images/businesses/thrifttroopers.jpg",
    logoAlt: "ThriftTroopers Security and Military Supplies logo",
    logoPadding: 8,
    theme: {
      dark: "#3a2a1a",
      deep: "#241a10",
      accent: "#f2c200",
      accentSoft: "#fbe58a",
      onAccent: "#241a10",
      tint: "#f0e6d3",
    },
    services: [
      "Military Uniforms & Apparel",
      "Tactical & Combat Gear",
      "Footwear & Accessories",
      "Bags, Packs & Load Carriers",
      "Helmets & Protective Gear",
      "Camping & Outdoor Equipment",
      "Tools & Multi-Purpose Gear",
      "Firearms Accessories & Cleaning Kits",
      "Morale Patches & Insignia",
      "Survival & Emergency Supplies",
    ],
    contact: {
      ...mainOffice,
      // CHECK: spelled as sent. The business name has two t's (ThriftTroopers).
      emails: ["thriftroopers@gmail.com"],
      facebookUrl: "https://www.facebook.com/profile.php?id=61563474869637",
    },
    map: site.map,
    license: { licensed: true }, // PLACEHOLDER: add permitNo when it is sent
  },

  {
    slug: "mst-bookkeeping",
    name: "MST Bookkeeping Services",
    shortName: "MST Bookkeeping Services",
    tagline:
      "Bookkeeping is the first step of successful accounting. We can help you take care of your books and stay on top of all your finances.",
    summary: "Bookkeeping, tax, and filing help to keep your finances in order.",
    description:
      "MST Bookkeeping Services helps clients take care of their books and stay on top of their finances. Services range from bookkeeping and account reconciliations to taxation, BIR filing, permit and license processing, and financial reporting.",
    logo: "/images/businesses/mst-bookkeeping.jpg",
    logoAlt: "MST Bookkeeping Services logo",
    logoPadding: 10,
    theme: {
      dark: "#123a5c",
      deep: "#0b2740",
      accent: "#19b2e6",
      accentSoft: "#a9e3f7",
      onAccent: "#0b2740",
      tint: "#e2eef5",
    },
    services: [
      "Auditing",
      "Taxation",
      "BIR Filing & Reporting",
      "Account Reconciliations",
      "Permit & License Processing",
      "Financial Statement & Reporting",
    ],
    contact: {
      ...mainOffice,
      emails: ["mst_bookkeeping@yahoo.com.ph"],
      facebookUrl: kidronFacebook, // no page of its own yet
    },
    map: site.map,
    license: { licensed: true }, // PLACEHOLDER: add permitNo when it is sent
  },

  {
    slug: "desserret-manpower",
    name: "Desserret Manpower Services",
    shortName: "Desserret Manpower Services",
    summary:
      "Janitorial, manpower, and cleaning services for homes and businesses.",
    description:
      "Desserret Manpower Services provides janitorial and manpower services, sanitation and disinfection, and cleaning for homes and commercial spaces. It also sells cleaning materials and toiletries.",
    logo: "/images/businesses/desserret-manpower.jpg",
    logoAlt: "Desserret Manpower Services logo",
    logoPadding: 2,
    theme: {
      dark: "#8f1419",
      deep: "#5e0c10",
      accent: "#f2c21b",
      accentSoft: "#fbe9a0",
      onAccent: "#3a0b0d",
      tint: "#f8efd0",
    },
    services: [
      "Janitorial and Manpower Services",
      "Sanitation & Disinfection",
      "Residential & Commercial Cleaning Services",
      "Selling of Cleaning Materials & Toiletries",
    ],
    contact: {
      ...mainOffice,
      emails: ["desserret.manpower@yahoo.com"],
      facebookUrl: kidronFacebook, // no page of its own yet
    },
    map: site.map,
    license: { licensed: true }, // PLACEHOLDER: add permitNo when it is sent
  },

  {
    slug: "lmm-airsoft",
    name: "LMM Airsoft and Tactical Supplies Trading",
    shortName: "LMM Airsoft",
    summary: "Airsoft guns, tactical gear, and accessories.",
    description:
      "LMM Airsoft and Tactical Supplies Trading, established in 2026, supplies airsoft guns and replicas along with the gear that goes with them: pellets and BBs, magazines and gas, tactical apparel, parts and upgrades, batteries and chargers, and optics. It also takes custom orders and repairs.",
    logo: "/images/businesses/lmm-airsoft.jpg",
    logoAlt: "LMM Airsoft and Tactical Supplies Trading logo",
    logoPadding: 2,
    established: 2026,
    theme: {
      dark: "#14141c",
      deep: "#0a0a10",
      accent: "#e0242f",
      accentSoft: "#f5a3a8",
      onAccent: "#ffffff",
      tint: "#ebe3e4",
    },
    services: [
      "Airsoft Guns & Replicas",
      "Pellets & BBs",
      "Magazines & Gas",
      "Tactical Gear & Apparel",
      "Parts & Upgrades",
      "Batteries & Chargers",
      "Optics & Accessories",
      "Custom Orders & Repair",
    ],
    contact: {
      ...mainOffice,
      emails: ["lmmairsoft2026@gmail.com"],
      facebookUrl: "https://www.facebook.com/profile.php?id=61596237527761",
    },
    map: site.map,
    license: { licensed: true }, // PLACEHOLDER: add permitNo when it is sent
  },

  {
    slug: "lm-gunstone",
    name: "LM Gunstone",
    shortName: "LM Gunstone",
    tagline: "A Licensed Gun Repair Shop",
    summary: "A licensed gun repair shop in San Fernando City, La Union.",
    description:
      "LM Gunstone is a licensed gun repair shop on Lacsamana Road in Barangay Poro, San Fernando City. It handles repair and maintenance, parts replacement, and cleaning and reconditioning, along with other general gun services.",
    logo: "/images/businesses/lm-gunstone.jpg",
    logoAlt: "LM Gunstone, a licensed gun repair shop, logo",
    logoPadding: 2,
    theme: {
      dark: "#1d1b0e",
      deep: "#12110a",
      accent: "#e8e04a",
      accentSoft: "#f5f1a8",
      onAccent: "#1a1a10",
      tint: "#f1efd6",
      secondary: "#e01b1b",
    },
    services: [
      "Gun Repair & Maintenance",
      "Parts Replacement",
      "Cleaning & Reconditioning",
      "General Gun Services",
    ],
    contact: {
      addressLines: [
        "Lacsamana Road, Quirino Site,",
        "Barangay Poro, San Fernando City, La Union",
      ],
      // Own landline first, then the shared cellphones
      landlines: [{ display: "(072) 687-7233", href: "tel:+63726877233" }],
      mobiles: site.mobileNumbers,
      emails: ["lm_gunstone@yahoo.com"],
      facebookUrl: kidronFacebook, // no page of its own yet
    },
    map: gunstoneMap,
    license: { licensed: true }, // PLACEHOLDER: add permitNo when it is sent
  },
];

export function getBusiness(slug: string): Business | undefined {
  return businesses.find((b) => b.slug === slug);
}

export function businessHref(b: Business): string {
  return b.href ?? `/businesses/${b.slug}`;
}