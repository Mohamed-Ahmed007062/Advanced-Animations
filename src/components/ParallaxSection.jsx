"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export default function ParallaxSection() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      gsap.set(".parallax__word, #parallax-desc", { opacity: 1, y: 0 });
      return;
    }

    gsap.set(".parallax__word", { y: 60, rotation: 5, opacity: 0 });
    gsap.set("#parallax-desc", { y: 30, opacity: 0 });

    gsap.to("#parallax-back", {
      scrollTrigger: { trigger: "#parallax", start: "top bottom", end: "bottom top", scrub: 1 },
      y: -100,
    });

    gsap.to("#parallax-mid", {
      scrollTrigger: { trigger: "#parallax", start: "top bottom", end: "bottom top", scrub: 1 },
      y: -50,
    });

    document.querySelectorAll(".parallax__shape").forEach((shape, i) => {
      gsap.to(shape, {
        scrollTrigger: { trigger: "#parallax", start: "top bottom", end: "bottom top", scrub: 1 + i * 0.3 },
        y: gsap.utils.random(-80, 80),
        x: gsap.utils.random(-40, 40),
        rotation: gsap.utils.random(-30, 30),
      });
    });

    gsap.to(".parallax__word", {
      scrollTrigger: { trigger: "#parallax", start: "top 70%" },
      opacity: 1, y: 0, rotation: 0, duration: 0.9, stagger: 0.15, ease: "power4.out",
    });

    gsap.to("#parallax-desc", {
      scrollTrigger: { trigger: "#parallax", start: "top 60%" },
      opacity: 1, y: 0, duration: 0.8, delay: 0.5, ease: "power3.out",
    });

  }, { scope: containerRef });

  return (
    <section className="parallax" id="parallax" aria-label="Parallax scrolling" ref={containerRef}>
      <div className="parallax__layer parallax__layer--back" id="parallax-back" aria-hidden="true">
        <div className="parallax__shape parallax__shape--1"></div>
        <div className="parallax__shape parallax__shape--2"></div>
        <div className="parallax__shape parallax__shape--3"></div>
        <div className="parallax__shape parallax__shape--4"></div>
        <div className="parallax__shape parallax__shape--5"></div>
      </div>
      <div className="parallax__layer parallax__layer--mid" id="parallax-mid" aria-hidden="true">
        <div className="parallax__shape parallax__shape--6"></div>
        <div className="parallax__shape parallax__shape--7"></div>
      </div>
      <div className="parallax__content" id="parallax-content">
        <h2 className="parallax__title" id="parallax-title">
          <span className="parallax__word">Depth</span>
          <span className="parallax__word">&amp;</span>
          <span className="parallax__word">Dimension</span>
        </h2>
        <p className="parallax__desc" id="parallax-desc">
          Multi-layered parallax scrolling creates a sense of depth, with elements moving at different speeds to simulate a 3D environment.
        </p>
      </div>
    </section>
  );
}
