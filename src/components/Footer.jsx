"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export default function Footer() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.from(".footer__content > *", {
      scrollTrigger: {
        trigger: "#footer",
        start: "top 90%",
      },
      opacity: 0,
      y: 30,
      duration: 0.8,
      stagger: 0.15,
      ease: "power3.out",
    });
  }, { scope: containerRef });

  return (
    <footer className="footer" id="footer" role="contentinfo" ref={containerRef}>
      <div className="container">
        <div className="footer__content" id="footer-content">
          <div className="footer__brand">
            <span className="footer__logo">◆ MOTION</span>
            <p className="footer__text">Built with GSAP &amp; ScrollTrigger. An advanced animations showcase demonstrating performant, accessible, and interactive web animations.</p>
          </div>
          <div className="footer__tech">
            <h3 className="footer__heading">Technologies</h3>
            <ul className="footer__list">
              <li>Next.js 15</li>
              <li>Tailwind CSS</li>
              <li>GSAP &amp; @gsap/react</li>
              <li>ScrollTrigger</li>
            </ul>
          </div>
          <div className="footer__a11y">
            <h3 className="footer__heading">Accessibility</h3>
            <ul className="footer__list">
              <li>prefers-reduced-motion</li>
              <li>Keyboard navigation</li>
              <li>ARIA attributes</li>
              <li>Skip navigation</li>
            </ul>
          </div>
        </div>
        <div className="footer__bottom">
          <p>&copy; 2026 MOTION Showcase. Codveda Level 3 — Task 3. Migrated to Next.js by Antigravity.</p>
        </div>
      </div>
    </footer>
  );
}
