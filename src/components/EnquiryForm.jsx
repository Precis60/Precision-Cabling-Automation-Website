import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import {
  ENQUIRY_TYPES,
  SITE,
  SITE_TYPES,
  SYSTEM_OPTIONS,
  TIMELINES,
} from "../site";
import { track } from "../lib/analytics";
import { mailtoHref, postEnquiry } from "../lib/enquiry";

const EMPTY = {
  name: "",
  email: "",
  phone: "",
  siteType: "",
  systems: [],
  timeline: "",
  message: "",
  company: "",
};

function validEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export default function EnquiryForm({ defaultIntent }) {
  const [params] = useSearchParams();
  const requestedIntent = params.get("intent");
  const [intent, setIntent] = useState(defaultIntent || "consultation");

  // Applied after load, because the page is built without the address query.
  useEffect(() => {
    if (ENQUIRY_TYPES.some((item) => item.value === requestedIntent)) setIntent(requestedIntent);
  }, [requestedIntent]);

  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [sent, setSent] = useState(null);

  const enquiryLabel = useMemo(
    () => ENQUIRY_TYPES.find((item) => item.value === intent)?.label || "Enquiry",
    [intent],
  );

  function update(name, value) {
    setFields((current) => ({ ...current, [name]: value }));
  }

  function toggleSystem(system) {
    setFields((current) => {
      const has = current.systems.includes(system);
      return {
        ...current,
        systems: has
          ? current.systems.filter((item) => item !== system)
          : [...current.systems, system],
      };
    });
  }

  function validate() {
    const next = {};
    if (!fields.name.trim()) next.name = "Enter your name.";
    if (fields.phone.replace(/\D/g, "").length < 8) next.phone = "Enter a phone number we can call.";
    if (!validEmail(fields.email.trim())) next.email = "Enter a valid email address.";
    if (fields.message.trim().length < 10) next.message = "Add a sentence or two about the site or the fault.";
    return next;
  }

  async function onSubmit(event) {
    event.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setStatus("idle");
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    const data = {
      ...fields,
      name: fields.name.trim(),
      email: fields.email.trim(),
      phone: fields.phone.trim(),
      message: fields.message.trim(),
      enquiryLabel,
    };

    if (fields.company) {
      setSent({ mode: "endpoint" });
      setStatus("sent");
      return;
    }

    setStatus("sending");
    try {
      const posted = await postEnquiry(data);
      if (posted) {
        setSent({ mode: "endpoint" });
        setStatus("sent");
        track("Enquiry sent");
        return;
      }
      const mail = mailtoHref(data);
      setSent({ mode: "mailto", ...mail });
      setStatus("sent");
      track("Enquiry email opened");
      window.location.href = mail.href;
    } catch {
      const mail = mailtoHref(data);
      setSent({ mode: "mailto", ...mail });
      setStatus("fallback");
    }
  }

  if (status === "sent" && sent?.mode === "endpoint") {
    return (
      <div className="form-success" role="status">
        <p>
          Thank you. Your enquiry has been sent, and we will reply to {fields.email}.
        </p>
        <p>
          If the matter is urgent, call <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>.
        </p>
      </div>
    );
  }

  return (
    <form className="enquiry" onSubmit={onSubmit} noValidate>
      {status === "fallback" && (
        <div className="form-error" role="alert">
          <p>The form could not be sent just now. Please email it to us instead, or call{" "}
            <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>.</p>
        </div>
      )}
      {sent?.mode === "mailto" && (
        <div className="form-success" role="status">
          <p>
            One more step: your enquiry is ready as an email to {SITE.email}. Press send in your email app.
            If it did not open, use the button, or copy the text below.
          </p>
          <p>
            <a className="button" href={sent.href}>Open email</a>
          </p>
          <pre className="copy-block">{sent.text}</pre>
        </div>
      )}

      <fieldset className="radios">
        <legend className="legend">What do you need?</legend>
        {ENQUIRY_TYPES.map((item) => (
          <label key={item.value}>
            <input
              type="radio"
              name="intent"
              value={item.value}
              checked={intent === item.value}
              onChange={() => setIntent(item.value)}
            />
            {item.label}
          </label>
        ))}
      </fieldset>

      <div>
        <label htmlFor="name">Name</label>
        <input
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          required
          value={fields.name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? "name-error" : undefined}
          onChange={(event) => update("name", event.target.value)}
        />
        {errors.name && <p id="name-error" className="form-error">{errors.name}</p>}
      </div>

      <div className="field-row">
        <div>
          <label htmlFor="phone">Phone</label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={fields.phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "phone-error" : undefined}
            onChange={(event) => update("phone", event.target.value)}
          />
          {errors.phone && <p id="phone-error" className="form-error">{errors.phone}</p>}
        </div>
        <div>
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={fields.email}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            onChange={(event) => update("email", event.target.value)}
          />
          {errors.email && <p id="email-error" className="form-error">{errors.email}</p>}
        </div>
      </div>

      <div>
        <label htmlFor="message">Tell us about the site</label>
        <textarea
          id="message"
          name="message"
          required
          value={fields.message}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          onChange={(event) => update("message", event.target.value)}
        />
        {errors.message && <p id="message-error" className="form-error">{errors.message}</p>}
      </div>

      <details className="form-more">
        <summary>Add project details (optional)</summary>
        <div className="form-more-body">
          <div className="field-row">
            <div>
              <label htmlFor="siteType">Site type</label>
              <select
                id="siteType"
                name="siteType"
                value={fields.siteType}
                onChange={(event) => update("siteType", event.target.value)}
              >
                <option value="">Select</option>
                {SITE_TYPES.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="timeline">Timeline</label>
              <select
                id="timeline"
                name="timeline"
                value={fields.timeline}
                onChange={(event) => update("timeline", event.target.value)}
              >
                <option value="">Select</option>
                {TIMELINES.map((item) => <option key={item} value={item}>{item}</option>)}
              </select>
            </div>
          </div>
          <fieldset>
            <legend className="legend">Systems of interest</legend>
            <div className="checks">
              {SYSTEM_OPTIONS.map((system) => (
                <label key={system}>
                  <input
                    type="checkbox"
                    name="systems"
                    value={system}
                    checked={fields.systems.includes(system)}
                    onChange={() => toggleSystem(system)}
                  />
                  {system}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      </details>

      <div className="visually-hidden" aria-hidden="true">
        <label htmlFor="company">Company website</label>
        <input
          id="company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
          value={fields.company}
          onChange={(event) => update("company", event.target.value)}
        />
      </div>

      <div>
        <button className="button" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send enquiry"}
        </button>
      </div>
      <p className="placeholder-note">
        For an urgent fault, call{" "}
        <a href={`tel:${SITE.phoneTel}`}>{SITE.phoneDisplay}</a>.
      </p>
    </form>
  );
}
