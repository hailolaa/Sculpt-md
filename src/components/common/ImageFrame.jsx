import React from "react";
import { MotionFigure } from "../motion/MotionPrimitives.jsx";

export function ImageFrame({ label, src, tone = "warm" }) {
  return (
    <MotionFigure className={`image-frame image-frame-${tone}`} aria-label={label}>
      {src ? (
        <img src={src} alt={label} loading="lazy" />
      ) : (
        <>
          <div className="image-frame-mark">SculptMD</div>
          <figcaption>{label}</figcaption>
        </>
      )}
    </MotionFigure>
  );
}
