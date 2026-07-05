import React, { useState } from "react";
import { MotionCard, MotionDiv, MotionSection, StaggerGrid } from "../motion/MotionPrimitives.jsx";
import { resultGallery } from "../../data/siteData.js";

function ResultComparison({ afterSrc, beforeSrc, imageSrc, label }) {
  const [position, setPosition] = useState(50);

  if (imageSrc) {
    return (
      <MotionDiv className="result-comparison result-comparison-static" aria-label={label}>
        <img src={imageSrc} alt={`${label} before and after treatment`} loading="lazy" />
      </MotionDiv>
    );
  }

  if (!beforeSrc || !afterSrc) {
    return <MotionDiv className="result-comparison result-comparison-empty" aria-label={label} />;
  }

  return (
    <MotionDiv className="result-comparison" style={{ "--comparison-position": `${position}%` }}>
      <div className="result-layer result-layer-after" aria-hidden="true">
        <img src={afterSrc} alt="" loading="lazy" />
      </div>
      <div className="result-layer result-layer-before" aria-hidden="true">
        <img src={beforeSrc} alt="" loading="lazy" />
      </div>
      <span className="result-before">Before</span>
      <span className="result-after">After</span>
      <span className="result-divider" aria-hidden="true">
        <span className="result-handle" />
      </span>
      <input
        aria-label={`Move before and after comparison for ${label}`}
        type="range"
        min="8"
        max="92"
        value={position}
        onChange={(event) => setPosition(event.target.value)}
      />
      <img className="sr-only" src={beforeSrc} alt={`${label} before treatment`} loading="lazy" />
      <img className="sr-only" src={afterSrc} alt={`${label} after treatment`} loading="lazy" />
    </MotionDiv>
  );
}

export function ResultsGrid({ items = resultGallery }) {
  return (
    <MotionSection className="section results-section">
      <div className="container">
        <div className="section-heading">
          <h2>Trusted Clinical Results for Every Patient</h2>
          <p>92% of patients report improved strength & tone</p>
        </div>
        <StaggerGrid className="results-grid">
          {items.map((item, index) => {
            const label = typeof item === "string" ? item : item.label;
            const beforeSrc = typeof item === "string" ? undefined : item.beforeSrc;
            const afterSrc = typeof item === "string" ? undefined : item.afterSrc;
            const imageSrc = typeof item === "string" ? undefined : item.imageSrc;
            const note =
              typeof item === "string"
                ? label.includes("Sofwave")
                  ? "Taken after one treatment"
                  : "Taken 3 months after the last treatment"
                : item.note;

            return (
            <MotionCard className="result-card" key={`${label}-${index}`}>
              <ResultComparison afterSrc={afterSrc} beforeSrc={beforeSrc} imageSrc={imageSrc} label={label} />
              <h3>{label}</h3>
              <p>{note}</p>
            </MotionCard>
            );
          })}
        </StaggerGrid>
      </div>
    </MotionSection>
  );
}
