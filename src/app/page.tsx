"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

import CustomCursor from "../components/CustomCursor";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import ScrollCards from "../components/ScrollCards";
import Playground from "../components/Playground";
import TimelineDemo from "../components/TimelineDemo";
import ParallaxSection from "../components/ParallaxSection";
import Footer from "../components/Footer";

export default function Home() {
  useEffect(() => {
    
    let reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    reducedMotionQuery.addEventListener('change', (e) => {
      reducedMotion = e.matches;
    });
    
    // We can store a global reduced motion flag if necessary,
    // but GSAP has matchMedia which handles this better in React.
    
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <>
      {/* Skip Navigation for Accessibility */}
      <a href="#main-content" className="skip-link" id="skip-nav">Skip to main content</a>
      <Navbar />
      <CustomCursor />
      
      <main id="main-content">
        <Hero />
        <Features />
        <ScrollCards />
        <Playground />
        <TimelineDemo />
        <ParallaxSection />
        <Footer />
      </main>
    </>
  );
}
