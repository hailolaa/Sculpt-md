import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "../components/common/ButtonLink.jsx";
import { ImageFrame } from "../components/common/ImageFrame.jsx";
import { Section } from "../components/common/Section.jsx";
import { HomeReviewsCarousel } from "../components/sections/HomeReviewsCarousel.jsx";
import { ResultsGrid } from "../components/sections/ResultsGrid.jsx";
import { MotionCard, MotionSection, StaggerGrid } from "../components/motion/MotionPrimitives.jsx";
import { homeTreatments, media, pages, reviews } from "../data/siteData.js";
import gmcLogo from "../assets/gmc-logo.png";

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

const heroButtonMotion = {
  initial: { opacity: 0, y: 38, scale: 0.985, filter: "blur(12px)" },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    filter: "blur(0px)"
  },
  transition: {
    duration: 1,
    delay: 0.76,
    ease: [0.16, 1, 0.3, 1]
  }
};

const safetyItems = [
  "FDA-Approved Non-Surgical Treatments in London",
  "Unbeatable Prices. No Package Required and Hidden Costs.",
  "No Downtime — Perfect for Busy London Lifestyle",
  "Doctor-Led Aesthetic Clinic",
  "Needle-Free, Non-Invasive Aesthetic Solutions",
  "1 Free Session After 5 Visits"
];

const safetyPromises = [
  { icon: "hands", text: "FDA-Approved Non-Surgical Treatments in London" },
  { icon: "tag", text: "Unbeatable Prices. No Package Required and Hidden Costs." },
  { icon: "hourglass", text: "No Downtime - Perfect for Busy London Lifestyle" },
  { icon: "clinic", text: "Doctor-Led Aesthetic Clinic" },
  { icon: "needle", text: "Needle-Free, Non-Invasive Aesthetic Solutions" },
  { icon: "session", text: "1 Free Session After 5 Visits" }
];

function SafetyIcon({ type }) {
  const commonProps = {
    viewBox: "0 0 48 48",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true",
    focusable: "false"
  };

  const icons = {
    hands: (
      <svg {...commonProps}>
        <path d="M10 29c5 0 7 5 14 5h7c3 0 5 2 5 4" />
        <path d="M12 36h17c4 0 8-3 11-7" />
        <path d="M8 22c6 1 9 5 14 5h5" />
        <path d="M30 15c-4 0-7 2-9 5 4 4 10 4 14 0-1-3-2-5-5-5z" />
      </svg>
    ),
    tag: (
      <svg {...commonProps}>
        <path d="M10 18l8-8h12l9 9-18 18-11-11z" />
        <path d="M29 16h.01" />
        <path d="M29 24l2 5 5 1-4 4 1 5-4-3-5 3 2-5-4-4 5-1z" />
      </svg>
    ),
    hourglass: (
      <svg {...commonProps}>
        <path d="M16 8h16" />
        <path d="M16 40h16" />
        <path d="M18 8c0 8 12 8 12 16s-12 8-12 16" />
        <path d="M30 8c0 8-12 8-12 16s12 8 12 16" />
      </svg>
    ),
    clinic: (
      <svg {...commonProps}>
        <path d="M12 29c4 2 7 6 7 11" />
        <path d="M36 29c-4 2-7 6-7 11" />
        <path d="M14 31V18" />
        <path d="M34 31V18" />
        <path d="M20 14h8v5h5v8h-5v5h-8v-5h-5v-8h5z" />
      </svg>
    ),
    needle: (
      <svg {...commonProps}>
        <path d="M10 38l28-28" />
        <path d="M31 7l10 10" />
        <path d="M25 13l10 10" />
        <path d="M14 28l6 6" />
        <path d="M8 8l32 32" />
      </svg>
    ),
    session: (
      <svg {...commonProps}>
        <path d="M11 34c5 0 7 4 13 4h5c4 0 7-2 9-5" />
        <path d="M15 27c4 1 7 4 11 4h4" />
        <path d="M24 20a5 5 0 1 0 0-10 5 5 0 0 0 0 10z" />
        <path d="M24 20v8" />
        <path d="M20 24h8" />
      </svg>
    )
  };

  return icons[type] || icons.hands;
}

export function HomePage() {
  const hero = pages.home.hero;
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <MotionSection className="hero home-hero" style={{ backgroundImage: `url(${hero.imageSrc})` }}>
        <div className="container hero-grid">
          <motion.div className="hero-copy" key={hero.title}>
            <motion.p className="eyebrow" {...heroTextMotion(shouldReduceMotion, 0)}>{hero.eyebrow}</motion.p>
            <motion.h1 {...heroTextMotion(shouldReduceMotion, 1)}>{hero.title}</motion.h1>
            <motion.p {...heroTextMotion(shouldReduceMotion, 2)}>{hero.text}</motion.p>
            <motion.div className="button-row" {...heroButtonMotion}>
              <ButtonLink>Book now</ButtonLink>
              <ButtonLink variant="secondary">Claim your Free Consultation</ButtonLink>
            </motion.div>
          </motion.div>
        </div>
      </MotionSection>

      <HomeReviewsCarousel reviews={reviews} />

      <Section
        className="treatments-band"
        title="Explore Our Treatments"
        text="From Sofwave skin tightening to EMSculpt and EMSella, our treatments are designed to sculpt, strengthen, and restore — safely, effectively, and without recovery time."
      >
        <StaggerGrid className="treatment-grid">
          {homeTreatments.map((treatment, index) => (
            <MotionCard className="treatment-card" key={treatment.title}>
              <ImageFrame label={treatment.imageLabel} src={treatment.imageSrc} tone={index % 2 ? "cool" : "warm"} />
              <div className="treatment-card-body">
                <h3>{treatment.title}</h3>
                <p className="price">{treatment.price}</p>
                <p className="offer">{treatment.offer}</p>
                <p>{treatment.description}</p>
                <ul>
                  {treatment.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
                <div className="button-row">
                  <ButtonLink>Book now</ButtonLink>
                  <ButtonLink href={treatment.path} variant="secondary">
                    Read more
                  </ButtonLink>
                </div>
              </div>
            </MotionCard>
          ))}
        </StaggerGrid>
      </Section>

      <MotionSection className="safety-band">
        <div className="container">
          <h2>SculptMD Safety Promise</h2>
          <StaggerGrid className="safety-grid">
            {safetyPromises.map((item) => (
              <MotionCard className="safety-card" key={item.text}>
                <span className="safety-icon">
                  <SafetyIcon type={item.icon} />
                </span>
                <span aria-hidden="true">◎</span>
                <p>{item.text}</p>
              </MotionCard>
            ))}
          </StaggerGrid>
          <div className="safety-bottom">
            <div>
              <div className="safety-proof">
                <strong>1000+</strong>
                <p>Treatments performed</p>
              </div>
              <p className="safety-copy">
                At SculptMD we are dedicated to delivering a high level of clinical expertise and safety. We adhere to international standards and provide each patient with an individualised, medically grounded approach
              </p>
            </div>
            <div className="safety-accreditations" aria-label="Safety accreditations">
              <img src={media.fdaLogo} alt="FDA approved" loading="lazy" />
              <img className="gmc-logo" src={gmcLogo} alt="General Medical Council" loading="lazy" />
            </div>
          </div>
        </div>
      </MotionSection>

      <ResultsGrid />

      <MotionSection className="brand-validation">
        <div className="container">
          <div className="brand-logos">
            <strong>EMSELLA</strong>
            <strong>EMSCULPT<sup>NEO</sup> Aesthetic</strong>
            <strong>sofwave</strong>
            <strong>EMSCULPT<sup>NEO</sup> Functional</strong>
          </div>
          <p>All technologies FDA-cleared & clinically validated</p>
          <ButtonLink>Book now</ButtonLink>
        </div>
      </MotionSection>
    </>
  );
}
