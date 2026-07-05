import React from "react";
import { MotionCard, MotionSection, StaggerGrid } from "../components/motion/MotionPrimitives.jsx";
import { contact, legalPages } from "../data/siteData.js";

export function LegalPage({ slug, title }) {
  const page = legalPages[slug] || { title, intro: "" };

  return (
    <main className="legal-page">
      <MotionSection className="legal-hero">
        <div className="container">
          <h1>{page.title}</h1>
          {page.intro && <p>{page.intro}</p>}
        </div>
      </MotionSection>

      <MotionSection className="legal-content-section">
        <StaggerGrid className="container legal-content">
          {page.sections?.map((section, index) => (
            <MotionCard className="legal-card" key={`${section.title || "section"}-${index}`}>
              {section.title && <h2>{section.title}</h2>}
              {section.text && <p>{section.text}</p>}
              {section.items && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </MotionCard>
          ))}

          {page.outro && (
            <p className="legal-outro">
              {page.showContactEmail ? (
                <>
                  {page.outro}{" "}
                  <a href={contact.emailHref}>{contact.email}</a>
                </>
              ) : (
                page.outro
              )}
            </p>
          )}
        </StaggerGrid>
      </MotionSection>
    </main>
  );
}
