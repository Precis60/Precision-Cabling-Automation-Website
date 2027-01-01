import { StrictMode } from "react";
import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom";
import App from "./App.jsx";
import { headHtml, headSink } from "./lib/head";
import { LANDING_PAGES } from "./landingContent";
import { PROJECTS } from "./projects";
import { SERVICES } from "./serviceContent";
import { BASENAME, SITE } from "./site";

export const SITE_URL = SITE.url;

/** Every page that gets its own HTML file and, unless noindex, a sitemap entry. */
export const PAGES = [
  { path: "/" },
  { path: "/services/" },
  ...SERVICES.map((service) => ({ path: `/services/${service.slug}/`, noindex: service.unlisted })),
  ...LANDING_PAGES.map((page) => ({ path: page.path })),
  ...(PROJECTS.length ? [{ path: "/work/" }] : []),
  { path: "/consultation/" },
  { path: "/about-us/" },
  { path: "/contact/" },
  { path: "/company-policies/" },
  { path: "/terms/" },
  { path: "/privacy/" },
  { path: "/support-warranty/" },
];

export function render(path) {
  headSink.current = null;
  const html = renderToString(
    <StrictMode>
      <StaticRouter basename={BASENAME} location={`${BASENAME}${path}`}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
  if (!headSink.current) throw new Error(`No page details set for ${path}`);
  return { html, head: headHtml(headSink.current) };
}
