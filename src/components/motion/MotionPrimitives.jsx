import React, { forwardRef } from "react";
import { motion, useReducedMotion } from "framer-motion";

const viewport = {
  once: true,
  amount: 0.18,
  margin: "0px 0px -14% 0px"
};

const sectionFade = {
  hidden: { opacity: 0, y: 34, filter: "blur(10px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.95, ease: [0.16, 1, 0.3, 1] }
  }
};

export const fadeUp = {
  hidden: { opacity: 0, y: 26, filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.78, ease: [0.16, 1, 0.3, 1] }
  }
};

const cardPresets = [
  {
    match: "treatment-card",
    variants: {
      hidden: { opacity: 0, y: 18, scale: 0.985 },
      visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
    },
    hover: { y: -8, scale: 1.012 }
  },
  {
    match: "review-card",
    variants: {
      hidden: { opacity: 0, x: 14, rotate: -0.35 },
      visible: { opacity: 1, x: 0, rotate: 0, transition: { duration: 0.46, ease: [0.16, 1, 0.3, 1] } }
    },
    hover: { y: -5, scale: 1.01, rotate: 0.18 }
  },
  {
    match: "safety-card",
    variants: {
      hidden: { opacity: 0, y: 10, scale: 0.94 },
      visible: {
        opacity: 1,
        y: 0,
        scale: 1,
        transition: { type: "spring", stiffness: 130, damping: 15, mass: 0.7 }
      }
    },
    hover: { y: -5, scale: 1.025 }
  },
  {
    match: "result-card",
    variants: {
      hidden: { opacity: 0, y: 14, scale: 0.98 },
      visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } }
    },
    hover: { y: -6, scale: 1.008 }
  },
  {
    match: "legal-card",
    variants: {
      hidden: { opacity: 0, y: 12 },
      visible: { opacity: 1, y: 0, transition: { duration: 0.44, ease: [0.16, 1, 0.3, 1] } }
    },
    hover: { x: 4 }
  }
];

const getCardPreset = (className) =>
  cardPresets.find((preset) => className.split(" ").some((name) => name === preset.match)) || {
    variants: fadeUp,
    hover: { y: -5, scale: 1.008 }
  };

export const stagger = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02
    }
  }
};

export function MotionSection({ children, className = "", ...props }) {
  const shouldReduceMotion = useReducedMotion();
  const isHeroSection = /\b(home-hero|page-hero|about-hero-section|sofwave-hero|treatment-match-hero|legal-hero|hero)\b/.test(
    className
  );

  if (isHeroSection) {
    return (
      <motion.section className={className} initial={false} style={{ willChange: "auto" }} {...props}>
        {children}
      </motion.section>
    );
  }

  return (
    <motion.section
      className={className}
      variants={sectionFade}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      style={{ willChange: shouldReduceMotion ? undefined : "opacity" }}
      {...props}
    >
      {children}
    </motion.section>
  );
}

export const StaggerGrid = forwardRef(function StaggerGrid({ children, className = "", ...props }, ref) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      variants={shouldReduceMotion ? undefined : stagger}
      initial="hidden"
      whileInView="visible"
      viewport={viewport}
      style={{ willChange: shouldReduceMotion ? undefined : "opacity" }}
      {...props}
    >
      {children}
    </motion.div>
  );
});

const mediaPresets = [
  {
    match: "sofwave-hero-image",
    hidden: { opacity: 0, y: -120, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1 },
    hover: { y: -8, scale: 1.014 }
  },
  {
    match: "treatment-match-hero-image",
    hidden: { opacity: 0, y: -120, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1 },
    hover: { y: -8, scale: 1.014 }
  },
  {
    match: "image-frame",
    hidden: { opacity: 0, y: -34, scale: 0.985 },
    visible: { opacity: 1, y: 0, scale: 1 },
    hover: { y: -7, scale: 1.012 }
  },
  {
    match: "about-collage",
    hidden: { opacity: 0, y: -110, scale: 0.965 },
    visible: { opacity: 1, y: 0, scale: 1 },
    hover: { y: -8, scale: 1.012 }
  },
  {
    match: "about-practitioner-image",
    hidden: { opacity: 0, x: 52, scale: 0.985 },
    visible: { opacity: 1, x: 0, scale: 1 },
    hover: { x: 8, scale: 1.012 }
  },
  {
    match: "match-aesthetic-areas-image",
    hidden: { opacity: 0, x: 58 },
    visible: { opacity: 1, x: 0 },
    hover: { x: 8, scale: 1.01 }
  },
  {
    match: "match-functional-device-image",
    hidden: { opacity: 0, x: 58 },
    visible: { opacity: 1, x: 0 },
    hover: { x: 8, scale: 1.01 }
  },
  {
    match: "match-aesthetic-power-image",
    hidden: { opacity: 0, x: -58 },
    visible: { opacity: 1, x: 0 },
    hover: { x: -8, scale: 1.01 }
  },
  {
    match: "match-functional-aging-image",
    hidden: { opacity: 0, x: 58 },
    visible: { opacity: 1, x: 0 },
    hover: { x: 8, scale: 1.01 }
  },
  {
    match: "match-emsella-kegel-figure",
    hidden: { opacity: 0, y: 42, scale: 0.985 },
    visible: { opacity: 1, y: 0, scale: 1 },
    hover: { y: -8, scale: 1.012 }
  },
  {
    match: "match-video-frame",
    hidden: { opacity: 0, y: 38 },
    visible: { opacity: 1, y: 0 },
    hover: { y: -8, scale: 1.012 }
  },
  {
    match: "result-comparison",
    hidden: { opacity: 0, y: -30, scale: 0.985 },
    visible: { opacity: 1, y: 0, scale: 1 },
    hover: { y: -6, scale: 1.01 }
  }
];

const getMediaPreset = (className) =>
  mediaPresets.find((preset) => className.split(" ").some((name) => name === preset.match)) || {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0 },
    hover: { y: -5, scale: 1.01 }
  };

function getMediaVariants(className) {
  const preset = getMediaPreset(className);
  return {
    hidden: preset.hidden,
    visible: {
      ...preset.visible,
      transition: {
        type: "spring",
        stiffness: 115,
        damping: 13,
        mass: 0.86
      }
    }
  };
}

const mediaViewport = {
  once: true,
  amount: 0.22,
  margin: "0px 0px -16% 0px"
};

export function MotionFigure({ children, className = "", ...props }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.figure
      className={className}
      variants={shouldReduceMotion ? sectionFade : getMediaVariants(className)}
      initial="hidden"
      whileInView="visible"
      viewport={mediaViewport}
      whileHover={shouldReduceMotion ? undefined : getMediaPreset(className).hover}
      transition={{ type: "spring", stiffness: 220, damping: 24 }}
      style={{ willChange: shouldReduceMotion ? undefined : "transform, opacity" }}
      {...props}
    >
      {children}
    </motion.figure>
  );
}

export function MotionPicture({ children, className = "", ...props }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.picture
      className={className}
      variants={shouldReduceMotion ? sectionFade : getMediaVariants(className)}
      initial="hidden"
      whileInView="visible"
      viewport={mediaViewport}
      transition={{ type: "spring", stiffness: 120, damping: 18, mass: 0.9 }}
      style={{ willChange: shouldReduceMotion ? undefined : "transform, opacity" }}
      {...props}
    >
      {children}
    </motion.picture>
  );
}

export function MotionDiv({ children, className = "", ...props }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={shouldReduceMotion ? sectionFade : getMediaVariants(className)}
      initial="hidden"
      whileInView="visible"
      viewport={mediaViewport}
      transition={{ type: "spring", stiffness: 130, damping: 18, mass: 0.85 }}
      style={{ willChange: shouldReduceMotion ? undefined : "transform, opacity" }}
      {...props}
    >
      {children}
    </motion.div>
  );
}

export function MotionCard({ children, className = "", ...props }) {
  const shouldReduceMotion = useReducedMotion();
  const preset = getCardPreset(className);

  return (
    <motion.article
      className={className}
      variants={shouldReduceMotion ? sectionFade : preset.variants}
      whileHover={shouldReduceMotion ? undefined : preset.hover}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
      transition={{ type: "spring", stiffness: 260, damping: 22, mass: 0.8 }}
      style={{ willChange: shouldReduceMotion ? undefined : "transform, opacity" }}
      {...props}
    >
      {children}
    </motion.article>
  );
}
