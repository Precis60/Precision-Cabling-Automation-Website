import { Link } from "react-router-dom";
import Credentials from "../components/Credentials";
import ProjectCards from "../components/ProjectCards";
import Seo from "../components/Seo";
import ServiceAreas from "../components/ServiceAreas";
import ServiceCards from "../components/ServiceCards";
import { imageSrc } from "../images";
import { businessSchema } from "../lib/schema";
import { PROJECTS } from "../projects";
import { PROCESS, SITE } from "../site";

const CLIENTS = [
  {
    title: "Private homes",
    text: "New builds, major renovations and established homes. Discreet work, simple controls and one person who knows the whole system.",
    to: "/consultation/",
    link: "Plan your home",
  },
  {
    title: "Commercial sites",
    text: "Offices, multi-residential buildings and institutions. Clear scope, coordinated delivery, proper records and ongoing maintenance.",
    to: "/commercial/",
    link: "Commercial work",
  },
  {
    title: "Architects & builders",
    text: "Security, network, lighting and AV resolved on the drawings, then delivered around your program.",
    to: "/architects-builders/",
    link: "Working with us",
  },
];

const FACTS = [
  "Deal directly with Jamie Anderson",
  "15 years in high-end residential",
  "Discreet, by consultation",
  "We design, install and program",
  "24/7 urgent support",
];

export default function Home() {
  return (
    <>
      <Seo
        title="Home security, networks, lighting and AV Melbourne | Precision Cabling & Automation"
        description="One accountable specialist for security, networks, lighting control and AV in premium homes and commercial sites across Melbourne and the peninsulas."
        path="/"
        jsonLd={businessSchema}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1>One accountable specialist for your security, network, lighting and AV.</h1>
            <p className="lede">
              Designed as one system, then installed, programmed and supported by us. For premium homes and commercial sites across Melbourne, the Mornington Peninsula and the Bellarine.
            </p>
            <div className="hero-actions">
              <Link className="button" to="/consultation/">Book a consultation</Link>
              <Link className="button secondary" to="/services/">Explore services</Link>
            </div>
            <p className="hero-urgent">
              Urgent fault? Call <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>, 24/7.
            </p>
          </div>
          <figure className="hero-figure">
            <img
              src={imageSrc("hero-interior.jpg")}
              alt="Sunlit living room with a leather sofa and framed prints"
              width="1320"
              height="1650"
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>

      <section className="fact-strip" aria-label="Why clients choose us">
        <ul className="wrap">
          {FACTS.map((label) => <li key={label}>{label}</li>)}
        </ul>
      </section>

      <section className="section light" aria-labelledby="clients-title">
        <div className="wrap">
          <h2 id="clients-title">Who we work with</h2>
          <div className="audience">
            {CLIENTS.map((client) => (
              <article key={client.title}>
                <h3>{client.title}</h3>
                <p>{client.text}</p>
                <Link to={client.to}>{client.link}</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <h2 className="centred-title" id="services-title">Services</h2>
          <ServiceCards />
        </div>
      </section>

      {PROJECTS.length > 0 && (
        <section className="section light" aria-labelledby="projects-title">
          <div className="wrap">
            <h2 id="projects-title">Recent work</h2>
            <ProjectCards projects={PROJECTS.slice(0, 3)} />
            <p className="after-block"><Link to="/work/">See all projects</Link></p>
          </div>
        </section>
      )}

      <section className="section light" id="how-we-work" aria-labelledby="process-title">
        <div className="wrap">
          <h2 id="process-title">How we work</h2>
          <div className="process">
            {PROCESS.map((item) => (
              <article className="step" key={item.step}>
                <span className="num">{item.step}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <Credentials />

      <section className="cta-band">
        <div className="wrap">
          <div className="inner">
            <div>
              <h2>Tell us about your site and we'll recommend the right next step.</h2>
              <div className="hero-actions">
                <Link className="button" to="/consultation/">Book a consultation</Link>
              </div>
            </div>
          </div>
          <ServiceAreas />
        </div>
      </section>
    </>
  );
}
