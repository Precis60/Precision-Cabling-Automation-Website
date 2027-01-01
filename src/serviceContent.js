/** Service catalogue. */

export const PILLAR_REDIRECTS = {
  security: "security-cctv",
  networks: "networks-cabling",
  lighting: "lighting-automation",
  av: "av-meeting-rooms",
  garden: "home-garden",
};

export const SERVICES = [
  {
    slug: "security-cctv",
    title: "Security & CCTV",
    icon: "security",
    blurb: "Cameras, alarms and monitoring, designed to protect without intruding.",
    hero: "Cameras, alarms and monitoring designed around your property and the people who use it.",
    image: {
      file: "detail-interior.jpg",
      width: 1500,
      height: 1125,
      alt: "Open-plan living room with glass doors to the garden",
    },
    sections: [
      {
        title: "Designed around the property",
        points: [
          "We walk the site, then plan cameras and alarms around how you use it.",
          "Equipment is placed to suit the architecture, and is discreet in a home.",
          "You decide what is recorded, who can see it and who is alerted.",
        ],
      },
      {
        title: "One system, not several apps",
        points: [
          "Cameras and alarms designed together with access and intercom.",
          "For commercial sites, door events and footage that can be matched.",
        ],
      },
      {
        title: "Supported after handover",
        points: [
          "We survey, specify, install and program the system ourselves.",
          "You get a clear handover, and the same contact if something needs attention.",
        ],
      },
    ],
    systems: "We work with systems including Mobotix.",
    faqs: [
      {
        q: "Can you work with the cameras or alarm we already have?",
        a: "Often. We check their condition first, then recommend what to keep and what to replace.",
      },
      {
        q: "Can I check the cameras when I am away?",
        a: "Yes. Remote viewing is set up for the people you choose, and tested with you at handover.",
      },
      {
        q: "What if something fails after handover?",
        a: "Call us. Urgent support is available 24 hours, without booking a consultation.",
      },
    ],
    related: { slug: "access-intercom", text: "Access & intercom" },
  },
  {
    slug: "access-intercom",
    title: "Access & intercom",
    icon: "access",
    blurb: "Gates, doors and intercoms that know who to let in, and when.",
    hero: "Gates, doors and intercoms that work as one, so the right people come and go easily.",
    image: {
      file: "service-access.jpg",
      width: 1400,
      height: 933,
      alt: "Smart lock on a door, controlled from a phone",
    },
    sections: [
      {
        title: "For homes",
        points: [
          "Gate, intercom and front door designed as one entry.",
          "Keyless entry for family, with separate access for staff and trades.",
          "Answer the door and open the gate from inside or from your phone.",
        ],
      },
      {
        title: "For commercial sites",
        points: [
          "User groups and schedules that match how the building runs.",
          "An audit trail of who used which door, and when.",
          "Door hardware and software specified together.",
        ],
      },
      {
        title: "Easy to change",
        points: [
          "Users and schedules programmed on site, then shown to the person who will manage them.",
          "People added or removed after handover, by you or by us.",
        ],
      },
    ],
    systems: "We work with systems including Mobotix door stations.",
    faqs: [
      {
        q: "Does entry work with CCTV and alarms?",
        a: "Yes. Access, intercom, CCTV and alarm are designed as one system.",
      },
      {
        q: "Can one intercom open more than one gate?",
        a: "In many cases, yes. We check the gate motors, locks and cabling, then confirm what can be controlled.",
      },
    ],
    related: { slug: "security-cctv", text: "Security & CCTV" },
  },
  {
    slug: "networks-cabling",
    title: "Networks & cabling",
    icon: "networks",
    blurb: "Cabling, switching and Wi-Fi that reach every part of the site.",
    hero: "Structured cabling, switching and whole-of-site Wi-Fi: the foundation every other system relies on.",
    image: {
      file: "service-networks.jpg",
      width: 1400,
      height: 934,
      alt: "Network racks with patched cabling",
    },
    sections: [
      {
        title: "Wi-Fi where you need it",
        points: [
          "Coverage planned for the building, its materials and its outdoor areas.",
          "Family or staff, guests and building systems kept on separate networks where needed.",
        ],
      },
      {
        title: "Cabling done once",
        points: [
          "Routes designed before the cable is pulled, with room for what comes next.",
          "Security, lighting and AV planned on the same network from the start.",
        ],
      },
      {
        title: "Clear records",
        points: [
          "A record of what was installed and where it terminates.",
          "Switching and wireless set up and tested with the cabling.",
        ],
      },
    ],
    systems: "We work with systems including Ubiquiti UniFi.",
    faqs: [
      {
        q: "Can you fix poor Wi-Fi without rewiring the house?",
        a: "Sometimes. We test the existing network first, then tell you whether better equipment, better placement or new cabling is the answer.",
      },
      {
        q: "Do you only pull the cable?",
        a: "No. We design the routes, install the cable, then set up and test the switching and Wi-Fi.",
      },
    ],
  },
  {
    slug: "lighting-automation",
    title: "Lighting & automation",
    icon: "lighting",
    blurb: "Lighting scenes and simple control, matched to how you live or work.",
    hero: "Lighting scenes and control designed around how you use the space, and simple enough for everyone in it.",
    image: {
      file: "service-lighting.jpg",
      width: 1400,
      height: 934,
      alt: "Grey metal pendant light",
    },
    sections: [
      {
        title: "Simple to use",
        points: [
          "Scenes for the moments you repeat: arriving, entertaining, going to bed, leaving.",
          "Fewer switches on the wall, in positions that suit the room.",
          "Controls that guests and family can use without instructions.",
        ],
      },
      {
        title: "Designed early",
        points: [
          "Keypads, lighting loads and scenes specified before anything is ordered.",
          "Coordinated with your architect, lighting designer and electrician.",
          "Planned with security and AV, so one control does not fight another.",
        ],
      },
      {
        title: "Adjusted once you live with it",
        points: [
          "Programmed on site, in the real rooms.",
          "Scenes can be changed later as your routine changes.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who programs the scenes?",
        a: "We do. The person who specifies the system also programs it and hands it over.",
      },
      {
        q: "Can automation be added to an existing home?",
        a: "Often. It depends on the wiring, so we inspect it first and explain the options.",
      },
    ],
  },
  {
    slug: "av-meeting-rooms",
    title: "AV & meeting rooms",
    icon: "av",
    blurb: "Living rooms, home cinemas and meeting rooms that just start.",
    hero: "Displays, audio and control for living rooms, home cinemas and meeting rooms, ready when you walk in.",
    image: {
      file: "service-av.jpg",
      width: 1400,
      height: 934,
      alt: "Wall-mounted television above timber shelving",
    },
    sections: [
      {
        title: "For homes",
        points: [
          "Living rooms and home cinemas designed around the room, not the equipment.",
          "Screens and speakers that suit the interior, with cabling out of sight.",
          "One control for the room.",
        ],
      },
      {
        title: "For workplaces",
        points: [
          "Meeting rooms with display, audio and control that people can start themselves.",
          "Planned with the network, the lighting and the furniture.",
        ],
      },
      {
        title: "Delivered and supported",
        points: [
          "We design the signal paths, install the equipment and program the control.",
          "Support continues once the room is in use, including urgent call-out.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do you only advise on the room?",
        a: "No. We design it, then install the equipment and program the control on site.",
      },
    ],
  },
  {
    slug: "home-garden",
    /** Offered to existing clients: reachable by link, left out of menus and search. */
    unlisted: true,
    title: "Home & garden",
    icon: "garden",
    blurb: "Scheduled care of the house, garden and grounds.",
    hero: "Scheduled care of the house, garden and grounds, on a visit interval agreed for your site.",
    image: {
      file: "service-garden.jpg",
      width: 1400,
      height: 933,
      alt: "Freshly cut lawn beside a garden bed",
    },
    sections: [
      {
        id: "home",
        title: "Home upkeep",
        points: [
          "Minor repairs: doors, fixtures, fittings, and small faults.",
          "Gutters, downpipes, and external checks.",
          "Decks, paths, and paved areas kept clean and safe to use.",
          "One-off tidy-ups, including pre-sale and end-of-lease preparation.",
        ],
      },
      {
        id: "grounds",
        title: "Garden and grounds",
        points: [
          "Lawns, beds, hedges, and edges, on the interval the site needs.",
          "Pruning, mulching, planting, and seasonal clean-ups.",
          "Paths, fences, and outdoor areas checked on the same visit.",
          "Homes, holiday properties, commercial grounds, and shared multi-residence areas across Melbourne, the Mornington Peninsula and the Bellarine.",
        ],
      },
      {
        id: "visits",
        title: "How visits run",
        points: [
          "A walk, a written scope, and an interval agreed for the site.",
          "The same contact each visit, arranged around irrigation, outdoor lighting, or access already fitted.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to be home for a visit?",
        a: "No. Access is a key, a code, or a concierge, arranged at the walk. Fitted access or intercom avoids a key handover.",
      },
      {
        q: "Do you bring tools and equipment?",
        a: "Yes. We bring what the scope needs, and ask for access, water, and power where required.",
      },
      {
        q: "What happens if it rains?",
        a: "Outdoor work is rescheduled, or swapped for indoor or undercover jobs already on the scope.",
      },
      {
        q: "Will I see your insurance certificate?",
        a: "Yes. The current certificate is sent with the written scope, with any licences that apply.",
      },
      {
        q: "One-off visit, or a regular schedule?",
        a: "Both. A tidy-up or repairs, or weekly, fortnightly, monthly, or seasonal.",
      },
      {
        q: "How is a visit priced?",
        a: "Per visit, on the written scope. Confirmed before the first visit. The walk is not an obligation.",
      },
    ],
    cta: {
      title: "Arrange a maintenance visit",
      text: "Tell us the property and what needs attention.",
    },
  },
];

export const LISTED_SERVICES = SERVICES.filter((service) => !service.unlisted);

export function getService(slug) {
  return SERVICES.find((service) => service.slug === slug);
}
