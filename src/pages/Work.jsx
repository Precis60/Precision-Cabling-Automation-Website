import Seo from "../components/Seo";
import ConsultBand from "../components/ConsultBand";
import ProjectCards from "../components/ProjectCards";
import { PROJECTS } from "../projects";

export default function Work() {
  return (
    <>
      <Seo
        title="Work | Precision Cabling & Automation"
        description="Selected residential and commercial security, network, lighting and AV projects in Melbourne, published with permission and without identifying the client."
        path="/work/"
      />
      <section className="narrow-hero">
        <div className="wrap">
          <span className="kicker">Work</span>
          <h1>Selected projects</h1>
          <p className="lede">
            Published with permission. We leave out names, addresses and security details, as we would for you.
          </p>
        </div>
      </section>
      <section className="section light">
        <div className="wrap">
          <ProjectCards projects={PROJECTS} as="h2" />
        </div>
      </section>
      <ConsultBand />
    </>
  );
}
