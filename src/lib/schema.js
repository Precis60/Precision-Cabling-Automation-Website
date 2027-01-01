import { SERVICE_AREAS, SITE, SOCIAL } from "../site";

export const businessRef = { "@type": "LocalBusiness", "@id": `${SITE.url}#business`, name: SITE.name };

export const businessSchema = {
  ...businessRef,
  "@context": "https://schema.org",
  url: SITE.url,
  telephone: SITE.phoneTel,
  email: SITE.email,
  image: `${SITE.url}images/band-commercial.jpg`,
  ...(SOCIAL.length ? { sameAs: SOCIAL.map((item) => item.href) } : {}),
  founder: { "@type": "Person", name: "Jamie Anderson" },
  address: {
    "@type": "PostalAddress",
    addressLocality: "Yarraville",
    addressRegion: "VIC",
    postalCode: "3013",
    addressCountry: "AU",
  },
  areaServed: SERVICE_AREAS.flatMap((area) => [area.region, ...area.suburbs]),
  description:
    "Design, installation and programming of security, networks, lighting control and AV for premium homes and commercial sites.",
};

export function faqSchema(faqs) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };
}
