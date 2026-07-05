import React from "react";
import { MotionSection } from "../motion/MotionPrimitives.jsx";

export function Section({ children, className = "", eyebrow, title, text }) {
  return (
    <MotionSection className={`section ${className}`}>
      <div className="container">
        {(eyebrow || title || text) && (
          <div className="section-heading">
            {eyebrow && <span className="eyebrow">{eyebrow}</span>}
            {title && <h2>{title}</h2>}
            {text && <p>{text}</p>}
          </div>
        )}
        {children}
      </div>
    </MotionSection>
  );
}
