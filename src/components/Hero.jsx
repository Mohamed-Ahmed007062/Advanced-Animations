"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function Hero() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      gsap.set(".hero__badge, .hero__title-word, .hero__subtitle, .hero__cta, .hero__scroll", { opacity: 1, y: 0 });
      return;
    }

    const heroTl = gsap.timeline({ delay: 0.8 });

    heroTl.to("#hero-badge", {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
    });

    heroTl.to(
      ".hero__title-word",
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power4.out",
      },
      "-=0.4"
    );

    heroTl.to(
      "#hero-subtitle",
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.5"
    );

    heroTl.to(
      "#hero-cta",
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: "power3.out",
      },
      "-=0.5"
    );

    heroTl.to(
      "#hero-scroll",
      {
        opacity: 1,
        duration: 1,
        ease: "power2.out",
      },
      "-=0.3"
    );

    // Orbs
    gsap.to("#hero-orb-1", { x: 30, y: -20, duration: 6, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to("#hero-orb-2", { x: -25, y: 25, duration: 8, repeat: -1, yoyo: true, ease: "sine.inOut" });
    gsap.to("#hero-orb-3", { x: 20, y: -30, scale: 1.1, duration: 7, repeat: -1, yoyo: true, ease: "sine.inOut" });

    // Particles
    const container = document.getElementById("hero-particles");
    const count = 25;
    for (let i = 0; i < count; i++) {
      const particle = document.createElement("div");
      particle.classList.add("particle");
      const size = gsap.utils.random(2, 6);
      const hue = gsap.utils.random(240, 320);

      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.background = `hsla(${hue}, 70%, 60%, 0.4)`;
      particle.style.left = `${gsap.utils.random(0, 100)}%`;
      particle.style.top = `${gsap.utils.random(0, 100)}%`;

      container.appendChild(particle);

      gsap.to(particle, {
        y: gsap.utils.random(-80, 80),
        x: gsap.utils.random(-40, 40),
        opacity: gsap.utils.random(0.1, 0.6),
        duration: gsap.utils.random(4, 10),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: gsap.utils.random(0, 3),
      });
    }

    return () => {
      heroTl.kill();
    };
  }, { scope: containerRef });

  return (
    <section className="hero" id="hero" aria-label="Hero introduction" ref={containerRef}>
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" id="hero-grid"></div>
        <div className="hero__orb hero__orb--1" id="hero-orb-1"></div>
        <div className="hero__orb hero__orb--2" id="hero-orb-2"></div>
        <div className="hero__orb hero__orb--3" id="hero-orb-3"></div>
      </div>

      <div className="hero__content" id="hero-content">
        <div className="hero__badge" id="hero-badge">
          <span className="hero__badge-dot"></span>
          Advanced Animation Showcase
        </div>
        <h1 className="hero__title" id="hero-title">
          <span className="hero__title-line" id="hero-line-1">
            <span className="hero__title-word">Bringing</span>
            <span className="hero__title-word">Ideas</span>
          </span>
          <span className="hero__title-line" id="hero-line-2">
            <span className="hero__title-word hero__title-word--gradient">To Life</span>
            <span className="hero__title-word">With</span>
          </span>
          <span className="hero__title-line" id="hero-line-3">
            <span className="hero__title-word hero__title-word--outline">MOTION</span>
          </span>
        </h1>
        <p className="hero__subtitle" id="hero-subtitle">
          Explore the power of GSAP — scroll-triggered sequences, complex timelines, magnetic interactions, and buttery-smooth 60fps animations.
        </p>
        <div className="hero__cta" id="hero-cta">
          <a href="#features" className="btn btn--primary" id="cta-explore">
            <span>Explore</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M7 17L17 7M17 7H7M17 7V17"/></svg>
          </a>
          <a href="#playground" className="btn btn--ghost" id="cta-interact">
            <span>Interactive Demo</span>
          </a>
        </div>
      </div>

      <div className="hero__scroll" id="hero-scroll" aria-hidden="true">
        <div className="hero__scroll-line"></div>
        <span>Scroll</span>
      </div>

      {/* Floating Particles */}
      <div className="hero__particles" id="hero-particles" aria-hidden="true"></div>
    </section>
  );
}
