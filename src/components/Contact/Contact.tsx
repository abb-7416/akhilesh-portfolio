"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/data/content";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { LinkedinIcon, GithubIcon, MailIcon, MapPinIcon } from "@/components/shared/Icons";
import styles from "./Contact.module.css";

type FormState = {
  name: string;
  email: string;
  message: string;
};

type FormErrors = Partial<FormState>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const revealRef = useScrollReveal<HTMLDivElement>(".contact-reveal", { y: 26 });

  const [form, setForm] = useState<FormState>({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "sent">("idle");

  function validate(values: FormState): FormErrors {
    const next: FormErrors = {};
    if (!values.name.trim()) next.name = "Please add your name.";
    if (!values.email.trim()) {
      next.email = "Please add an email address.";
    } else if (!EMAIL_RE.test(values.email)) {
      next.email = "That email doesn't look right.";
    }
    if (!values.message.trim()) next.message = "Tell me a little about your project.";
    return next;
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus("sent");
  }

  return (
    <section id="contact" className={`${styles.contact} section-pad`}>
      <div className="container">
        <div ref={revealRef} className={styles.grid}>
          <div className={`${styles.left} contact-reveal`}>
            <span className="eyebrow">CONTACT</span>
            <h2 className={`section-heading ${styles.heading}`}>Let&apos;s build something with the data.</h2>
            <p className={styles.lead}>
              Open to data analyst roles, AI/ML collaborations, and interesting problems involving
              messy datasets. Reach out directly or use the form.
            </p>

            <div className={styles.infoList}>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.infoItem}
                data-link="true"
              >
                <span className={styles.infoIcon}>
                  <LinkedinIcon />
                </span>
                <span className={styles.infoText}>
                  <span className={styles.infoLabel}>LinkedIn</span>
                  <span className={styles.infoValue}>Kakarla Akhilesh</span>
                </span>
              </a>

              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.infoItem}
                data-link="true"
              >
                <span className={styles.infoIcon}>
                  <GithubIcon />
                </span>
                <span className={styles.infoText}>
                  <span className={styles.infoLabel}>GitHub</span>
                  <span className={styles.infoValue}>kakarla-akhilesh</span>
                </span>
              </a>

              <a href={`mailto:${profile.email}`} className={styles.infoItem} data-link="true">
                <span className={styles.infoIcon}>
                  <MailIcon />
                </span>
                <span className={styles.infoText}>
                  <span className={styles.infoLabel}>Email</span>
                  <span className={styles.infoValue}>{profile.email}</span>
                </span>
              </a>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <MapPinIcon />
                </span>
                <span className={styles.infoText}>
                  <span className={styles.infoLabel}>Location</span>
                  <span className={styles.infoValue}>{profile.location}</span>
                </span>
              </div>
            </div>
          </div>

          <form
            className={`${styles.form} contact-reveal`}
            onSubmit={handleSubmit}
            noValidate
          >
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  className={styles.input}
                  placeholder="Your name"
                  value={form.name}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  aria-invalid={!!errors.name}
                />
                {errors.name && <span className={styles.errorText}>{errors.name}</span>}
              </div>

              <div className={styles.field}>
                <label className={styles.fieldLabel} htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  className={styles.input}
                  placeholder="you@company.com"
                  value={form.email}
                  onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
                  aria-invalid={!!errors.email}
                />
                {errors.email && <span className={styles.errorText}>{errors.email}</span>}
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.fieldLabel} htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                className={styles.textarea}
                placeholder="What are you working on?"
                value={form.message}
                onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
                aria-invalid={!!errors.message}
              />
              {errors.message && <span className={styles.errorText}>{errors.message}</span>}
            </div>

            <button type="submit" className={styles.submitBtn}>
              Send Message
            </button>

            {status === "sent" && (
              <span className={styles.statusText}>
                Opening your email client to send this along.
              </span>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
