"use client";

import { experience } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Experience.module.css";

export default function Experience() {
  const revealRef = useScrollReveal<HTMLDivElement>(".exp-item", { y: 24, stagger: 0.12 });

  return (
    <section id="experience" className={`${styles.experience} section-pad`}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">EXPERIENCE</span>
          <h2 className="section-heading">Where the work happened</h2>
        </div>

        <div ref={revealRef} className={styles.timeline}>
          <span className={styles.spine} aria-hidden="true" />
          {experience.map((item) => (
            <article key={item.id} className={`${styles.item} exp-item`}>
              <span className={styles.node} aria-hidden="true" />
              <div className={styles.itemTop}>
                <h3 className={styles.role}>{item.role}</h3>
                <span className={styles.period}>{item.period}</span>
              </div>
              <span className={styles.company}>{item.company}</span>
              <p className={styles.summary}>{item.summary}</p>
              <ul className={styles.points}>
                {item.points.map((point, i) => (
                  <li key={i} className={styles.point}>
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
