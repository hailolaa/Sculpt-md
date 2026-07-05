import React from "react";
import { Header } from "./Header.jsx";
import { Footer } from "./Footer.jsx";
import { LeadCta } from "../sections/LeadCta.jsx";
import { MotionBackground } from "../motion/MotionBackground.jsx";
import { ScrollProgress } from "../motion/ScrollProgress.jsx";

export function Layout({ children, currentPath }) {
  return (
    <>
      <MotionBackground />
      <ScrollProgress />
      <Header currentPath={currentPath} />
      <main id="main">{children}</main>
      <LeadCta />
      <Footer />
    </>
  );
}
