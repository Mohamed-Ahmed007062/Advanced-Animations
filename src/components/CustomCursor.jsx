"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

export default function CustomCursor() {
  const cursorRef = useRef(null);

  useGSAP(() => {
    const cursorEl = cursorRef.current;
    if (!cursorEl || window.innerWidth <= 768) return;

    const cursorPos = { x: 0, y: 0 };
    const cursorTarget = { x: 0, y: 0 };

    const onMouseMove = (e) => {
      cursorTarget.x = e.clientX;
      cursorTarget.y = e.clientY;
    };

    document.addEventListener("mousemove", onMouseMove);

    gsap.ticker.add(() => {
      cursorPos.x += (cursorTarget.x - cursorPos.x) * 0.15;
      cursorPos.y += (cursorTarget.y - cursorPos.y) * 0.15;
      gsap.set(cursorEl, { x: cursorPos.x, y: cursorPos.y });
    });

    const onMouseEnter = () => cursorEl.classList.add("cursor--hover");
    const onMouseLeave = () => cursorEl.classList.remove("cursor--hover");

    // We can add event listeners to interactive elements globally or just stick to CSS
    const interactiveElements = document.querySelectorAll('a, button, [role="button"], .feature-card, .elastic-card');
    interactiveElements.forEach((el) => {
      el.addEventListener("mouseenter", onMouseEnter);
      el.addEventListener("mouseleave", onMouseLeave);
    });

    return () => {
      document.removeEventListener("mousemove", onMouseMove);
      interactiveElements.forEach((el) => {
        el.removeEventListener("mouseenter", onMouseEnter);
        el.removeEventListener("mouseleave", onMouseLeave);
      });
    };
  }, []);

  return (
    <div className="cursor" id="custom-cursor" aria-hidden="true" ref={cursorRef}>
      <div className="cursor__dot"></div>
      <div className="cursor__ring"></div>
    </div>
  );
}
