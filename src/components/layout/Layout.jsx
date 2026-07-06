import React from "react";
import { Header } from "./Header.jsx";
import { Footer } from "./Footer.jsx";
import { LeadCta } from "../sections/LeadCta.jsx";
import { BackgroundWrapper } from "../motion/BackgroundWrapper.jsx";

export function Layout({ children, currentPath }) {
  return (
    <BackgroundWrapper>
      <Header currentPath={currentPath} />
      <main id="main">{children}</main>
      <LeadCta />
      <Footer />
    </BackgroundWrapper>
  );
}
