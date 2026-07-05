import React, { useState } from "react";
import { navLinks, contact } from "../../data/siteData.js";
import { ButtonLink } from "../common/ButtonLink.jsx";
import { navigateTo } from "../../app/router.js";

export function Header({ currentPath }) {
  const [open, setOpen] = useState(false);

  function go(path) {
    navigateTo(path);
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <header className="site-header">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="top-offer">1 Free Session every 5 Sessions bought on Emsculpt NEO or EMSELLA</div>
      <div className="nav-shell">
        <button className="brand" onClick={() => go("/")} aria-label="SculptMD home">
          <span>SculptMD</span>
        </button>
        <nav className="desktop-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <button
              key={link.path}
              className={currentPath === link.path ? "active" : ""}
              onClick={() => go(link.path)}
            >
              {link.label}
            </button>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="phone-link" href={contact.phoneHeaderHref}>
            {contact.phoneHeader}
          </a>
          <ButtonLink>Book now</ButtonLink>
          <button className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open}>
            <span aria-hidden="true">☰</span>
            <span className="sr-only">Menu</span>
          </button>
        </div>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Mobile">
          {navLinks.map((link) => (
            <button key={link.path} onClick={() => go(link.path)}>
              {link.label}
            </button>
          ))}
        </nav>
      )}
    </header>
  );
}
