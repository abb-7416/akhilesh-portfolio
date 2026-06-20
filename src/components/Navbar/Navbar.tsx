"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/data/content";
import styles from "./Navbar.module.css";

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawerOpen]);

  return (
    <>
      <header className={styles.navbar} data-scrolled={scrolled ? "true" : "false"}>
        <a href="#home" className={styles.brand}>
          <span className={styles.brandDot} aria-hidden="true" />
          KAKARLA AKHILESH
        </a>

        <nav className={styles.links} aria-label="Primary">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className={styles.link}>
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className={styles.navCta}>
          Let&apos;s Talk
        </a>

        <button
          type="button"
          className={styles.menuBtn}
          onClick={() => setDrawerOpen(true)}
          aria-label="Open menu"
        >
          <MenuIcon />
        </button>
      </header>

      <div className={styles.drawer} data-open={drawerOpen ? "true" : "false"} aria-hidden={!drawerOpen}>
        <button
          type="button"
          className={styles.drawerClose}
          onClick={() => setDrawerOpen(false)}
          aria-label="Close menu"
        >
          <CloseIcon />
        </button>

        <nav className={styles.drawerLinks} aria-label="Mobile">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={styles.drawerLink}
              onClick={() => setDrawerOpen(false)}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a href="#contact" className={styles.drawerCta} onClick={() => setDrawerOpen(false)}>
          Let&apos;s Talk
        </a>
      </div>
    </>
  );
}
