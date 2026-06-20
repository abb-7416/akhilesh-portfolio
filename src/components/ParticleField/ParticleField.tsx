"use client";

import { useEffect, useRef } from "react";
import { ParticleField as ParticleFieldEngine } from "./ParticleField.class";
import styles from "./ParticleField.module.css";

/**
 * Mounts a GPU-friendly Three.js particle system behind the hero content.
 * All Three.js setup/teardown lives in ParticleField.class.ts so this
 * component only owns the React mount lifecycle.
 */
export default function ParticleField() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let engine: ParticleFieldEngine | null = null;

    // Defer init slightly so layout has settled (avoids 0-size canvas)
    const initId = requestAnimationFrame(() => {
      engine = new ParticleFieldEngine(host, {
        particleCount: window.innerWidth < 720 ? 140 : 280,
        colors: ["#FF8C42", "#FFFFFF", "#3B82F6"],
      });
    });

    return () => {
      cancelAnimationFrame(initId);
      engine?.dispose();
    };
  }, []);

  return <div ref={hostRef} className={styles.canvasHost} aria-hidden="true" />;
}
