import { Link } from "react-router-dom";
import { IconAccess, IconAv, IconLighting, IconNetwork, IconSecurity, IconSupport } from "./Icons";
import { imageSrc } from "../images";
import { MAINTENANCE } from "../landingContent";
import { LISTED_SERVICES } from "../serviceContent";

const ICONS = {
  security: IconSecurity,
  access: IconAccess,
  networks: IconNetwork,
  lighting: IconLighting,
  av: IconAv,
  support: IconSupport,
};

const CARDS = [
  ...LISTED_SERVICES.map((service) => ({ ...service, to: `/services/${service.slug}/` })),
  {
    to: MAINTENANCE.path,
    title: MAINTENANCE.title,
    icon: "support",
    blurb: "Scheduled checks, remote support and an agreed response time.",
    image: {
      file: "band-commercial.jpg",
      width: 2000,
      height: 857,
      alt: "Modern office with a long glazed corridor",
    },
  },
];

export default function ServiceCards({ as = "h3" }) {
  const Heading = as;

  return (
    <div className="service-grid">
      {CARDS.map((service) => {
        const Icon = ICONS[service.icon];
        return (
          <Link className="service-card" key={service.to} to={service.to}>
            <img
              src={imageSrc(service.image.file)}
              alt={service.image.alt}
              width={service.image.width}
              height={service.image.height}
              loading="eager"
              decoding="async"
            />
            <span className="service-card-body">
              <Heading>
                {Icon ? <Icon /> : null}
                {service.title}
              </Heading>
              <p>{service.blurb}</p>
              <span className="more">Learn more →</span>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
