/** Pages written for a particular client or area. Shown by pages/LandingPage.jsx. */

const ROOM = {
  file: "detail-interior.jpg", width: 1500, height: 1125,
  alt: "Open-plan living room with a timber feature wall",
};
const OFFICE = {
  file: "band-commercial.jpg", width: 2000, height: 857,
  alt: "Modern office with a long glazed corridor",
};
const RACK = {
  file: "service-networks.jpg", width: 1400, height: 934,
  alt: "Network racks with patched cabling",
};
const LIVING = {
  file: "hero-interior.jpg", width: 1320, height: 1650,
  alt: "Sunlit living room with a leather sofa and framed prints",
};

export const COMMERCIAL = {
  path: "/commercial/",
  nav: "Commercial",
  kicker: "Commercial",
  title: "Security, networks and AV for commercial sites.",
  metaTitle: "Commercial security, networks and AV Melbourne",
  description:
    "Access control, CCTV, structured cabling, Wi-Fi and meeting room AV for Melbourne offices and multi-residential buildings. One contact from design to support.",
  lede: "Access control, CCTV, cabling, Wi-Fi and meeting rooms, designed together and supported by one accountable contact.",
  image: OFFICE,
  credentials: true,
  projectType: "commercial",
  sections: [
    {
      title: "Where we work",
      points: [
        "Offices and tenancies, from a fit-out to a system that has outgrown its first design.",
        "Multi-residential buildings and owners corporations: entry, intercom, common-area cameras and building networks.",
        "Institutional sites that need clear records and careful coordination.",
      ],
    },
    {
      title: "What we deliver",
      points: [
        "Access control with user groups, schedules and an audit trail.",
        "CCTV and alarms that work with the doors, not beside them.",
        "Structured cabling, switching and Wi-Fi, with staff, guest and building traffic kept separate.",
        "Meeting rooms people can start without calling for help.",
      ],
    },
    {
      title: "How we work on your site",
      points: [
        "A written scope before work starts.",
        "Work planned around your occupants, including after hours by arrangement.",
        "Coordination with your builder, electrician, IT provider and building manager.",
      ],
    },
    {
      title: "What you keep",
      points: [
        "A record of what was installed and where each cable terminates.",
        "Handover for the people who will run the system.",
        "An optional maintenance agreement, with response times set out in writing.",
      ],
    },
  ],
  faqs: [
    {
      q: "Can you take over a system someone else installed?",
      a: "Often, yes. We inspect it first, then tell you what can stay, what needs attention and what we can support.",
    },
    {
      q: "Can you work with our IT provider?",
      a: "Yes. We agree who looks after what before work starts, and document it at handover.",
    },
    {
      q: "Can the work be staged?",
      a: "Yes. The design covers the whole site, so each stage fits the next and nothing has to be redone.",
    },
  ],
  cta: {
    title: "Discuss your site",
    text: "Tell us about the building, what is there now and what needs to change.",
  },
  links: [
    { to: "/services/access-intercom/", label: "Access & intercom" },
    { to: "/services/networks-cabling/", label: "Networks & cabling" },
    { to: "/services/av-meeting-rooms/", label: "AV & meeting rooms" },
    { to: "/maintenance-agreements/", label: "Maintenance agreements" },
  ],
};

export const TRADE = {
  path: "/architects-builders/",
  nav: "Architects & builders",
  kicker: "Architects, builders and designers",
  title: "The technology, resolved before the walls close.",
  metaTitle: "Technology design for architects and builders",
  description:
    "Security, network, lighting and AV design for architects, builders and interior designers in Melbourne. Early coordination, clear scope, rough-in to handover.",
  lede: "Security, network, lighting control and AV designed early, drawn clearly and delivered by one accountable trade contact.",
  image: ROOM,
  credentials: true,
  intent: "trade",
  sections: [
    {
      title: "During design",
      points: [
        "A review of your drawings against how the client will live or work there.",
        "Keypad, camera, speaker and screen positions agreed with you, so they suit the architecture.",
        "Rack space, power, ventilation and cable routes identified early.",
      ],
    },
    {
      title: "For pricing",
      points: [
        "A written scope that says what is included and what belongs to other trades.",
        "Design and specification only, if you will arrange delivery separately.",
      ],
    },
    {
      title: "On site",
      points: [
        "Rough-in, fit-off and commissioning planned around your program.",
        "Direct coordination with the electrician, joiner and other trades.",
        "One person to call, who knows the design.",
      ],
    },
    {
      title: "At handover",
      points: [
        "Systems programmed, tested and demonstrated to your client.",
        "Cable and equipment records for the project file.",
        "Ongoing support, so your client calls us and not you.",
      ],
    },
  ],
  faqs: [
    {
      q: "When should we bring you in?",
      a: "As early as concept or design development. Cable routes, rack space and lighting control are easier to resolve before documentation is complete.",
    },
    {
      q: "What do you need to start?",
      a: "Floor plans, reflected ceiling and electrical plans if you have them, the timing, and a short note on what the client wants.",
    },
    {
      q: "Do you deal with the client directly?",
      a: "However you prefer. We can work through you, or meet the client with you and keep you informed.",
    },
  ],
  cta: {
    title: "Send us your plans",
    text: "Tell us about the project and its timing. We will reply with how to share the drawings.",
    button: "Discuss a project",
  },
};

export const MAINTENANCE = {
  path: "/maintenance-agreements/",
  nav: "Maintenance agreements",
  kicker: "Support",
  title: "Maintenance agreements",
  metaTitle: "Security and network maintenance agreements",
  description:
    "Scheduled checks, remote support and agreed response times for security, network, lighting and AV systems in Melbourne homes and commercial sites.",
  lede: "Scheduled checks, remote support and a response time agreed in writing, from people who know your system.",
  image: RACK,
  intent: "maintenance",
  sections: [
    {
      title: "What an agreement can cover",
      points: [
        "Scheduled checks of cameras, recording, alarms, access and intercom.",
        "Network and Wi-Fi checks, including equipment updates.",
        "Remote support where the system allows it.",
        "Changes to users, schedules and lighting scenes.",
      ],
    },
    {
      title: "How it is set up",
      points: [
        "We inspect the system and report on its condition.",
        "You receive a written scope: what is checked, how often, the response time and the price.",
        "After each visit, you receive a short record of what was checked and what needs attention.",
      ],
    },
    {
      title: "Who it suits",
      points: [
        "Homes where the system has to work whether or not you are there.",
        "Offices and multi-residential buildings that need records.",
        "Systems installed by others, once we have inspected them.",
      ],
    },
  ],
  faqs: [
    {
      q: "Do I need an agreement to get urgent help?",
      a: "No. Urgent support is available to call at any hour. An agreement sets the response time and the regular checks in writing.",
    },
    {
      q: "How is it priced?",
      a: "By the size of the system and how often it is checked. You have the price in writing before anything starts.",
    },
  ],
  cta: {
    title: "Ask about an agreement",
    text: "Tell us what is installed and where. We will recommend a sensible level of cover.",
    button: "Ask about maintenance",
  },
  links: [
    { to: "/services/home-garden/", label: "Home and garden care for existing clients" },
  ],
};

const AREA_LINKS = [
  { to: "/services/security-cctv/", label: "Security & CCTV" },
  { to: "/services/access-intercom/", label: "Access & intercom" },
  { to: "/services/networks-cabling/", label: "Networks & cabling" },
  { to: "/services/lighting-automation/", label: "Lighting & automation" },
];

export const AREA_PAGES = [
  {
    path: "/areas/toorak/",
    area: "toorak",
    nav: "Toorak",
    suburbs: ["Toorak"],
    kicker: "Toorak",
    title: "Security, networks and automation in Toorak.",
    metaTitle: "Home security, networks and automation Toorak",
    description:
      "Security, gate entry, Wi-Fi, lighting control and AV for Toorak homes, designed as one system and supported by one specialist. Discreet, by consultation.",
    lede: "Large homes, established gardens and existing systems need a considered plan. We design them as one system and look after them.",
    image: ROOM,
    sections: [
      {
        title: "Gate to front door",
        points: [
          "Pedestrian and vehicle gates, intercom and front door working together.",
          "Separate access for family, staff and trades, with schedules you can change.",
          "Cameras placed with care for the architecture, the garden and the neighbours.",
        ],
      },
      {
        title: "Wi-Fi through solid walls",
        points: [
          "Access points planned for masonry walls, several levels and outdoor areas.",
          "Cabling to the places wireless alone will not serve well.",
        ],
      },
      {
        title: "Renovating an established home",
        points: [
          "Existing cabling and equipment checked before anything is replaced.",
          "Cable routes planned to protect finished rooms and period detail.",
          "Coordination with your architect, builder and interior designer.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who will know how our security is set up?",
        a: "Only the people who need to. You deal directly with Jamie Anderson, and we do not publish client names or addresses.",
      },
    ],
    links: AREA_LINKS,
  },
  {
    path: "/areas/brighton/",
    area: "brighton",
    nav: "Brighton",
    suburbs: ["Brighton", "Sandringham", "Black Rock"],
    kicker: "Brighton and bayside",
    title: "Security, networks and automation in Brighton.",
    metaTitle: "Home security, networks and automation Brighton",
    description:
      "Security, Wi-Fi, lighting control and AV for homes in Brighton, Sandringham and Black Rock. Outdoor equipment chosen for bayside conditions.",
    lede: "For homes in Brighton, Sandringham and Black Rock, with outdoor equipment chosen for life near the bay.",
    image: LIVING,
    sections: [
      {
        title: "Made for bayside conditions",
        points: [
          "Outdoor cameras, intercoms and fittings chosen with salt air in mind.",
          "Exposed connections protected, and checked again at maintenance visits.",
        ],
      },
      {
        title: "Indoors and out",
        points: [
          "Wi-Fi, audio and lighting that carry through to the terrace and pool area.",
          "Lighting scenes for evenings at home, arrivals and nights away.",
        ],
      },
      {
        title: "New homes and major renovations",
        points: [
          "Rack space, cable routes and keypad positions resolved on the drawings.",
          "Security, network, lighting and AV under one scope for your builder.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you replace outdoor cameras that have corroded?",
        a: "Yes. We check the cabling and the mounting as well as the camera, so the new one is not fitted to the same problem.",
      },
    ],
    links: AREA_LINKS,
  },
  {
    path: "/areas/portsea-sorrento/",
    area: "portsea-sorrento",
    nav: "Portsea & Sorrento",
    suburbs: ["Portsea", "Sorrento", "Blairgowrie"],
    kicker: "Portsea and Sorrento",
    title: "Security and automation for Portsea and Sorrento homes.",
    metaTitle: "Holiday home security Portsea and Sorrento",
    description:
      "Security, remote access, Wi-Fi and automation for homes in Portsea, Sorrento and Blairgowrie. Check on the house, and let people in, from wherever you are.",
    lede: "For homes that stand empty between visits: see what is happening, let people in and have the house ready, from wherever you are.",
    image: ROOM,
    sections: [
      {
        title: "When you are away",
        points: [
          "Cameras, alarm and entry you can check from your phone.",
          "Temporary access for cleaners, gardeners and trades, without leaving a key.",
          "Alerts set up so the ones you receive matter.",
        ],
      },
      {
        title: "A connection you can rely on",
        points: [
          "Internet options assessed for the site, with a backup connection where it is worth having.",
          "Equipment set up so it can be checked and restarted remotely where possible.",
        ],
      },
      {
        title: "When you arrive",
        points: [
          "One action for lighting, security and entry on arrival, and one when you leave.",
          "Simple controls for guests.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can this work with the system in our Melbourne home?",
        a: "In many cases, yes. We look at both homes first, then recommend whether to match the systems or only how you use them.",
      },
    ],
    links: AREA_LINKS,
  },
];

export const LANDING_PAGES = [COMMERCIAL, TRADE, MAINTENANCE, ...AREA_PAGES];
