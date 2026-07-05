import React from "react";
import { contact, legalLinks, navLinks } from "../../data/siteData.js";
import { ButtonLink } from "../common/ButtonLink.jsx";
import { navigateTo } from "../../app/router.js";

function InternalLink({ link }) {
  return (
    <button
      onClick={() => {
        navigateTo(link.path);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }}
    >
      {link.label}
    </button>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div>
          <div className="footer-brand">SculptMD</div>
          <ul className="contact-list">
            <li>
              <span className="footer-contact-icon" aria-hidden="true">☎</span>
              <a href={contact.phoneHref}>{contact.phoneFooter}</a>
            </li>
            <li>
              <span className="footer-contact-icon" aria-hidden="true">✉</span>
              <a href={contact.emailHref}>{contact.email}</a>
            </li>
            <li>
              <span className="footer-contact-icon" aria-hidden="true">⌂</span>
              <a href={contact.addressHref} target="_blank" rel="noreferrer">
                {contact.address}
              </a>
            </li>
          </ul>
          <ButtonLink>Book Now</ButtonLink>
        </div>
        <div>
          <h3>Treatments</h3>
          <div className="footer-links">
            {navLinks.map((link) => (
              <InternalLink key={link.path} link={link} />
            ))}
          </div>
        </div>
        <div>
          <h3>Information</h3>
          <div className="footer-links">
            {legalLinks.map((link) => (
              <InternalLink key={link.path} link={link} />
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom">© 2026 SculptMD. All rights reserved.</div>
    </footer>
  );
}
