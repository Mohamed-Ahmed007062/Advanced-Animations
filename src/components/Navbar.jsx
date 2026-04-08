"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export default function Navbar() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // Reveal Nav
    const nav = document.getElementById("main-nav");
    gsap.to(nav, {
      opacity: 1,
      duration: 1,
      delay: 0.5,
      ease: "power2.out",
    });

    // Nav background on scroll
    ScrollTrigger.create({
      start: "top -100",
      onUpdate: (self) => {
        if (self.direction === 1) {
          nav.style.background = "rgba(10, 10, 15, 0.9)";
        } else {
          nav.style.background = "rgba(10, 10, 15, 0.7)";
        }
      },
    });

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  const toggleReducedMotion = () => {
    const val = !reducedMotion;
    setReducedMotion(val);
    if (val) {
      gsap.globalTimeline.pause();
      document.querySelectorAll(".particle").forEach((p) => p.remove());
    } else {
      gsap.globalTimeline.resume();
    }
  };

  return (
    <nav className="nav" id="main-nav" role="navigation" aria-label="Main navigation">
      <div className="nav__logo" id="nav-logo">
        <span className="nav__logo-icon">◆</span>
        <span className="nav__logo-text">MOTION</span>
      </div>
      <ul className="nav__links" id="nav-links">
        <li><a href="#hero" className="nav__link" id="nav-hero">Home</a></li>
        <li><a href="#features" className="nav__link" id="nav-features">Features</a></li>
        <li><a href="#scroll-cards" className="nav__link" id="nav-cards">Gallery</a></li>
        <li><a href="#playground" className="nav__link" id="nav-playground">Playground</a></li>
        <li><a href="#timeline" className="nav__link" id="nav-timeline">Timeline</a></li>
      </ul>
      <button
        className={`nav__toggle ${reducedMotion ? "reduced" : ""}`}
        id="nav-toggle"
        aria-label="Toggle reduced motion"
        title="Toggle reduced motion"
        onClick={toggleReducedMotion}
      >
        <span className="nav__toggle-icon">⚡</span>
      </button>
    </nav>
  );
}
