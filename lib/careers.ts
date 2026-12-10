import { site } from "./site";

export type PositionIconName =
  | "guard"
  | "ladyGuard"
  | "it"
  | "hr"
  | "secretary"
  | "accountant";

export type Position = {
  slug: string;
  icon: PositionIconName;
  title: string;
  // Where the person will be assigned, shown as the placement
  placement: string;
  // True when the form should ask which branch the applicant prefers
  atBranches: boolean;
  type: string;
  summary: string;
  requirements: string[];
};

// Both guard positions are open at the main branch and every branch office
const mainBranch = "San Fernando City Main";
const placement = "All branches";

// Where applicants can email their documents
export const applicationEmail = "kidronksia@gmail.com";

// Requirements from the hiring poster
export const guardRequirements = [
  "SG License",
  "201 Files",
  "Diploma",
  "Birth Certificate",
  "NBI / Police Clearance",
  "Barangay Clearance",
  "2x2 Picture",
  "SSS",
  "PhilHealth",
  "TIN",
  "Pag-IBIG",
];

export const positions: Position[] = [
  {
    slug: "security-guard",
    icon: "guard",
    title: "Security Guard",
    placement,
    atBranches: true,
    type: "Full-time",
    summary:
      "Stand post at client sites, keep watch, and help keep people and property safe.",
    requirements: guardRequirements,
  },
  {
    slug: "lady-guard",
    icon: "ladyGuard",
    title: "Lady Guard",
    placement,
    atBranches: true,
    type: "Full-time",
    summary:
      "Stand post at client sites, keep watch, and help keep people and property safe.",
    requirements: guardRequirements,
  },
];

export const educationOptions = [
  "High school graduate",
  "Vocational / TESDA",
  "College level",
  "College graduate",
  "Postgraduate",
];

export const experienceOptions = [
  "No experience yet",
  "Less than 1 year",
  "1 to 3 years",
  "3 to 5 years",
  "More than 5 years",
];

// Branch choices in the form: the main branch first, then the branch offices
export const branchChoices = [mainBranch, ...site.branchOffices];

// Luzon regions and their provinces or cities, for the application form
export const regions: { name: string; places: string[] }[] = [
  {
    name: "Region I (Ilocos Region)",
    places: [
      "Ilocos Norte",
      "Ilocos Sur",
      "La Union",
      "Pangasinan",
    ],
  },
  {
    name: "Region II (Cagayan Valley)",
    places: [
      "Batanes",
      "Cagayan",
      "Isabela",
      "Nueva Vizcaya",
      "Quirino",
    ],
  },
  {
    name: "Region III (Central Luzon)",
    places: [
      "Aurora",
      "Bataan",
      "Bulacan",
      "Nueva Ecija",
      "Pampanga",
      "Tarlac",
      "Zambales",
    ],
  },
  {
    name: "Region IV-A (CALABARZON)",
    places: [
      "Batangas",
      "Cavite",
      "Laguna",
      "Quezon",
      "Rizal",
    ],
  },
  {
    name: "MIMAROPA Region (Region IV-B)",
    places: [
      "Marinduque",
      "Occidental Mindoro",
      "Oriental Mindoro",
      "Palawan",
      "Romblon",
    ],
  },
  {
    name: "Region V (Bicol Region)",
    places: [
      "Albay",
      "Camarines Norte",
      "Camarines Sur",
      "Catanduanes",
      "Masbate",
      "Sorsogon",
    ],
  },
  {
    name: "Cordillera Administrative Region (CAR)",
    places: [
      "Abra",
      "Apayao",
      "Baguio City",
      "Benguet",
      "Ifugao",
      "Kalinga",
      "Mountain Province",
    ],
  },
  {
    name: "National Capital Region (NCR)",
    places: [
      "Caloocan",
      "Las Piñas",
      "Makati",
      "Malabon",
      "Mandaluyong",
      "Manila",
      "Marikina",
      "Muntinlupa",
      "Navotas",
      "Parañaque",
      "Pasay",
      "Pasig",
      "Pateros",
      "Quezon City",
      "San Juan",
      "Taguig",
      "Valenzuela",
    ],
  },
];

// Marks the places where Kidron already has an office
export function placeLabel(place: string): string {
  if (place === "La Union") return `${place} (Main Branch)`;
  return site.branchOffices.some((branch) => branch === place)
    ? `${place} (Branch)`
    : place;
}

// "Security Guard (All branches)", used in the form's dropdown
export function positionLabel(position: Position): string {
  return `${position.title} (${position.placement})`;
}

export function getPosition(slug: string): Position | undefined {
  return positions.find((p) => p.slug === slug);
}

export function applyHref(position?: Position): string {
  return position ? `/careers/apply?position=${position.slug}` : "/careers/apply";
}