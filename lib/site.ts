export type Phone = {
  label?: string;
  display: string;
  href: string;
};

export const site = {
  name: "Kidron Security Investigation Agency",
  shortName: "Kidron",
  tagline: "Security Investigation Agency",

  addressLines: [
    "Cortez Building, Second Floor, Ortega Street,",
    "Barangay IV, San Fernando City, La Union 2500",
  ],

  // Cellphones: visitors can call or text these
  mobileNumbers: [
    { display: "0917 982 3148", href: "tel:+639179823148" },
    { display: "0939 904 3527", href: "tel:+639399043527" },
  ] as Phone[],

  // Office landlines
  officePhones: [
    { label: "Telefax", display: "(072) 888-0173", href: "tel:+63728880173" },
    {
      label: "GM direct line",
      display: "(072) 603-04-74",
      href: "tel:+63726030474",
    },
    {
      label: "GM direct line",
      display: "(072) 619-45-76",
      href: "tel:+63726194576",
    },
    {
      label: "Admin/HR office",
      display: "(072) 687-18-36",
      href: "tel:+63726871836",
    },
  ] as Phone[],

  emails: ["kidron_ksia@yahoo.com", "kidronksia@gmail.com"],

  facebookUrl: "https://www.facebook.com/kidronksia",

  // Same hours for every business
  hours: { days: "Monday to Saturday", time: "8:00 AM to 5:00 PM" },

  // From the company flyer
  legalName: "Kidron Security Investigation Agency, OPC.",
  established: 1994,
  motto: "We serve to protect",
  // The CEO's name and photo are intentionally not shown on the site.
  leader: { title: "President & CEO" },
  // PLACEHOLDER: draft message. Replace with the CEO's own words.
  ceoMessage: {
    headline: "Since 1994, our promise has been simple: we serve to protect.",
    paragraphs: [
      "Behind every guard on post, every investigation, and every business under the Kidron name are people who take that promise seriously. We treat our clients’ safety, privacy, and trust with the care they deserve.",
      "We will keep growing so that more families and businesses in our community can count on us. Thank you for trusting Kidron.",
    ],
  },
  branchOffices: ["Pangasinan", "Ilocos Sur", "Ilocos Norte", "Cagayan"],
  serviceGroups: [
    {
      title: "Security",
      items: [
        "Security Guards",
        "VIP Escort",
        "Close-In Security",
        "Security Survey & Planning",
        "Security Consultancy",
      ],
    },
    {
      title: "Investigation",
      items: [
        "Credit Investigation",
        "House Detectives",
        "Background Investigation",
        "Confidential Investigation",
        "Surveillance Operation",
      ],
    },
  ],

  // Exact office location (from the company's Google Maps link)
  map: {
    embedUrl: "https://www.google.com/maps?q=16.616442,120.315222&z=18&output=embed",
    openUrl: "https://maps.app.goo.gl/bp2btQHdvTxvc4Rp9",
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=16.616442,120.315222",
  },
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/businesses", label: "Businesses" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
];