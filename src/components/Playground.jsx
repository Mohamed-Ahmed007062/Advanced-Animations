"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP, ScrollTrigger);
}

export default function Playground() {
  const containerRef = useRef(null);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    gsap.from("#playground-tag", { scrollTrigger: { trigger: "#playground", start: "top 80%" }, opacity: 0, y: 20, duration: 0.6 });
    gsap.from("#playground-title", { scrollTrigger: { trigger: "#playground", start: "top 80%" }, opacity: 0, y: 30, duration: 0.8, delay: 0.2 });
    gsap.from("#playground-desc", { scrollTrigger: { trigger: "#playground", start: "top 80%" }, opacity: 0, y: 30, duration: 0.8, delay: 0.3 });

    gsap.to(".playground__panel", {
      scrollTrigger: { trigger: ".playground__grid", start: "top 80%" },
      opacity: 1, y: 0, duration: 0.8, stagger: 0.15, ease: "power3.out"
    });

    // Magnetic Buttons
    document.querySelectorAll(".magnetic-btn").forEach((btn) => {
      const strength = parseInt(btn.dataset.strength) || 40;
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        gsap.to(btn, { x: x * (strength / 100), y: y * (strength / 100), duration: 0.3, ease: "power2.out" });
        if (btn.querySelector("span")) {
          gsap.to(btn.querySelector("span"), { x: x * (strength / 200), y: y * (strength / 200), duration: 0.3, ease: "power2.out" });
        }
      });
      btn.addEventListener("mouseleave", () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
        if (btn.querySelector("span")) {
          gsap.to(btn.querySelector("span"), { x: 0, y: 0, duration: 0.6, ease: "elastic.out(1, 0.3)" });
        }
      });
    });

    // Click Burst
    const burstArea = document.getElementById("burst-area");
    if (burstArea) {
      const createBurst = (e) => {
        const rect = burstArea.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const particleCount = 20;

        for (let i = 0; i < particleCount; i++) {
          const particle = document.createElement("div");
          particle.classList.add("burst-particle");
          const size = gsap.utils.random(4, 12);
          const hue = gsap.utils.random(240, 340);
          particle.style.width = `${size}px`;
          particle.style.height = `${size}px`;
          particle.style.background = `hsl(${hue}, 70%, 60%)`;
          particle.style.left = `${x}px`;
          particle.style.top = `${y}px`;
          particle.style.position = "absolute";
          particle.style.borderRadius = "50%";
          burstArea.appendChild(particle);

          const angle = (i / particleCount) * Math.PI * 2;
          const distance = gsap.utils.random(60, 160);

          gsap.to(particle, {
            x: Math.cos(angle) * distance,
            y: Math.sin(angle) * distance,
            opacity: 0,
            scale: 0,
            duration: gsap.utils.random(0.6, 1.2),
            ease: "power3.out",
            onComplete: () => particle.remove(),
          });
        }
        gsap.fromTo(".burst-area__label", { scale: 1.3, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.6, ease: "elastic.out(1, 0.5)" });
      };
      burstArea.addEventListener("click", createBurst);
    }

    // Elastic Cards
    document.querySelectorAll(".elastic-card").forEach((card) => {
      const bounce = () => {
        gsap.timeline()
          .to(card, { scale: 0.85, rotation: gsap.utils.random(-8, 8), duration: 0.15, ease: "power2.in" })
          .to(card, { scale: 1.1, rotation: 0, duration: 0.4, ease: "elastic.out(1.2, 0.4)" })
          .to(card, { scale: 1, duration: 0.3, ease: "power2.out" });
      };
      card.addEventListener("click", bounce);
    });

  }, { scope: containerRef });

  return (
    <section className="playground" id="playground" aria-label="Interactive animation playground" ref={containerRef}>
      <div className="container">
        <div className="section-header" id="playground-header">
          <span className="section-tag" id="playground-tag">Interactive</span>
          <h2 className="section-title" id="playground-title">
            Animation <span className="text-gradient">Playground</span>
          </h2>
          <p className="section-desc" id="playground-desc">
            Click, hover, and drag to interact with these animated elements.
          </p>
        </div>

        <div className="playground__grid">
          <div className="playground__panel" id="panel-magnetic">
            <h3 className="playground__panel-title">Magnetic Buttons</h3>
            <p className="playground__panel-desc">Hover over these buttons — they follow your cursor with a magnetic pull effect.</p>
            <div className="magnetic-area" id="magnetic-area">
              <button className="magnetic-btn" id="magnetic-btn-1" data-strength="40"><span>Hover Me</span></button>
              <button className="magnetic-btn magnetic-btn--accent" id="magnetic-btn-2" data-strength="30"><span>Attract</span></button>
              <button className="magnetic-btn magnetic-btn--outline" id="magnetic-btn-3" data-strength="50"><span>Pull</span></button>
            </div>
          </div>

          <div className="playground__panel" id="panel-burst">
            <h3 className="playground__panel-title">Click Burst</h3>
            <p className="playground__panel-desc">Click anywhere in this area to trigger a particle burst animation.</p>
            <div className="burst-area" id="burst-area" role="button" tabIndex="0" aria-label="Click to create particle burst" style={{ position: "relative", overflow: "hidden" }}>
              <span className="burst-area__label">Click Anywhere</span>
            </div>
          </div>

          <div className="playground__panel" id="panel-elastic">
            <h3 className="playground__panel-title">Elastic Cards</h3>
            <p className="playground__panel-desc">Click a card to see elastic spring animations with overshoot.</p>
            <div className="elastic-grid" id="elastic-grid">
              {[ { hue: 250, icon: "⚡" }, { hue: 330, icon: "🎯" }, { hue: 170, icon: "✨" }, { hue: 30, icon: "🔥" }, { hue: 200, icon: "💎" }, { hue: 290, icon: "🚀" } ].map((item, i) => (
                <div key={i} className="elastic-card" tabIndex="0" role="button" aria-label={`Elastic card ${i+1}`}>
                  <div className="elastic-card__inner" style={{ "--hue": item.hue }}>
                    <span>{item.icon}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="playground__panel playground__panel--wide" id="panel-scramble">
            <h3 className="playground__panel-title">Text Scramble</h3>
            <p className="playground__panel-desc">Watch text decode character by character with a cyberpunk aesthetic.</p>
            <div className="scramble-area" id="scramble-area">
              <div className="scramble-text" id="scramble-text" aria-live="polite">GSAP ANIMATIONS</div>
              <button className="btn btn--primary btn--sm" id="scramble-trigger" onClick={(e) => {
                const triggerBtn = e.currentTarget;
                const textEl = document.getElementById("scramble-text");
                const phrases = ["GSAP ANIMATIONS", "SCROLL TRIGGERED", "TIMELINE MAGIC", "BUTTERY SMOOTH", "INTERACTIVE UI"];
                const currIdx = parseInt(triggerBtn.dataset.idx || "0");
                const nextIdx = (currIdx + 1) % phrases.length;
                triggerBtn.dataset.idx = nextIdx.toString();
                
                const newText = phrases[nextIdx];
                const oldText = textEl.textContent;
                const length = Math.max(oldText.length, newText.length);
                let frame = 0;
                const totalFrames = 30;
                const chars = "!<>-_\\\\/[]{}—=+*^?#________ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";

                function update() {
                  let output = "";
                  let complete = true;
                  for (let i = 0; i < length; i++) {
                    const charProgress = ((frame / totalFrames) * length - i) / 1;
                    if (charProgress > 1) { output += newText[i] || ""; }
                    else if (charProgress > 0) { output += chars[Math.floor(Math.random() * chars.length)]; complete = false; }
                    else { output += oldText[i] || chars[Math.floor(Math.random() * chars.length)]; complete = false; }
                  }
                  textEl.textContent = output;
                  frame++;
                  if (!complete && frame <= totalFrames + length) requestAnimationFrame(update);
                  else textEl.textContent = newText;
                }
                update();
              }}>Scramble</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
