import React, { useEffect, useMemo, useState } from "react";
import { Layout } from "../components/layout/Layout.jsx";
import { HomePage } from "../pages/HomePage.jsx";
import { AboutPage } from "../pages/AboutPage.jsx";
import { TreatmentPage } from "../pages/TreatmentPage.jsx";
import { LegalPage } from "../pages/LegalPage.jsx";
import { getRoute, normalizePath } from "./router.js";
import { treatmentPages } from "../data/siteData.js";

export function App() {
  const [path, setPath] = useState(normalizePath(window.location.pathname));

  useEffect(() => {
    const syncPath = () => setPath(normalizePath(window.location.pathname));
    window.addEventListener("popstate", syncPath);
    return () => window.removeEventListener("popstate", syncPath);
  }, []);

  const route = getRoute(path);
  const treatment = useMemo(
    () => treatmentPages.find((page) => page.slug === route.slug),
    [route.slug]
  );

  useEffect(() => {
    document.title = route.title;
  }, [route.title]);

  return (
    <Layout currentPath={path}>
      {route.type === "home" && <HomePage />}
      {route.type === "about" && <AboutPage />}
      {route.type === "treatment" && <TreatmentPage page={treatment} />}
      {route.type === "legal" && <LegalPage slug={route.slug} title={route.title} />}
    </Layout>
  );
}
