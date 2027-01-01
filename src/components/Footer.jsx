import { Link } from "react-router-dom";
import SocialLinks from "./SocialLinks";
import { AREA_PAGES } from "../landingContent";
import { PROJECTS } from "../projects";
import { LISTED_SERVICES } from "../serviceContent";
import { SHOP_NAV, SITE } from "../site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <span className="mark" aria-hidden="true">PCA</span>
          <strong>{SITE.name}</strong>
          <address className="contact-block">
            {SITE.locality}
            <br />
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>
          </address>
          <p>
            <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
          </p>
          {SITE.legalName && <p>{SITE.legalName}</p>}
          <p>{SITE.abn}</p>
          <SocialLinks />
        </div>
        <div>
          <strong>Services</strong>
          <ul>
            {LISTED_SERVICES.map((service) => (
              <li key={service.slug}>
                <Link to={`/services/${service.slug}/`}>{service.title}</Link>
              </li>
            ))}
            <li><Link to="/maintenance-agreements/">Maintenance agreements</Link></li>
            <li><Link to="/commercial/">Commercial</Link></li>
            <li><Link to="/architects-builders/">Architects &amp; builders</Link></li>
          </ul>
        </div>
        <div>
          <strong>Areas</strong>
          <ul>
            {AREA_PAGES.map((page) => (
              <li key={page.path}><Link to={page.path}>{page.nav}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <strong>About</strong>
          <ul>
            {PROJECTS.length > 0 && <li><Link to="/work/">Work</Link></li>}
            <li><Link to="/about-us/">About</Link></li>
            <li><Link to="/consultation/">Consultation</Link></li>
            <li><Link to="/contact/">Contact</Link></li>
            {SHOP_NAV.enabled && SHOP_NAV.href ? (
              <li><a href={SHOP_NAV.href}>{SHOP_NAV.label}</a></li>
            ) : null}
            <li><Link to="/support-warranty/">Support &amp; Warranty</Link></li>
            <li><Link to="/terms/">Terms of Service</Link></li>
            <li><Link to="/privacy/">Privacy Policy</Link></li>
          </ul>
        </div>
      </div>
      <div className="wrap fine">
        Urgent support and call-out: <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>, 24 hours. Some photographs are illustrative.
      </div>
    </footer>
  );
}
