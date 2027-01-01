import { Link } from "react-router-dom";
import Credentials from "../components/Credentials";
import Seo from "../components/Seo";
import { imageSrc } from "../images";
import { EXPERIENCE } from "../site";

export default function About() {
  return (
    <>
      <Seo
        title="About Jamie Anderson | Precision Cabling & Automation"
        description="Precision Cabling & Automation is led by Jamie Anderson, with 15 years in high-end residential work. Deal with one person from first meeting to support."
        path="/about-us/"
      />
      <section className="narrow-hero">
        <div className="wrap">
          <span className="kicker">About</span>
          <h1>The person you meet is the person responsible.</h1>
        </div>
      </section>

      <section className="section light">
        <div className="wrap about-grid">
          <div className="prose">
            <h2>Jamie Anderson</h2>
            <p>
              Jamie leads Precision Cabling &amp; Automation, with {EXPERIENCE}. He walks the site, specifies the systems, and stays through installation and programming. You deal with him from the first meeting to handover, and afterwards when you need support.
            </p>
            <h2>One system, one contact</h2>
            <p>
              Security, networks, lighting and AV depend on each other, so we design them together. Where a project needs other trades, they work to a scope Jamie remains accountable for.
            </p>
            <h2>Discretion</h2>
            <p>
              We work in private homes and on sensitive sites. We do not publish client names, addresses or the details of a security system.
            </p>
            <p>
              <Link className="button" to="/consultation/">Book a consultation</Link>
            </p>
          </div>
          <figure className="about-figure">
            <img
              src={imageSrc("detail-interior.jpg")}
              alt="Open-plan living room with a timber feature wall"
              width="1500"
              height="1125"
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>
      <Credentials />
    </>
  );
}
