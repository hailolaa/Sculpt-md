import React from "react";
import { MotionFigure, MotionPicture, MotionSection } from "../components/motion/MotionPrimitives.jsx";
import { contact, media, pages } from "../data/siteData.js";
import aboutClinicWide from "../assets/about/about-clinic.webp";
import aboutClinicTall from "../assets/about/lady-doctor.webp";
import kellyPortrait from "../assets/about/contact-combo.webp";
import gmcLiveLogo from "../assets/about/gmc-live.webp";
import technologyGrid from "../assets/about/sculptmd-mark.webp";
import technologyStrip from "../assets/about/technology-strip.webp";

export function AboutPage() {
  const about = pages.about;

  return (
    <div className="about-page">
      <MotionSection className="about-hero-section">
        <div className="container">
          <h1>{about.title}</h1>
          <div className="about-hero-grid">
            <MotionPicture className="about-collage">
              <source media="(max-width: 720px)" srcSet={aboutClinicTall} />
              <img src={aboutClinicWide} alt="Neo Aesthetic Clinic" loading="eager" />
            </MotionPicture>
            <div className="about-intro-copy">
              <h2>{about.introTitle}</h2>
              {about.paragraphs.slice(0, 2).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
          <div className="about-hero-proof">
            <p>{about.paragraphs[2]}</p>
            <div className="about-accreditations" aria-label="SculptMD accreditations">
              <img src={media.fdaLogo} alt="FDA approved" loading="lazy" />
              <img className="about-gmc-logo" src={gmcLiveLogo} alt="General Medical Council" loading="lazy" />
            </div>
          </div>
        </div>
      </MotionSection>

      <MotionSection className="about-practitioner-section">
        <div className="container about-practitioner-grid">
          <div className="about-practitioner-copy">
            <p className="about-name">{about.practitioner.name}</p>
            <h2>{about.practitioner.title}</h2>
            {about.practitioner.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <MotionFigure className="about-practitioner-image">
            <img src={kellyPortrait} alt="Lady Doctor for Aesthetic" loading="lazy" />
          </MotionFigure>
        </div>
      </MotionSection>

      <MotionSection className="about-contact-section">
        <div className="container about-contact-panel">
          <div className="about-contact-copy">
            <h2>Find Us in the Heart of London</h2>
            <p>Visit Us & Feel free to contact us with any questions.</p>
          </div>
          <div className="about-map" aria-label="SculptMD location map">
            <iframe
              title="SculptMD location map"
              src="https://www.google.com/maps?q=2-4%20Great%20Eastern%20Street%2C%20London%2C%20EC2A%203NW&output=embed"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <ul className="about-contact-list">
            <li>
              <span className="about-contact-icon" aria-hidden="true">☎</span>
              <a href={contact.phoneHref}>{contact.phoneFooter}</a>
            </li>
            <li>
              <span className="about-contact-icon" aria-hidden="true">✉</span>
              <a href={contact.emailHref}>{contact.email}</a>
            </li>
            <li>
              <span className="about-contact-icon" aria-hidden="true">⌂</span>
              <span>{contact.address}</span>
            </li>
            <li>
              <strong>Monday - Saturday</strong>
              <span>11am - 8pm</span>
            </li>
          </ul>
        </div>
      </MotionSection>

      <MotionSection className="about-technology-section" aria-label="SculptMD technologies">
        <div className="container">
          <img className="about-technology-strip" src={technologyStrip} alt="Sofwave and EMSculpt Neo Aesthetic combo" loading="lazy" />
          <img className="about-technology-grid" src={technologyGrid} alt="Neo Sculpt Aesthetic logo" loading="lazy" />
          <p>All technologies FDA-cleared & clinically validated</p>
        </div>
      </MotionSection>
    </div>
  );
}
