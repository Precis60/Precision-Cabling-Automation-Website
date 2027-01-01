const domain = import.meta.env.VITE_PLAUSIBLE_DOMAIN?.trim();

export const ANALYTICS_ON = Boolean(domain);

export function track(name) {
  if (ANALYTICS_ON && window.plausible) window.plausible(name);
}

/** Cookieless Plausible. Loads nothing until VITE_PLAUSIBLE_DOMAIN is set. */
export function startAnalytics() {
  if (!ANALYTICS_ON) return;
  window.plausible = window.plausible || function queue(...args) {
    (window.plausible.q = window.plausible.q || []).push(args);
  };
  const script = document.createElement("script");
  script.defer = true;
  script.dataset.domain = domain;
  script.src = "https://plausible.io/js/script.js";
  document.head.appendChild(script);

  document.addEventListener("click", (event) => {
    if (event.target.closest?.('a[href^="tel:"]')) track("Phone call");
  });
}
