import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ButtonLink } from "../components/common/ButtonLink.jsx";
import { ImageFrame } from "../components/common/ImageFrame.jsx";
import { MotionFigure, MotionSection } from "../components/motion/MotionPrimitives.jsx";
import { ResultsGrid } from "../components/sections/ResultsGrid.jsx";
import sofwaveHeroImage from "../assets/sofwave/hero-before-after.webp";
import sofwaveDiagramImage from "../assets/sofwave/direct-skin-contact.webp";
import aestheticHeroImage from "../assets/treatments/aesthetic-hero.webp";
import aestheticAreasImage from "../assets/treatments/aesthetic-areas.webp";
import aestheticPowerImage from "../assets/treatments/aesthetic-power.webp";
import functionalHeroImage from "../assets/treatments/functional-hero.webp";
import functionalDeviceImage from "../assets/treatments/functional-card.webp";
import functionalAgingImage from "../assets/treatments/functional-aging.webp";
import emsellaHeroImage from "../assets/treatments/emsella-hero.webp";
import emsellaKegelImage from "../assets/treatments/emsella-kegel.webp";
import emsellaVideoImage from "../assets/treatments/emsella-video.webp";

const emsellaVideoSrc = "https://sculptmd.co.uk/wp-content/uploads/2025/10/BTL_Emsella_VIDEO_Mechanism-of-action_EN100.mp4";
const aestheticVideoSrc = "https://www.youtube-nocookie.com/embed/XHOmBV4js_E?rel=0";
const functionalVideoSrc = "https://www.youtube-nocookie.com/embed/XHOmBV4js_E?rel=0";

function useHeroTextMotion() {
  const shouldReduceMotion = useReducedMotion();

  const itemMotion = (index = 0) => {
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
  };

  return {
    shouldReduceMotion,
    itemMotion
  };
}

function CheckList({ items }) {
  return (
    <ul className="sofwave-check-list">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function SofwavePage({ page }) {
  const [introTitle, ...introText] = page.intro;
  const howItWorks = page.sections[0];
  const { itemMotion } = useHeroTextMotion();

  return (
    <div className="sofwave-page">
      <MotionSection className="sofwave-hero">
        <div className="container">
          <motion.h1 {...itemMotion(0)}>
            {page.title}
          </motion.h1>
          <div className="sofwave-hero-grid">
            <MotionFigure className="sofwave-hero-image">
              <img src={sofwaveHeroImage} alt={page.imageLabel} loading="eager" />
            </MotionFigure>
            <motion.div className="sofwave-hero-copy" key={page.title}>
              <motion.h2 {...itemMotion(1)}>{page.subtitle}</motion.h2>
              <motion.p className="sofwave-price" {...itemMotion(2)}>{page.price}</motion.p>
              <motion.p className="sofwave-note" {...itemMotion(3)}>{page.note}</motion.p>
              <motion.div {...itemMotion(4)}>
                <ButtonLink>Reserve Your Session</ButtonLink>
              </motion.div>
              <motion.div className="sofwave-intro-copy" {...itemMotion(5)}>
                <p>
                  <strong>{introTitle}</strong>
                </p>
                {introText.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
        <div className="sofwave-stat-strip">
          <div className="container">
            {page.stats.map((stat) => (
              <strong key={stat}>{stat}</strong>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="sofwave-info-section">
        <div className="container sofwave-info-grid">
          <div className="sofwave-info-heading">
            <h2>{page.featureTitle}</h2>
          </div>
          <div className="sofwave-info-copy">
            <p>{page.featureText}</p>
            <CheckList items={page.features} />
          </div>
          <div className="sofwave-info-copy">
            <h2>{howItWorks.title}</h2>
            {howItWorks.text.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <MotionFigure className="sofwave-diagram">
            <img src={sofwaveDiagramImage} alt="Sofwave direct skin contact diagram" loading="lazy" />
          </MotionFigure>
        </div>
      </MotionSection>

      <MotionSection className="sofwave-package-section">
        <div className="container">
          <div className="sofwave-package-heading">
            <h2>How Sofwave&trade; Works</h2>
            <p>Tailored solutions for every area - from subtle refinement to full-face rejuvenation.</p>
          </div>
          <div className="sofwave-package-grid">
            {page.packages.map((item) => (
              <article className="sofwave-package-card" key={item.title}>
                <h3>{item.title}</h3>
                <p className="sofwave-package-price">{item.price}</p>
                <p>{item.text}</p>
                <span>Treatment areas include:</span>
                <ul>
                  {item.items.map((area) => (
                    <li key={area}>{area}</li>
                  ))}
                </ul>
                <ButtonLink>Book now</ButtonLink>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="sofwave-faq-section">
        <div className="container sofwave-faq-grid">
          <div className="sofwave-faq-intro">
            <h2>{page.faqTitle}</h2>
            <ButtonLink>Reserve Your Session</ButtonLink>
          </div>
          <div className="sofwave-faq-list">
            {page.faqs.map((faq, index) => (
              <article key={faq.q} className="sofwave-faq-item">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{faq.q}</h3>
                <button aria-label={`Expand ${faq.q}`} type="button">
                  v
                </button>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      {page.results && <ResultsGrid items={page.results} />}
    </div>
  );
}

const treatmentHeroImages = {
  "emsculpt-aesthetic": aestheticHeroImage,
  "emsculpt-functional": functionalHeroImage,
  emsella: emsellaHeroImage
};

const functionalCards = [
  {
    title: "Everyday Aches & Stiffness",
    text: "Relieve tension, reduce discomfort, and improve daily mobility. EMSculpt NEO helps relax overworked muscles, release stiffness, and restore natural balance."
  },
  {
    title: "Post-Injury, Post-Surgery Recovery",
    text: "Safely rebuild strength and restore movement after a period of immobilisation. EMSculpt NEO supports muscle activation and circulation."
  },
  {
    title: "Active Older Adults",
    text: "Maintain independence and vitality. EMSculpt NEO strengthens key muscle groups for posture, stability, and balance."
  },
  {
    title: "Busy Professionals",
    text: "Counteract the effects of a sedentary lifestyle. Improve posture, relieve back and neck tension, and enhance muscle tone."
  },
  {
    title: "New or Experienced Mums",
    text: "Regain core strength and support recovery after childbirth. EMSculpt NEO gently rebuilds abdominal muscles."
  },
  {
    title: "Recreational Athletes",
    text: "Boost recovery, prevent injuries, and optimise performance with efficient muscle strengthening and endurance support."
  }
];

function TreatmentStatStrip({ stats }) {
  return (
    <div className="treatment-stat-strip">
      <div className="container">
        {stats.map((stat) => (
          <strong key={stat}>{stat}</strong>
        ))}
      </div>
    </div>
  );
}

function FaqContent({ faq }) {
  if (!faq.details) {
    return (
      <div className="treatment-faq-content">
        <p>{faq.a}</p>
      </div>
    );
  }

  return (
    <div className="treatment-faq-content">
      {faq.details.map((block, blockIndex) => {
        if (typeof block === "string") {
          return <p key={`${faq.q}-${blockIndex}`}>{block}</p>;
        }

        if (block.type === "list") {
          return (
            <ul key={`${faq.q}-${blockIndex}`}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        if (block.type === "ordered") {
          return (
            <ol key={`${faq.q}-${blockIndex}`}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          );
        }

        if (block.type === "section") {
          return (
            <div className="treatment-faq-subsection" key={`${faq.q}-${blockIndex}`}>
              <strong>{block.title}</strong>
              <ul>
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          );
        }

        return null;
      })}
    </div>
  );
}

function FaqRows({ faqs }) {
  return (
    <div className="treatment-faq-list">
      {faqs.map((faq, index) => (
        <details className="treatment-faq-row" key={faq.q}>
          <summary>
            <span>{String(index + 1).padStart(2, "0")}</span>
            <h3>{faq.q}</h3>
            <i aria-hidden="true" />
          </summary>
          <FaqContent faq={faq} />
        </details>
      ))}
    </div>
  );
}

function PillCloud({ items }) {
  return (
    <ul className="treatment-pill-cloud">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function RemainingTreatmentPage({ page }) {
  const isAesthetic = page.slug === "emsculpt-aesthetic";
  const isFunctional = page.slug === "emsculpt-functional";
  const isEmsella = page.slug === "emsella";
  const heroImage = treatmentHeroImages[page.slug];
  const { itemMotion } = useHeroTextMotion();

  return (
    <div className={`treatment-match-page treatment-match-${page.slug}`}>
      <MotionSection className="treatment-match-hero">
        <div className="container">
          <motion.h1 {...itemMotion(0)}>
            {page.title}
          </motion.h1>
          <div className="treatment-match-hero-grid">
            <MotionFigure className="treatment-match-hero-image">
              <img src={heroImage} alt={page.imageLabel} loading="eager" />
            </MotionFigure>
            <motion.div className="treatment-match-hero-copy" key={page.title}>
              <motion.h2 {...itemMotion(1)}>{page.subtitle}</motion.h2>
              <motion.p className="treatment-match-price" {...itemMotion(2)}>{page.price}</motion.p>
              <motion.p className="treatment-match-note" {...itemMotion(3)}>{page.note}</motion.p>
              <motion.div {...itemMotion(4)}>
                <ButtonLink>Reserve Your Session</ButtonLink>
              </motion.div>
              <motion.div className="treatment-match-intro" {...itemMotion(5)}>
                {page.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
        <TreatmentStatStrip stats={page.stats} />
      </MotionSection>

      {isAesthetic && (
        <>
          <MotionSection className="match-aesthetic-areas">
            <div className="container match-two-column">
              <div>
                <h2>{page.featureTitle}</h2>
                <p>
                  <strong>{page.featureText}</strong>
                </p>
                <p>Each 30-minute EMSCULPT Neo session delivers powerful fat reduction and muscle toning in the following areas:</p>
                <PillCloud items={page.features} />
                <ButtonLink>Book Your Consultation</ButtonLink>
              </div>
              <MotionFigure className="match-aesthetic-areas-image">
                <img src={aestheticAreasImage} alt="EMSculpt NEO treatment areas for women and men" loading="lazy" />
              </MotionFigure>
            </div>
          </MotionSection>
          <MotionSection className="match-how-section match-aesthetic-how-section">
            <div className="container match-aesthetic-how-grid">
              <h2>{page.sections[0].title}</h2>
              <MotionFigure className="match-video-frame match-aesthetic-video-frame">
                <iframe
                  title="EMSculpt NEO treatment video"
                  src={aestheticVideoSrc}
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </MotionFigure>
              <div>
                {page.sections[0].text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </MotionSection>
          <MotionSection className="match-power-section match-aesthetic-power-section">
            <div className="container">
              <article className="match-promo-card">
                <h2>{page.sections[1].title}</h2>
                {page.sections[1].text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <ButtonLink>Reserve Your Session</ButtonLink>
              </article>
              <MotionFigure className="match-aesthetic-power-image">
                <img src={aestheticPowerImage} alt="People celebrating EMSculpt NEO results" loading="lazy" />
              </MotionFigure>
            </div>
          </MotionSection>
        </>
      )}

      {isFunctional && (
        <>
          <MotionSection className="match-functional-cards">
            <div className="container">
              <div className="match-section-heading">
                <h2>{page.featureTitle}</h2>
                <p>{page.featureText}</p>
              </div>
              <div className="match-card-grid">
                {functionalCards.map((card) => (
                  <article key={card.title}>
                    <h3>{card.title}</h3>
                    <p>{card.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </MotionSection>
          <MotionSection className="match-clinical-section">
            <div className="container match-functional-clinical-grid">
              <div>
                <h2>{page.sections[0].title}</h2>
                {page.sections[0].text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <PillCloud items={page.sections[0].items} />
              </div>
              <MotionFigure className="match-functional-device-image">
                <img src={functionalDeviceImage} alt="EMSculpt NEO functional applicator treatment" loading="lazy" />
              </MotionFigure>
            </div>
          </MotionSection>
          <MotionSection
            className="match-power-section match-functional-power"
            style={{ "--functional-aging-bg": `url(${functionalAgingImage})` }}
          >
            <MotionFigure className="match-functional-aging-image" aria-hidden="true">
              <img src={functionalAgingImage} alt="" loading="lazy" />
            </MotionFigure>
            <div className="container">
              <article className="match-promo-card">
                <h2>{page.sections[1].title}</h2>
                {page.sections[1].text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <CheckList items={page.sections[1].items} />
                <ButtonLink>Reserve Your Session</ButtonLink>
              </article>
            </div>
          </MotionSection>
        </>
      )}

      {isEmsella && (
        <>
          <MotionSection className="match-emsella-cards">
            <div className="container">
              <div className="match-section-heading">
                <h2>{page.featureTitle}</h2>
                <p>{page.featureText}</p>
              </div>
              <div className="match-emsella-card-grid">
                {page.sections.slice(0, 2).map((section) => (
                  <article className="match-emsella-card" key={section.title}>
                    <h3>{section.title}</h3>
                    <p className="treatment-match-price">{section.text[0]}</p>
                    {section.text.slice(1).map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                    <span>{section.listTitle}</span>
                    <PillCloud items={section.items} />
                    <ButtonLink>Reserve Your Session</ButtonLink>
                  </article>
                ))}
              </div>
            </div>
          </MotionSection>
          <MotionSection className="match-emsella-kegel">
            <div className="container">
              <article className="match-promo-card">
                <h2>{page.sections[2].title}</h2>
                {page.sections[2].text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                <ButtonLink>Reserve Your Session</ButtonLink>
              </article>
            </div>
            <MotionFigure className="match-emsella-kegel-figure" aria-hidden="true">
              <img src={emsellaKegelImage} alt="" loading="lazy" />
            </MotionFigure>
          </MotionSection>
          <MotionSection className="match-emsella-how">
            <div className="container match-two-column">
              <MotionFigure className="match-video-frame">
                <video controls poster={emsellaVideoImage} preload="metadata">
                  <source src={emsellaVideoSrc} type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </MotionFigure>
              <div>
                <h2>{page.sections[3].title}</h2>
                {page.sections[3].text.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>
          </MotionSection>
        </>
      )}

      <MotionSection className="match-faq-section">
        <div className="container match-faq-grid">
          <div className="match-faq-intro">
            <h2>{page.faqTitle}</h2>
            <ButtonLink>Reserve Your Session</ButtonLink>
          </div>
          <FaqRows faqs={page.faqs} />
        </div>
      </MotionSection>

      {isFunctional && (
        <MotionSection className="match-how-section match-functional-how-video-section">
          <div className="container match-functional-how-grid">
            <h2>{page.sections[2].title}</h2>
            <MotionFigure className="match-video-frame match-functional-video-frame">
              <iframe
                title="EMSculpt NEO functional treatment video"
                src={functionalVideoSrc}
                loading="lazy"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </MotionFigure>
            <div>
              {page.sections[2].text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </MotionSection>
      )}

      {isAesthetic && page.results && <ResultsGrid items={page.results} />}
    </div>
  );
}

export function TreatmentPage({ page }) {
  const { itemMotion } = useHeroTextMotion();

  if (!page) return null;

  if (page.slug === "sofwave") {
    return <SofwavePage page={page} />;
  }

  if (["emsculpt-aesthetic", "emsculpt-functional", "emsella"].includes(page.slug)) {
    return <RemainingTreatmentPage page={page} />;
  }

  return (
    <>
      <MotionSection className="hero page-hero">
        <div className="container hero-grid">
          <motion.div className="hero-copy" key={page.title}>
            <motion.h1 {...itemMotion(0)}>{page.title}</motion.h1>
            <motion.h2 {...itemMotion(1)}>{page.subtitle}</motion.h2>
            <motion.p className="price hero-price" {...itemMotion(2)}>{page.price}</motion.p>
            <motion.p className="offer" {...itemMotion(3)}>{page.note}</motion.p>
            <motion.div {...itemMotion(4)}>
              <ButtonLink>Reserve Your Session</ButtonLink>
            </motion.div>
          </motion.div>
          <ImageFrame label={page.imageLabel} src={page.imageSrc} />
        </div>
      </MotionSection>

      <MotionSection className="section treatment-intro">
        <div className="container">
          <div className="copy-stack">
            {page.intro.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="stat-grid">
            {page.stats.map((stat) => (
              <strong key={stat}>{stat}</strong>
            ))}
          </div>
        </div>
      </MotionSection>

      <MotionSection className="section feature-section">
        <div className="container feature-grid">
          <div>
            <h2>{page.featureTitle}</h2>
            <p>{page.featureText}</p>
          </div>
          {page.features.length > 0 && (
            <ul className="pill-list">
              {page.features.map((feature) => (
                <li key={feature}>{feature}</li>
              ))}
            </ul>
          )}
        </div>
      </MotionSection>

      {page.packages && (
        <MotionSection className="section package-section">
          <div className="container">
            <div className="section-heading">
              <h2>How Sofwave™ Works</h2>
              <p>Tailored solutions for every area — from subtle refinement to full-face rejuvenation.</p>
            </div>
            <div className="package-grid">
              {page.packages.map((item) => (
                <article className="package-card" key={item.title}>
                  <h3>{item.title}</h3>
                  <p className="price">{item.price}</p>
                  <p>{item.text}</p>
                  <ul>
                    {item.items.map((area) => (
                      <li key={area}>{area}</li>
                    ))}
                  </ul>
                  <ButtonLink>Book now</ButtonLink>
                </article>
              ))}
            </div>
          </div>
        </MotionSection>
      )}

      {page.sections.map((section) => (
        <MotionSection className="section split-section" key={section.title}>
          <div className="container split-grid">
            <ImageFrame label={section.title} tone="cool" />
            <div>
              <h2>{section.title}</h2>
              {section.text.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.listTitle && <p className="offer">{section.listTitle}</p>}
              {section.items && (
                <ul className="pill-list compact">
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              <ButtonLink>Reserve Your Session</ButtonLink>
            </div>
          </div>
        </MotionSection>
      ))}

      <MotionSection className="section faq-section">
        <div className="container">
          <div className="section-heading">
            <h2>{page.faqTitle}</h2>
            <ButtonLink>Reserve Your Session</ButtonLink>
          </div>
          <div className="faq-list">
            {page.faqs.map((faq, index) => (
              <article key={faq.q} className="faq-item">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <div>
                  <h3>{faq.q}</h3>
                  <p>{faq.a}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </MotionSection>

      {page.results && <ResultsGrid items={page.results} />}
    </>
  );
}
