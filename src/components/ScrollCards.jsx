"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export default function ScrollCards() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const miniGrid = document.getElementById("mini-grid");
    if (miniGrid && !miniGrid.hasChildNodes()) {
      for (let i = 0; i < 25; i++) {
        const cell = document.createElement("div");
        cell.classList.add("mini-grid__cell");
        miniGrid.appendChild(cell);
      }
    }

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.from("#cards-tag", {
      scrollTrigger: { trigger: "#scroll-cards", start: "top 80%" },
      opacity: 0,
      y: 20,
      duration: 0.6,
    });

    gsap.from("#cards-title", {
      scrollTrigger: { trigger: "#scroll-cards", start: "top 80%" },
      opacity: 0,
      y: 30,
      duration: 0.8,
      delay: 0.2,
    });

    document.querySelectorAll(".scroll-card").forEach((card, i) => {
      gsap.to(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 85%",
          toggleActions: "play none none reverse",
        },
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 0.9,
        delay: i * 0.1,
        ease: "power3.out",
      });
    });

    const morphShape = document.querySelector(".scroll-card__shape--morph");
    gsap.to(morphShape, {
      borderRadius: "70% 30% 30% 70% / 70% 70% 30% 30%",
      rotation: 180,
      duration: 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
    gsap.to(morphShape, {
      scale: 1.15,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });

    document.querySelectorAll(".wave-bar").forEach((bar, i) => {
      gsap.to(bar, {
        height: gsap.utils.random(30, 120),
        duration: gsap.utils.random(0.5, 1),
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: i * 0.1,
      });
    });

    gsap.to(".orbit-ring--1", { rotation: 360, duration: 4, repeat: -1, ease: "none" });
    gsap.to(".orbit-ring--2", { rotation: -360, duration: 6, repeat: -1, ease: "none" });
    gsap.to(".orbit-ring--3", { rotation: 360, duration: 8, repeat: -1, ease: "none" });

    ScrollTrigger.create({
      trigger: "#scroll-card-4",
      start: "top 80%",
      onEnter: () => {
        gsap.fromTo(
          ".mini-grid__cell",
          { opacity: 0, scale: 0 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.4,
            stagger: { amount: 0.8, grid: [5, 5], from: "center" },
            ease: "back.out(2)",
          }
        );
      },
      once: false,
    });

    document.querySelectorAll(".mini-grid__cell").forEach((cell, i) => {
      gsap.to(cell, {
        background: `hsla(${250 + i * 8}, 70%, 50%, 0.5)`,
        duration: 2,
        repeat: -1,
        yoyo: true,
        delay: i * 0.1,
        ease: "sine.inOut",
      });
    });
  }, { scope: containerRef });

  return (
    <section className="scroll-cards" id="scroll-cards" aria-label="Scroll-triggered gallery" ref={containerRef}>
      <div className="container">
        <div className="section-header" id="cards-header">
          <span className="section-tag" id="cards-tag">Gallery</span>
          <h2 className="section-title" id="cards-title">
            Scroll to <span className="text-gradient">Discover</span>
          </h2>
        </div>
        <div className="scroll-cards__grid" id="scroll-cards-grid">
          <div className="scroll-card" id="scroll-card-1">
            <div className="scroll-card__visual">
              <div className="scroll-card__shape scroll-card__shape--morph"></div>
            </div>
            <div className="scroll-card__info">
              <span className="scroll-card__number">01</span>
              <h3 className="scroll-card__title">Morphing Shapes</h3>
              <p className="scroll-card__desc">SVG path morphing creates organic transitions between complex geometric forms.</p>
            </div>
          </div>
          <div className="scroll-card" id="scroll-card-2">
            <div className="scroll-card__visual">
              <div className="scroll-card__shape scroll-card__shape--wave">
                {[...Array(8)].map((_, i) => <div key={i} className="wave-bar" aria-hidden="true"></div>)}
              </div>
            </div>
            <div className="scroll-card__info">
              <span className="scroll-card__number">02</span>
              <h3 className="scroll-card__title">Audio Visualizer</h3>
              <p className="scroll-card__desc">Rhythmic bar animations that simulate audio waveform visualization.</p>
            </div>
          </div>
          <div className="scroll-card" id="scroll-card-3">
            <div className="scroll-card__visual">
              <div className="scroll-card__shape scroll-card__shape--orbit">
                <div className="orbit-center" aria-hidden="true"></div>
                <div className="orbit-ring orbit-ring--1" aria-hidden="true"><div className="orbit-dot"></div></div>
                <div className="orbit-ring orbit-ring--2" aria-hidden="true"><div className="orbit-dot"></div></div>
                <div className="orbit-ring orbit-ring--3" aria-hidden="true"><div className="orbit-dot"></div></div>
              </div>
            </div>
            <div className="scroll-card__info">
              <span className="scroll-card__number">03</span>
              <h3 className="scroll-card__title">Orbital Motion</h3>
              <p className="scroll-card__desc">Multi-layered orbital animations demonstrating nested rotation timelines.</p>
            </div>
          </div>
          <div className="scroll-card" id="scroll-card-4">
            <div className="scroll-card__visual">
              <div className="scroll-card__shape scroll-card__shape--grid">
                <div className="mini-grid" id="mini-grid" aria-hidden="true"></div>
              </div>
            </div>
            <div className="scroll-card__info">
              <span className="scroll-card__number">04</span>
              <h3 className="scroll-card__title">Grid Cascade</h3>
              <p className="scroll-card__desc">Staggered grid animations that cascade across elements in mesmerizing patterns.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
