import { useEffect } from "react";
import { headSink, headTags } from "../lib/head";

export default function Seo({ title, description, path, jsonLd, image, noindex = false }) {
  if (typeof window === "undefined") {
    headSink.current = { title, description, path, jsonLd, image, noindex };
  }

  useEffect(() => {
    const { canonical, metas } = headTags({ title, description, path, image, noindex });
    document.title = title;
    metas.forEach(([attr, key, content]) => {
      let el = document.head.querySelector(`meta[${attr}="${key}"]`);
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, key);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    });

    document.head.querySelector('link[rel="canonical"]')?.remove();
    if (canonical) {
      const link = document.createElement("link");
      link.rel = "canonical";
      link.href = canonical;
      document.head.appendChild(link);
    }

    document.getElementById("site-jsonld")?.remove();
    if (jsonLd) {
      const script = document.createElement("script");
      script.id = "site-jsonld";
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(jsonLd);
      document.head.appendChild(script);
    }
  }, [title, description, path, jsonLd, image, noindex]);

  return null;
}
