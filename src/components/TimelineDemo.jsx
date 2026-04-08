"use client";

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export default function TimelineDemo() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.from("#timeline-tag", { scrollTrigger: { trigger: "#timeline", start: "top 80%" }, opacity: 0, y: 20, duration: 0.6 });
    gsap.from("#timeline-title", { scrollTrigger: { trigger: "#timeline", start: "top 80%" }, opacity: 0, y: 30, duration: 0.8, delay: 0.2 });
    gsap.from("#timeline-desc", { scrollTrigger: { trigger: "#timeline", start: "top 80%" }, opacity: 0, y: 30, duration: 0.8, delay: 0.3 });
    gsap.to(".timeline-demo", { scrollTrigger: { trigger: ".timeline-demo", start: "top 85%" }, opacity: 1, y: 0, duration: 0.8, ease: "power3.out" });

    const mainTl = gsap.timeline({ paused: true });
    
    // Step 1: Circle
    mainTl.to("#tl-circle", { opacity: 1, scale: 1, duration: 0.5, ease: "back.out(2)" })
          .to("#tl-circle", { left: "30%", duration: 0.8, ease: "power2.inOut" })
          .to("#tl-circle", { top: "30%", duration: 0.6, ease: "power2.inOut" });

    // Step 2: Square
    mainTl.to("#tl-square", { opacity: 1, rotation: 360, scale: 1, duration: 0.8, ease: "power3.out" }, "-=0.3")
          .to("#tl-square", { left: "50%", top: "70%", rotation: 720, duration: 1, ease: "power2.inOut" });

    // Step 3: Triangle
    mainTl.to("#tl-triangle", { opacity: 1, y: -30, duration: 0.6, ease: "bounce.out" }, "-=0.5");

    // Step 4: Text
    mainTl.to("#tl-text", { opacity: 1, letterSpacing: "0.3em", duration: 0.8, ease: "power3.out" });

    // Step 5: Ring
    mainTl.to("#tl-ring", { opacity: 1, scale: 1.5, duration: 0.6, ease: "power2.out" }, "-=0.3")
          .to("#tl-ring", { scale: 1, rotation: 360, duration: 0.8, ease: "elastic.out(1, 0.5)" });

    // Update progress bar
    mainTl.eventCallback("onUpdate", () => {
      const progress = mainTl.progress() * 100;
      const bar = document.getElementById("timeline-progress");
      if (bar) {
        bar.style.width = `${progress}%`;
        bar.setAttribute("aria-valuenow", progress);
      }
    });

    document.getElementById("tl-play").addEventListener("click", () => mainTl.play());
    document.getElementById("tl-pause").addEventListener("click", () => mainTl.pause());
    document.getElementById("tl-reverse").addEventListener("click", () => mainTl.reverse());
    document.getElementById("tl-restart").addEventListener("click", () => { mainTl.restart(); });

  }, { scope: containerRef });

  return (
    <section className="timeline-section" id="timeline" aria-label="Timeline animation demo" ref={containerRef}>
      <div className="container">
        <div className="section-header" id="timeline-header">
          <span className="section-tag" id="timeline-tag">Sequence</span>
          <h2 className="section-title" id="timeline-title">
            Timeline <span className="text-gradient">Orchestration</span>
          </h2>
          <p className="section-desc" id="timeline-desc">Watch a complex multi-step animation sequence unfold. Control it with the buttons below.</p>
        </div>

        <div className="timeline-demo" id="timeline-demo">
          <div className="timeline-stage" id="timeline-stage">
            <div className="tl-element tl-element--circle" id="tl-circle" aria-hidden="true"></div>
            <div className="tl-element tl-element--square" id="tl-square" aria-hidden="true"></div>
            <div className="tl-element tl-element--triangle" id="tl-triangle" aria-hidden="true"></div>
            <div className="tl-element tl-element--text" id="tl-text" aria-hidden="true">GSAP</div>
            <div className="tl-element tl-element--ring" id="tl-ring" aria-hidden="true"></div>
          </div>
          <div className="timeline-progress" id="timeline-progress-wrap">
            <div className="timeline-progress__bar" id="timeline-progress" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"></div>
          </div>
          <div className="timeline-controls" id="timeline-controls">
            <button className="tl-btn" id="tl-play" aria-label="Play animation">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg> Play
            </button>
            <button className="tl-btn" id="tl-pause" aria-label="Pause animation">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg> Pause
            </button>
            <button className="tl-btn" id="tl-reverse" aria-label="Reverse animation">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M16 5v14L5 12z"/></svg> Reverse
            </button>
            <button className="tl-btn" id="tl-restart" aria-label="Restart animation">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 4v6h6M23 20v-6h-6"/><path d="M20.49 9A9 9 0 005.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 013.51 15"/></svg> Restart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
