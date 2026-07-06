import { useEffect } from "react";

const interactiveSelector = [
  ".review-card",
  ".treatment-card",
  ".safety-card",
  ".result-card",
  ".legal-card",
  ".sofwave-package-card",
  ".match-emsella-card",
  ".match-promo-card",
  ".treatment-faq-row",
  ".lead-cta-panel",
  ".button-primary",
  ".button-secondary",
  ".treatment-card .button",
  ".lead-cta-panel a",
  ".match-promo-card .button",
  ".sofwave-faq-intro .button",
  ".match-faq-intro .button"
].join(",");

const tiltSelector = [
  ".review-card",
  ".treatment-card",
  ".safety-card",
  ".result-card",
  ".legal-card",
  ".sofwave-package-card",
  ".match-emsella-card",
  ".match-promo-card",
  ".lead-cta-panel"
].join(",");

export function ModernInteractions() {
  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (!finePointer.matches || reducedMotion.matches) return undefined;

    let frame = 0;
    let activeElement = null;

    const resetElement = (element) => {
      if (!element) return;
      element.style.setProperty("--tilt-x", "0deg");
      element.style.setProperty("--tilt-y", "0deg");
      element.style.setProperty("--spotlight-opacity", "0");
    };

    const handlePointerMove = (event) => {
      const element = event.target.closest(interactiveSelector);
      if (!element) {
        resetElement(activeElement);
        activeElement = null;
        return;
      }

      activeElement = element;
      if (frame) cancelAnimationFrame(frame);

      frame = requestAnimationFrame(() => {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        const xPercent = x / rect.width - 0.5;
        const yPercent = y / rect.height - 0.5;
        const canTilt = element.matches(tiltSelector);

        element.style.setProperty("--spotlight-x", `${x}px`);
        element.style.setProperty("--spotlight-y", `${y}px`);
        element.style.setProperty("--spotlight-opacity", "1");
        element.style.setProperty("--tilt-x", canTilt ? `${(-yPercent * 4.5).toFixed(2)}deg` : "0deg");
        element.style.setProperty("--tilt-y", canTilt ? `${(xPercent * 5.5).toFixed(2)}deg` : "0deg");
      });
    };

    const handlePointerOut = (event) => {
      const element = event.target.closest(interactiveSelector);
      const relatedTarget = event.relatedTarget;
      if (!element || (relatedTarget instanceof Node && element.contains(relatedTarget))) return;
      resetElement(element);
    };

    document.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerout", handlePointerOut, { passive: true });

    return () => {
      document.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerout", handlePointerOut);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return null;
}
