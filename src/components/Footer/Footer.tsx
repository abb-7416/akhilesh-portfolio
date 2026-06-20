import { profile } from "@/data/content";
import { LinkedinIcon, GithubIcon, MailIcon } from "@/components/shared/Icons";
import styles from "./Footer.module.css";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.row}>
          <span className={styles.brand}>Kakarla Akhilesh</span>

          <div className={styles.socials}>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="LinkedIn"
            >
              <LinkedinIcon />
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.socialLink}
              aria-label="GitHub"
            >
              <GithubIcon />
            </a>
            <a href={`mailto:${profile.email}`} className={styles.socialLink} aria-label="Email">
              <MailIcon />
            </a>
          </div>

          <span className={styles.meta}>
            © {year} Kakarla Akhilesh · Built with Next.js, Three.js &amp; GSAP
          </span>
        </div>
      </div>
    </footer>
  );
}
