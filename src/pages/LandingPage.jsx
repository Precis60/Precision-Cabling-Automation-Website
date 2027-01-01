import { useMemo } from "react";
import { Link } from "react-router-dom";
import ConsultBand from "../components/ConsultBand";
import Credentials from "../components/Credentials";
import FaqList from "../components/FaqList";
import ProjectCards from "../components/ProjectCards";
import Seo from "../components/Seo";
import { imageSrc } from "../images";
import { businessRef, faqSchema } from "../lib/schema";
import { PROJECTS } from "../projects";
import { SITE } from "../site";

export default function LandingPage({ page }) {
  const projects = PROJECTS.filter((project) => (
    page.area ? project.areas?.includes(page.area) : project.type === page.projectType
  )).slice(0, 3);

  const jsonLd = useMemo(() => ({
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: page.title,
        description: page.description,
        provider: businessRef,
        areaServed: page.suburbs || ["Melbourne", "Mornington Peninsula", "Bellarine Peninsula"],
        url: `${SITE.url}${page.path.slice(1)}`,
      },
      faqSchema(page.faqs),
    ],
  }), [page]);

  return (
    <>
      <Seo
        title={`${page.metaTitle} | Precision Cabling & Automation`}
        description={page.description}
        path={page.path}
        image={page.image.file}
        jsonLd={jsonLd}
      />
      <section className="hero">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <span className="kicker">{page.kicker}</span>
            <h1>{page.title}</h1>
            <p className="lede">{page.lede}</p>
            <div className="hero-actions">
              <Link className="button" to={page.intent ? `/contact/?intent=${page.intent}` : "/consultation/"}>
                {page.cta?.button || "Book a consultation"}
              </Link>
              <a className="button secondary" href={`tel:${SITE.phoneTel}`}>Call {SITE.phoneDisplay}</a>
            </div>
          </div>
          <figure className="service-media">
            <img
              src={imageSrc(page.image.file)}
              alt={page.image.alt}
              width={page.image.width}
              height={page.image.height}
            />
          </figure>
        </div>
      </section>

      <section className="section light">
        <div className={page.sections.length === 4 ? "wrap grid-2" : "wrap grid-3"}>
          {page.sections.map((section) => (
            <article className="panel" key={section.title}>
              <h2 className="panel-title">{section.title}</h2>
              <ul className="points">
                {section.points.map((point) => <li key={point}>{point}</li>)}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {projects.length > 0 && (
        <section className="section light" aria-labelledby="projects-title">
          <div className="wrap">
            <h2 id="projects-title">Recent work</h2>
            <ProjectCards projects={projects} />
          </div>
        </section>
      )}

      {page.credentials && <Credentials />}

      <section className="section" aria-labelledby="questions-title">
        <div className="wrap service-sections">
          <h2 id="questions-title">Questions</h2>
          <FaqList items={page.faqs} />
          {page.links && (
            <div>
              <h2 className="panel-title">Related</h2>
              <ul className="jump">
                {page.links.map((link) => (
                  <li key={link.to}><Link to={link.to}>{link.label}</Link></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      <ConsultBand
        title={page.cta?.title}
        text={page.cta?.text}
        button={page.cta?.button}
        intent={page.intent}
      />
    </>
  );
}
