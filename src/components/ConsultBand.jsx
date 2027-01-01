import { Link } from "react-router-dom";
import { SITE } from "../site";

export default function ConsultBand({
  title = "Book a consultation",
  text = "Tell us about your site and we'll recommend the right next step.",
  button = "Book a consultation",
  intent,
}) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <div className="inner">
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
          <div className="hero-actions">
            <Link className="button" to={intent ? `/contact/?intent=${intent}` : "/consultation/"}>{button}</Link>
            <a className="button secondary" href={`tel:${SITE.phoneTel}`}>Call {SITE.phoneDisplay}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
