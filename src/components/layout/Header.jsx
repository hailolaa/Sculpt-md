import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { navLinks, contact } from "../../data/siteData.js";
import { ButtonLink } from "../common/ButtonLink.jsx";
import { navigateTo } from "../../app/router.js";

export function Header({ currentPath }) {
  const [open, setOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const headerMotion = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: -18 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
      };
  const tapMotion = shouldReduceMotion
    ? {}
    : {
        whileHover: { y: -1.5 },
        whileTap: { scale: 0.975 },
        transition: { type: "spring", stiffness: 220, damping: 24, mass: 0.9 }
      };

  function go(path) {
    navigateTo(path);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <motion.header className="site-header" {...headerMotion}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="top-offer">1 Free Session every 5 Sessions bought on Emsculpt NEO or EMSELLA</div>
      <div className="nav-shell">
        <motion.button className="brand" onClick={() => go("/")} aria-label="SculptMD home" {...tapMotion}>
          <span>SculptMD</span>
        </motion.button>
        <nav className="desktop-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <motion.button
              key={link.path}
              className={currentPath === link.path ? "active" : ""}
              onClick={() => go(link.path)}
              {...tapMotion}
            >
              {link.label}
            </motion.button>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="phone-link" href={contact.phoneHeaderHref}>
            {contact.phoneHeader}
          </a>
          <ButtonLink>Book now</ButtonLink>
          <motion.button
            className="menu-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            {...tapMotion}
          >
            <span className="menu-bars" aria-hidden="true">
              <span />
              <span />
              <span />
            </span>
            <span className="sr-only">Menu</span>
          </motion.button>
        </div>
      </div>
      {open && (
        <motion.nav
          className="mobile-nav"
          aria-label="Mobile"
          initial={shouldReduceMotion ? false : { opacity: 0, y: -8 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
        >
          {navLinks.map((link) => (
            <motion.button key={link.path} onClick={() => go(link.path)} {...tapMotion}>
              {link.label}
            </motion.button>
          ))}
        </motion.nav>
      )}
    </motion.header>
  );
}
