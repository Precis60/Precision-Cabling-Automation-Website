import Seo from "../components/Seo";
import EnquiryForm from "../components/EnquiryForm";
import SocialLinks from "../components/SocialLinks";
import { imageSrc } from "../images";
import { SITE } from "../site";

export default function Contact() {
  return (
    <>
      <Seo
        title="Contact | Precision Cabling & Automation"
        description="Contact Precision Cabling & Automation in Yarraville. Book a consultation, send plans, ask about maintenance, or call 0413 729 663 for urgent 24-hour support."
        path="/contact/"
      />
      <section className="narrow-hero">
        <div className="wrap">
          <span className="kicker">Contact</span>
          <h1>Talk to us about your site.</h1>
          <p className="lede">
            Send a short note and we will come back to you with the next step.
            For an urgent fault, call at any hour.
          </p>
        </div>
      </section>
      <section className="section light contact-section">
        <div className="wrap contact-layout">
          <div className="contact-aside">
            <figure className="contact-figure">
              <img
                src={imageSrc("detail-interior.jpg")}
                alt="Open-plan living room with a timber feature wall"
                width="1500"
                height="1125"
                loading="lazy"
                decoding="async"
              />
            </figure>
            <address className="contact-block">
              <strong>{SITE.name}</strong>
              <p>{SITE.locality}</p>
              <p>
                Mobile: <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a><br />
                Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </p>
              <p>{SITE.abn}</p>
              <SocialLinks />
              <p className="callout">
                Urgent fault? Call {SITE.phoneDisplay}, any hour.
              </p>
            </address>
          </div>
          <div className="form-panel">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </>
  );
}
