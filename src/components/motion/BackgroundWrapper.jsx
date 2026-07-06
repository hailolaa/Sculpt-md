import React, { useEffect, useRef } from "react";
import { MotionBackground } from "./MotionBackground.jsx";
import { ModernInteractions } from "./ModernInteractions.jsx";
import { ScrollProgress } from "./ScrollProgress.jsx";

export function BackgroundWrapper({ children }) {
  const wrapperRef = useRef(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    if (!wrapper) return undefined;

    let frame = 0;

    const setPointer = (x, y) => {
      wrapper.style.setProperty("--pointer-x", `${x}px`);
      wrapper.style.setProperty("--pointer-y", `${y}px`);
    };

    const handlePointerMove = (event) => {
      if (frame) cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        setPointer(event.clientX, event.clientY);
      });
    };

    setPointer(window.innerWidth * 0.7, window.innerHeight * 0.24);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="background-wrapper" ref={wrapperRef}>
      <MotionBackground />
      <ModernInteractions />
      <ScrollProgress />
      <div className="background-content">{children}</div>
    </div>
  );
}
