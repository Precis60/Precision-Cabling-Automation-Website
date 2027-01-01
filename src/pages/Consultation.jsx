import Seo from "../components/Seo";
import EnquiryForm from "../components/EnquiryForm";
import FaqList from "../components/FaqList";
import { SITE } from "../site";

const QUESTIONS = [
  {
    q: "What do we talk about?",
    a: "How the place is used and by whom, what is there now, what the architecture and the builder allow, your timing, and who will run the system day to day.",
  },
  {
    q: "Who should be there?",
    a: "The person who will make the decision, plus your architect, builder or facilities manager if you have one.",
  },
  {
    q: "What happens afterwards?",
    a: "If you go ahead, the options memo becomes the specification, and we install and program the system. You can also have the design documents only, and arrange delivery yourself.",
  },
  {
    q: "Is there a minimum project size?",
    a: "No. We confirm the fit before you book, and we will say so if someone else would suit the job better.",
  },
];

export default function Consultation() {
  return (
    <>
      <Seo
        title="Book a consultation | Precision Cabling & Automation"
        description="A 60–90 minute consultation on your security, network, lighting and AV. You receive a written options memo with budget ranges. Fee confirmed before you book."
        path="/consultation/"
      />
      <section className="narrow-hero">
        <div className="wrap">
          <span className="kicker">Consultation</span>
          <h1>Book a consultation</h1>
          <p className="lede">
            Walk the site with Jamie and leave with a clear direction: your options, what they involve and what to budget.
          </p>
        </div>
      </section>

      <section className="section" style={{ paddingTop: "1rem" }}>
        <div className="wrap">
          <ul className="fact-list">
            <li>
              <span className="label">Duration</span>
              <strong>60–90 minutes</strong>
              <span>Usually on site. A large site may need a second visit.</span>
            </li>
            <li>
              <span className="label">You receive</span>
              <strong>A written options memo</strong>
              <span>With budget ranges, and a schematic where it helps.</span>
            </li>
            <li>
              <span className="label">Fee</span>
              <strong>Confirmed before you book</strong>
              <span>Tell us about the site and we will reply with the fee and available times.</span>
            </li>
            <li>
              <span className="label">Urgent fault</span>
              <strong>No consultation needed</strong>
              <span>
                Call <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>, 24 hours.
              </span>
            </li>
          </ul>
        </div>
      </section>

      <section className="section light" aria-labelledby="book-title">
        <div className="wrap contact-layout">
          <div>
            <h2 id="book-title">Tell us about your site</h2>
            <p>A few lines is enough. We will reply with the fee and the next available times.</p>
            <FaqList items={QUESTIONS} />
          </div>
          <div className="form-panel">
            <EnquiryForm defaultIntent="consultation" />
          </div>
        </div>
      </section>
    </>
  );
}
