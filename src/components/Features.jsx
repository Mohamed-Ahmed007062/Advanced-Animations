"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export default function Features() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.to("#features-tag", {
      scrollTrigger: {
        trigger: "#features",
        start: "top 80%",
      },
      opacity: 1,
      y: 0,
      duration: 0.6,
    });

    gsap.from("#features-title", {
      scrollTrigger: {
        trigger: "#features",
        start: "top 80%",
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.2,
    });

    gsap.from("#features-desc", {
      scrollTrigger: {
        trigger: "#features",
        start: "top 80%",
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.3,
    });

    gsap.to(".feature-card", {
      scrollTrigger: {
        trigger: "#features-grid",
        start: "top 80%",
      },
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: {
        amount: 0.6,
        from: "start",
      },
      ease: "power3.out",
    });
  }, { scope: containerRef });

  return (
    <section className="features" id="features" aria-label="Animation features" ref={containerRef}>
      <div className="container">
        <div className="section-header" id="features-header">
          <span className="section-tag" id="features-tag">Capabilities</span>
          <h2 className="section-title" id="features-title">
            What Makes This <span className="text-gradient">Special</span>
          </h2>
          <p className="section-desc" id="features-desc">
            Every interaction is crafted with precision using GSAP's powerful animation engine.
          </p>
        </div>

        <div className="features__grid" id="features-grid">
          <div className="feature-card" id="feature-1" tabIndex="0">
            <div className="feature-card__icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/></svg>
            </div>
            <h3 className="feature-card__title">60fps Performance</h3>
            <p className="feature-card__desc">Hardware-accelerated transforms ensure silky-smooth animations even on complex sequences.</p>
            <div className="feature-card__shimmer" aria-hidden="true"></div>
          </div>

          <div className="feature-card" id="feature-2" tabIndex="0">
            <div className="feature-card__icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M2 12h20M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10A15.3 15.3 0 0112 2z"/></svg>
            </div>
            <h3 className="feature-card__title">Scroll Triggered</h3>
            <p className="feature-card__desc">Elements come alive as you scroll — pinned sections, parallax layers, and reveal animations.</p>
            <div className="feature-card__shimmer" aria-hidden="true"></div>
          </div>

          <div className="feature-card" id="feature-3" tabIndex="0">
            <div className="feature-card__icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg>
            </div>
            <h3 className="feature-card__title">Complex Timelines</h3>
            <p className="feature-card__desc">Orchestrate multi-step animation sequences with precise control over timing and easing.</p>
            <div className="feature-card__shimmer" aria-hidden="true"></div>
          </div>

          <div className="feature-card" id="feature-4" tabIndex="0">
            <div className="feature-card__icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 3h4a2 2 0 012 2v14a2 2 0 01-2 2h-4M10 17l5-5-5-5M13.8 12H3"/></svg>
            </div>
            <h3 className="feature-card__title">Hover & Magnetic</h3>
            <p className="feature-card__desc">Interactive cursor tracking, magnetic buttons, and smooth hover state transitions.</p>
            <div className="feature-card__shimmer" aria-hidden="true"></div>
          </div>

          <div className="feature-card" id="feature-5" tabIndex="0">
            <div className="feature-card__icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
            </div>
            <h3 className="feature-card__title">Accessibility First</h3>
            <p className="feature-card__desc">Respects prefers-reduced-motion, includes skip navigation, and maintains full keyboard access.</p>
            <div className="feature-card__shimmer" aria-hidden="true"></div>
          </div>

          <div className="feature-card" id="feature-6" tabIndex="0">
            <div className="feature-card__icon">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z"/></svg>
            </div>
            <h3 className="feature-card__title">Stagger Effects</h3>
            <p className="feature-card__desc">Beautiful wave-like stagger animations that bring groups of elements to life sequentially.</p>
            <div className="feature-card__shimmer" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
