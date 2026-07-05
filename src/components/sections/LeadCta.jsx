import React from "react";
import { ButtonLink } from "../common/ButtonLink.jsx";
import { MotionSection } from "../motion/MotionPrimitives.jsx";
import { media } from "../../data/siteData.js";
import gmcLogo from "../../assets/gmc-logo.png";

export function LeadCta() {
  return (
    <MotionSection
      className="lead-cta"
      aria-label="Three Girls put their hand on their cheeks"
      style={{ backgroundImage: `url(${media.ctaPeople})` }}
    >
      <div className="container">
        <div className="lead-cta-panel">
          <div className="lead-cta-heading">
            <h2>Where Medical Expertise Meets Visible Results</h2>
            <div className="lead-cta-accreditations" aria-label="SculptMD accreditations">
              <img src={media.fdaLogo} alt="FDA approved" loading="lazy" />
              <img className="lead-cta-gmc" src={gmcLogo} alt="General Medical Council" loading="lazy" />
            </div>
          </div>
          <div className="lead-cta-copy">
            <p>
              Take the first step towards a sculpted, stronger, and pain-free body. Discover safe, non-invasive,
              doctor-led treatments in the heart of London - designed for visible results and lasting confidence
            </p>
            <div className="button-row">
              <ButtonLink variant="secondary">Book Now</ButtonLink>
              <ButtonLink>Claim your Free Consultation</ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </MotionSection>
  );
}
