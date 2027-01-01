import { PROJECTS } from "./projects";

export const SITE = {
  name: "Precision Cabling & Automation",
  shortName: "Precision Cabling & Automation",
  phoneDisplay: "0413 729 663",
  phoneTel: "+61413729663",
  email: "jamie@projects-consultant.com",
  locality: "Yarraville VIC 3013",
  abn: "ABN: 94 921 400 822",
  /** Registered entity, as shown on the ABN record. Appears in the footer once filled in. */
  legalName: "",
  url: import.meta.env.VITE_SITE_URL,
};

/** Business profiles. Paste the full address and the link appears in the footer and on Contact. */
export const SOCIAL = [
  { label: "Facebook", href: "https://www.facebook.com/precisioncablingautomation" },
  { label: "Instagram", href: "https://www.instagram.com/precisioncabling/" },
].filter((item) => item.href);

export const BASENAME = import.meta.env.BASE_URL.replace(/\/$/, "");

export const NAV = [
  { to: "/services/", label: "Services", menu: "services" },
  { to: "/commercial/", label: "Commercial" },
  { to: "/architects-builders/", label: "Architects & builders" },
  ...(PROJECTS.length ? [{ to: "/work/", label: "Work" }] : []),
  { to: "/about-us/", label: "About" },
  { to: "/contact/", label: "Contact" },
];

export const EXPERIENCE = "15 years in high-end residential work";

/**
 * Shop link for a future Shopify storefront.
 * Set enabled to true and href to the store URL to show it in the header and footer.
 */
export const SHOP_NAV = {
  enabled: false,
  label: "Shop",
  href: "",
};

export const SERVICE_AREAS = [
  {
    region: "Melbourne",
    suburbs: [
      "Toorak",
      "South Yarra",
      "Armadale",
      "Malvern",
      "Kew",
      "Hawthorn",
      "Canterbury",
      "Camberwell",
      "Balwyn",
      "Brighton",
      "Sandringham",
      "Black Rock",
      "Albert Park",
      "Middle Park",
    ],
  },
  {
    region: "Mornington Peninsula",
    suburbs: [
      "Portsea",
      "Sorrento",
      "Blairgowrie",
      "Red Hill",
      "Merricks",
      "Flinders",
      "Shoreham",
      "Mount Martha",
      "Mornington",
    ],
  },
  {
    region: "Bellarine Peninsula",
    suburbs: [
      "Barwon Heads",
      "Point Lonsdale",
      "Queenscliff",
      "Ocean Grove",
      "Portarlington",
    ],
  },
];

export const AREA_SUMMARY = "Melbourne, the Mornington Peninsula, and the Bellarine";

export const PROCESS = [
  {
    step: "01",
    title: "Consult",
    text: "We walk the site with you and learn how it is used.",
  },
  {
    step: "02",
    title: "Design",
    text: "Security, network, lighting and AV planned as one system, with a written scope.",
  },
  {
    step: "03",
    title: "Install & program",
    text: "We install, program and test it, and work in with your builder and other trades.",
  },
  {
    step: "04",
    title: "Support",
    text: "A clear handover, then maintenance and 24/7 urgent support from the same contact.",
  },
];

export const SITE_TYPES = [
  "Private residence",
  "Multi-residence",
  "Commercial",
  "Institutional or other",
];

export const SYSTEM_OPTIONS = [
  "Security & CCTV",
  "Access & intercom",
  "Networks & cabling",
  "Lighting & automation",
  "AV & meeting rooms",
  "Maintenance",
  "Not sure yet",
];

export const TIMELINES = [
  "Urgent — call as well",
  "This month",
  "This quarter",
  "Planning, no fixed date",
];

export const ENQUIRY_TYPES = [
  { value: "consultation", label: "Book a consultation" },
  { value: "trade", label: "Architect, builder or designer project" },
  { value: "maintenance", label: "Maintenance agreement" },
  { value: "urgent", label: "Urgent fault" },
  { value: "general", label: "Something else" },
];
