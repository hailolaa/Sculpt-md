import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { MotionFigure, MotionPicture, MotionSection } from "../components/motion/MotionPrimitives.jsx";
import { contact, media, pages } from "../data/siteData.js";
import aboutClinicWide from "../assets/about/about-clinic.webp";
import aboutClinicTall from "../assets/about/lady-doctor.webp";
import kellyPortrait from "../assets/about/contact-combo.webp";
import gmcLiveLogo from "../assets/about/gmc-live.webp";
import technologyGrid from "../assets/about/sculptmd-mark.webp";
import technologyStrip from "../assets/about/technology-strip.webp";

function heroTextMotion(shouldReduceMotion, index = 0) {
  return {
    initial: {
      opacity: 0,
      y: 42,
      scale: 0.985,
      filter: "blur(14px)",
      clipPath: "inset(0 0 100% 0)"
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      clipPath: "inset(0 0 0% 0)"
    },
    transition: {
      duration: 1.08,
      delay: 0.2 + index * 0.16,
      ease: [0.16, 1, 0.3, 1]
    },
    style: {
      willChange: "transform, opacity, filter, clip-path"
    }
  };
}

export function AboutPage() {
  const about = pages.about;
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="about-page">
      <MotionSection className="about-hero-section">
        <div className="container">
          <motion.h1 {...heroTextMotion(shouldReduceMotion, 0)}>
            {about.title}
          </motion.h1>
          <div className="about-hero-grid">
            <MotionPicture className="about-collage">
              <source media="(max-width: 720px)" srcSet={aboutClinicTall} />
              <img src={aboutClinicWide} alt="Neo Aesthetic Clinic" loading="eager" />
            </MotionPicture>
            <motion.div className="about-intro-copy" key={about.introTitle}>
              <motion.h2 {...heroTextMotion(shouldReduceMotion, 1)}>{about.introTitle}</motion.h2>
              {about.paragraphs.slice(0, 2).map((paragraph) => (
                <motion.p key={paragraph} {...heroTextMotion(shouldReduceMotion, 2)}>{paragraph}</motion.p>
              ))}
            </motion.div>
          </div>
          <motion.div className="about-hero-proof">
            <motion.p {...heroTextMotion(shouldReduceMotion, 3)}>{about.paragraphs[2]}</motion.p>
            <motion.div className="about-accreditations" aria-label="SculptMD accreditations" {...heroTextMotion(shouldReduceMotion, 4)}>
              <img src={media.fdaLogo} alt="FDA approved" loading="lazy" />
              <img className="about-gmc-logo" src={gmcLiveLogo} alt="General Medical Council" loading="lazy" />
            </motion.div>
          </motion.div>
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
