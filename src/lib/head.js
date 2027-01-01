import { SITE } from "../site";

/** Filled by <Seo> while a page is rendered to HTML at build time. */
export const headSink = { current: null };

export function headTags({ title, description, path, image, noindex }) {
  const url = `${SITE.url}${path.slice(1)}`;
  const shareImage = `${SITE.url}images/${image || "band-commercial.jpg"}`;
  return {
    canonical: noindex ? null : url,
    metas: [
      ["name", "description", description],
      ["name", "robots", noindex ? "noindex" : "index, follow"],
      ["property", "og:title", title],
      ["property", "og:description", description],
      ["property", "og:type", "website"],
      ["property", "og:locale", "en_AU"],
      ["property", "og:url", url],
      ["property", "og:image", shareImage],
      ["name", "twitter:card", "summary_large_image"],
    ],
  };
}

function escape(value) {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
}

export function headHtml(props) {
  const { canonical, metas } = headTags(props);
  return [
    `<title>${escape(props.title)}</title>`,
    ...metas.map(([attr, key, content]) => `<meta ${attr}="${key}" content="${escape(content)}" />`),
    canonical ? `<link rel="canonical" href="${canonical}" />` : "",
    props.jsonLd
      ? `<script id="site-jsonld" type="application/ld+json">${JSON.stringify(props.jsonLd).replace(/</g, "\\u003c")}</script>`
      : "",
  ].filter(Boolean).join("\n    ");
}
