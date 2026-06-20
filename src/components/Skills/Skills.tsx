"use client";

import { skills, type Skill } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import styles from "./Skills.module.css";

const CATEGORY_ORDER: Skill["category"][] = ["Languages", "Analytics", "ML & AI", "Engineering"];
const CATEGORY_TONE: Record<Skill["category"], "orange" | "blue"> = {
  Languages: "orange",
  Analytics: "blue",
  "ML & AI": "orange",
  Engineering: "blue",
};

export default function Skills() {
  const revealRef = useScrollReveal<HTMLDivElement>(".skill-chip", {
    y: 16,
    duration: 0.5,
    stagger: 0.035,
  });

  const grouped = CATEGORY_ORDER.map((category) => ({
    category,
    items: skills.filter((s) => s.category === category),
  })).filter((g) => g.items.length > 0);

  return (
    <section id="skills" className={`${styles.skills} section-pad`}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">CAPABILITIES</span>
          <h2 className="section-heading">Tools of the trade</h2>
        </div>

        <div ref={revealRef} className={styles.groups}>
          {grouped.map((group) => (
            <div key={group.category} className={styles.group}>
              <span className={styles.groupLabel}>{group.category}</span>
              <div className={styles.chipRow}>
                {group.items.map((skill) => (
                  <span
                    key={skill.name}
                    className={`${styles.chip} skill-chip`}
                    data-tone={CATEGORY_TONE[group.category]}
                  >
                    <span className={styles.chipDot} aria-hidden="true" />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
