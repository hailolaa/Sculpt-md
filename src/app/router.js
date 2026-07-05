import { pages, treatmentPages } from "../data/siteData.js";

const routes = {
  "/": { type: "home", title: pages.home.metaTitle },
  "/about-clinic/": { type: "about", title: pages.about.metaTitle },
  "/privacy-policy/": { type: "legal", title: "Privacy Policy", slug: "privacy-policy-2" },
  "/privacy-policy-2/": { type: "legal", title: "Privacy Policy", slug: "privacy-policy-2" },
  "/terms-conditions/": { type: "legal", title: "Terms & Conditions", slug: "terms-conditions" },
  "/disclaimer/": { type: "legal", title: "Disclaimer", slug: "disclaimer" },
  "/cookie-policy/": { type: "legal", title: "Cookie Policy", slug: "cookie-policy" }
};

treatmentPages.forEach((page) => {
  routes[page.path] = { type: "treatment", title: page.metaTitle, slug: page.slug };
});

export function normalizePath(pathname) {
  if (pathname === "") return "/";
  if (pathname === "/") return "/";
  return pathname.endsWith("/") ? pathname : `${pathname}/`;
}

export function getRoute(pathname) {
  return routes[normalizePath(pathname)] || routes["/"];
}

export function navigateTo(path) {
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}
