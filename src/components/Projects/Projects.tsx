"use client";

import Image from "next/image";
import { projects } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { GithubIcon, ExternalLinkIcon } from "@/components/shared/Icons";
import styles from "./Projects.module.css";

export default function Projects() {
  const revealRef = useScrollReveal<HTMLDivElement>(".project-card", { y: 30, stagger: 0.1 });

  return (
    <section id="projects" className={`${styles.projects} section-pad`}>
      <div className="container">
        <div className={styles.header}>
          <span className="eyebrow">PROJECTS</span>
          <h2 className="section-heading">Selected work</h2>
        </div>

        <div ref={revealRef} className={styles.grid}>
          {projects.map((project) => (
            <article key={project.id} className={`${styles.card} project-card`}>
              <div className={styles.imageWrap}>
                <Image
                  src={project.image}
                  alt={`${project.title} cover artwork`}
                  fill
                  className={styles.image}
                  sizes="(max-width: 720px) 100vw, (max-width: 1180px) 50vw, 33vw"
                />
                <div className={styles.imageFade} aria-hidden="true" />
              </div>

              <div className={styles.body}>
                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.description}>{project.description}</p>

                <div className={styles.stack}>
                  {project.stack.map((tech) => (
                    <span key={tech} className={styles.stackTag}>
                      {tech}
                    </span>
                  ))}
                </div>

                <div className={styles.actions}>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.actionBtn}
                    data-variant="github"
                  >
                    <GithubIcon />
                    GitHub
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.actionBtn}
                    data-variant="demo"
                  >
                    <ExternalLinkIcon />
                    Live Demo
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
