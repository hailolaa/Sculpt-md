import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { bookingUrl } from "../../data/siteData.js";
import { navigateTo } from "../../app/router.js";

export function ButtonLink({ children, href = bookingUrl, variant = "primary", className = "" }) {
  const isInternal = href.startsWith("/");
  const shouldReduceMotion = useReducedMotion();

  function handleClick(event) {
    if (!isInternal) return;
    event.preventDefault();
    navigateTo(href);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <motion.a
      className={`button button-${variant} ${className}`}
      href={href}
      onClick={handleClick}
      target={isInternal ? undefined : "_blank"}
      rel={isInternal ? undefined : "noreferrer"}
      whileHover={shouldReduceMotion ? undefined : { y: -2.5, scale: 1.018 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 220, damping: 24, mass: 0.9 }}
    >
      {children}
    </motion.a>
  );
}
