"use client";

import { certifications } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Certifications.module.css";

function CertIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 2.5 14.8 7l5 1-3.6 3.5.9 4.9L12 14.1 7.9 16.4l.9-4.9L5.2 8l5-1L12 2.5z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function Certifications() {
  const revealRef = useScrollReveal<HTMLDivElement>(".cert-item", { y: 18, stagger: 0.08 });

  return (
    <section id="certifications" className={`${styles.certifications} section-pad`}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">CERTIFICATIONS</span>
          <h2 className="section-heading">Verified, not just claimed</h2>
        </div>

        <div ref={revealRef} className={styles.list}>
          {certifications.map((cert) => (
            <div key={cert.id} className={`${styles.item} cert-item`}>
              <span className={styles.badge}>
                <CertIcon />
              </span>
              <div className={styles.text}>
                <span className={styles.title}>{cert.title}</span>
                <span className={styles.issuer}>{cert.issuer}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
