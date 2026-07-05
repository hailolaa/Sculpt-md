import React from "react";
import { bookingUrl } from "../../data/siteData.js";
import { navigateTo } from "../../app/router.js";

export function ButtonLink({ children, href = bookingUrl, variant = "primary", className = "" }) {
  const isInternal = href.startsWith("/");

  function handleClick(event) {
    if (!isInternal) return;
    event.preventDefault();
    navigateTo(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <a
      className={`button button-${variant} ${className}`}
      href={href}
      onClick={handleClick}
      target={isInternal ? undefined : "_blank"}
      rel={isInternal ? undefined : "noreferrer"}
    >
      {children}
    </a>
  );
}
