"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import ParticleField from "@/components/ParticleField";
import { getGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { profile } from "@/data/content";
import { PlayIcon, PauseIcon, MuteIcon, UnmuteIcon } from "@/components/shared/MediaIcons";
import styles from "./Hero.module.css";

const VIDEO_SRC = "/video/hero-talking.mp4";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const fgVideoRef = useRef<HTMLVideoElement>(null);
  const bgVideoRef = useRef<HTMLVideoElement>(null);

  const taglineRef = useRef<HTMLParagraphElement>(null);
  const nameLine1Ref = useRef<HTMLSpanElement>(null);
  const nameLine2Ref = useRef<HTMLSpanElement>(null);
  const roleRef = useRef<HTMLDivElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  const [videoReady, setVideoReady] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [introDone, setIntroDone] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [showTapForSound, setShowTapForSound] = useState(true);

  const reducedMotion = useReducedMotion();

  // ---- Video readiness ----
  const handleCanPlay = useCallback(() => {
    setVideoReady(true);
  }, []);

  const handleVideoError = useCallback(() => {
    setVideoFailed(true);
    setVideoReady(true);
  }, []);

  // Safety net: never let the intro hang forever waiting on the video —
  // reveal the page regardless after a short ceiling.
  useEffect(() => {
    const failsafe = setTimeout(() => setVideoReady(true), 3500);
    return () => clearTimeout(failsafe);
  }, []);

  // ---- Entrance animation, gated on video readiness ----
  useEffect(() => {
    if (!videoReady) return;
    const gsap = getGsap();

    const tl = gsap.timeline({
      delay: 0.15,
      onComplete: () => setIntroDone(true),
    });

    const allTargets = [
      taglineRef.current,
      nameLine1Ref.current,
      nameLine2Ref.current,
      roleRef.current,
      descRef.current,
      ctaRef.current,
      scrollCueRef.current,
    ];

    if (reducedMotion) {
      // Still run through the timeline (duration 0) so onComplete fires
      // naturally instead of calling setState directly in the effect body.
      tl.set(allTargets, { opacity: 1, y: 0 });
      return () => {
        tl.kill();
      };
    }

    tl.to(taglineRef.current, { opacity: 1, duration: 0.6, ease: "power2.out" })
      .to(
        nameLine1Ref.current,
        { y: "0%", duration: 1.1, ease: "power4.out" },
        "-=0.2"
      )
      .to(
        nameLine2Ref.current,
        { y: "0%", duration: 1.1, ease: "power4.out" },
        "-=0.85"
      )
      .to(roleRef.current, { opacity: 1, duration: 0.7, ease: "power2.out" }, "-=0.5")
      .to(descRef.current, { opacity: 1, duration: 0.7, ease: "power2.out" }, "-=0.4")
      .to(ctaRef.current, { opacity: 1, duration: 0.7, ease: "power2.out" }, "-=0.4")
      .to(scrollCueRef.current, { opacity: 1, duration: 0.6, ease: "power2.out" }, "-=0.3");

    return () => {
      tl.kill();
    };
  }, [videoReady, reducedMotion]);

  // ---- Play / Pause ----
  const togglePlay = useCallback(() => {
    const fg = fgVideoRef.current;
    const bg = bgVideoRef.current;
    if (!fg || !bg) return;

    if (isPlaying) {
      fg.pause();
      bg.pause();
      setIsPlaying(false);
    } else {
      fg.play().catch(() => {});
      bg.play().catch(() => {});
      setIsPlaying(true);
    }
  }, [isPlaying]);

  // ---- Mute / Unmute ----
  const toggleMute = useCallback(() => {
    const fg = fgVideoRef.current;
    if (!fg) return;
    const nextMuted = !fg.muted;
    fg.muted = nextMuted;
    setIsMuted(nextMuted);
    setShowTapForSound(false);
  }, []);

  // Keep background video muted always (it's a blurred ambient layer)
  useEffect(() => {
    if (bgVideoRef.current) bgVideoRef.current.muted = true;
  }, []);

  return (
    <section ref={sectionRef} className={styles.hero} id="home" aria-label="Introduction">
      {/* ---- Loading sweep ---- */}
      <div className={styles.loadSweep} data-hidden={videoReady ? "true" : "false"} aria-hidden="true">
        <span className={styles.loadLabel}>Loading signal</span>
        <div className={styles.loadTrack} />
      </div>

      {/* ---- Video layers ---- */}
      <div className={`${styles.videoLayer} ${videoReady ? styles.videoReady : ""}`}>
        {videoFailed && <div className={styles.fallbackGradient} aria-hidden="true" />}
        <video
          ref={bgVideoRef}
          className={styles.bgVideo}
          src={VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          onError={handleVideoError}
          aria-hidden="true"
          tabIndex={-1}
        />
        <div className={styles.fgVideoWrap}>
          <video
            ref={fgVideoRef}
            className={styles.fgVideo}
            src={VIDEO_SRC}
            autoPlay
            loop
            muted
            playsInline
            onCanPlay={handleCanPlay}
            onLoadedData={handleCanPlay}
            onError={handleVideoError}
            aria-label={`${profile.name} introducing himself on video`}
          />
        </div>
      </div>

      {/* ---- Gradient + grain ---- */}
      <div className={styles.gradientOverlay} aria-hidden="true" />
      <div className={styles.filmGrain} aria-hidden="true" />

      {/* ---- Three.js particle layer ---- */}
      {introDone && <ParticleField />}

      {/* ---- Content ---- */}
      <div className={styles.content}>
        <p ref={taglineRef} className={`${styles.tagline} eyebrow`}>
          {profile.tagline}
        </p>

        <h1 className={styles.nameBlock}>
          <span className={styles.nameLine}>
            <span ref={nameLine1Ref} className={styles.nameLineInner}>
              {profile.firstName}
            </span>
          </span>
          <span className={`${styles.nameLine} ${styles.accent}`}>
            <span ref={nameLine2Ref} className={styles.nameLineInner}>
              {profile.lastName}
            </span>
          </span>
        </h1>

        <div ref={roleRef} className={styles.roleBlock}>
          <span className={styles.roleHeadline}>{profile.role}</span>
          <span className={styles.roleSub}>{profile.roleSecondary}</span>
        </div>

        <p ref={descRef} className={styles.description}>
          {profile.description}
        </p>

        <div ref={ctaRef} className={styles.ctaRow}>
          <a href="#projects" className={styles.ctaPrimary}>
            View Projects
          </a>
          <a href="/resume/Kakarla-Akhilesh-Resume.pdf" download className={styles.ctaSecondary}>
            Download Resume
          </a>
          <a href="#contact" className={styles.ctaGhost}>
            Contact Me
          </a>
        </div>
      </div>

      {/* ---- Tap for sound ---- */}
      {!videoFailed && (
        <button
          type="button"
          className={styles.tapForSound}
          data-hidden={showTapForSound ? "false" : "true"}
          onClick={toggleMute}
          aria-label="Tap to enable sound"
        >
          <span className={styles.tapForSoundDot} aria-hidden="true" />
          Tap for sound
        </button>
      )}

      {/* ---- Media controls ---- */}
      {!videoFailed && (
        <div className={styles.mediaControls}>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={togglePlay}
            aria-label={isPlaying ? "Pause video" : "Play video"}
          >
            {isPlaying ? <PauseIcon /> : <PlayIcon />}
          </button>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={toggleMute}
            aria-label={isMuted ? "Unmute video" : "Mute video"}
          >
            {isMuted ? <MuteIcon /> : <UnmuteIcon />}
          </button>
        </div>
      )}

      {/* ---- Scroll cue ---- */}
      <div ref={scrollCueRef} className={styles.scrollCue} aria-hidden="true">
        <span className={styles.scrollLine} />
        Scroll
      </div>
    </section>
  );
}
