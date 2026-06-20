"use client";

import { aboutCopy } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./About.module.css";

export default function About() {
  const revealRef = useScrollReveal<HTMLDivElement>(".reveal-item", { y: 28 });

  return (
    <section id="about" className={`${styles.about} section-pad`}>
      <div className="container">
        <div className="signal-trace" style={{ marginBottom: "var(--space-6)" }} />

        <div ref={revealRef} className={styles.grid}>
          <div className={`${styles.intro} reveal-item`}>
            <span className="eyebrow">{aboutCopy.eyebrow}</span>
            <h2 className={`section-heading ${styles.heading}`}>{aboutCopy.heading}</h2>

            <div className={styles.body}>
              {aboutCopy.paragraphs.map((p, i) => (
                <p key={i} className={styles.paragraph}>
                  {p}
                </p>
              ))}
            </div>
          </div>

          <div className={`${styles.highlights} reveal-item`}>
            {aboutCopy.highlights.map((h) => (
              <div key={h.label} className={styles.highlightCard}>
                <span className={styles.highlightLabel}>{h.label}</span>
                <span className={styles.highlightValue}>{h.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
