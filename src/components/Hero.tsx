"use client";

import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Headline } from "./hero/Headline";
import { Subtext } from "./hero/Subtext";
import { CTAButtons } from "./hero/CTAButtons";
import { TabletMockup } from "./hero/TabletMockup";

// Register useGSAP plugin
gsap.registerPlugin(useGSAP);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    // Check for reduced motion preferences
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const leftElements = gsap.utils.toArray<HTMLElement>(".hero-element");
    const gridLines = gsap.utils.toArray<HTMLElement>(".grid-line");

    if (prefersReducedMotion) {
      // Accessibility: Skip motion, instantly set elements to natural positions and fade in
      gsap.to(leftElements, {
        opacity: 1,
        x: 0,
        y: 0,
        rotation: 0,
        scale: 1,
        duration: 0.5,
        stagger: 0.05,
      });
      gsap.to(gridLines, {
        opacity: 0.1,
        duration: 0.5,
      });
      gsap.to(
        [
          ".tablet-frame",
          ".mini-logo",
          ".mini-nav",
          ".mini-phone",
          ".mini-btn",
          ".mini-tag",
          ".mini-title",
          ".mini-desc",
          ".mini-features",
          ".mini-ctas",
          ".mini-image",
          ".mini-rating",
        ],
        {
          opacity: 1,
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          duration: 0.5,
        }
      );
      return;
    }

    // Normal premium animation timeline
    const tl = gsap.timeline({
      defaults: {
        ease: "power4.out",
      },
    });

    // Fade in background grid lines first
    tl.fromTo(
      gridLines,
      { scaleY: 0, scaleX: 0, opacity: 0 },
      {
        scaleY: 1,
        scaleX: 1,
        opacity: 0.08,
        duration: 1.6,
        stagger: 0.1,
        ease: "power2.inOut",
      }
    );

    // Set initial scattered state for left side typography elements and animate to target
    leftElements.forEach((el, index) => {
      const randomX = gsap.utils.random(-80, -30);
      const randomY = gsap.utils.random(-100, 100);
      const randomRotate = gsap.utils.random(-8, 8);
      const randomScale = gsap.utils.random(0.95, 1.05);

      tl.fromTo(
        el,
        {
          x: randomX,
          y: randomY,
          rotation: randomRotate,
          scale: randomScale,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          rotation: 0,
          scale: 1,
          opacity: 1,
          duration: 2.0,
          ease: "power3.out",
        },
        // Stagger left side assemblies
        index * 0.1 + 0.2
      );
    });

    // Animate the tablet frame itself (tilts up dynamically)
    tl.fromTo(
      ".tablet-frame",
      {
        opacity: 0,
        y: 100,
        scale: 0.88,
        rotationX: 15,
        transformOrigin: "bottom center",
      },
      {
        opacity: 1,
        y: 0,
        scale: 1,
        rotationX: 0,
        duration: 2.0,
        ease: "power4.out",
      },
      0.3 // Starts 0.3s into the timeline
    );

    // Mini Elements flying in from the screen edges (ends of the screen) into the tablet
    // 1. Mini Logo (from top-left edge)
    tl.fromTo(
      ".mini-logo",
      { opacity: 0, x: -800, y: -400, rotation: -60, scale: 0.5 },
      { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, duration: 2.2, ease: "power3.out" },
      0.5
    );

    // 2. Mini Nav lines (from top-center edge)
    tl.fromTo(
      ".mini-nav",
      { opacity: 0, x: -200, y: -600, rotation: 20 },
      { opacity: 1, x: 0, y: 0, rotation: 0, duration: 2.2, ease: "power3.out" },
      0.6
    );

    // 3. Mini Phone (from top-right edge)
    tl.fromTo(
      ".mini-phone",
      { opacity: 0, x: 500, y: -300 },
      { opacity: 1, x: 0, y: 0, duration: 2.2, ease: "power3.out" },
      0.65
    );

    // 4. Mini Button (from top-right edge)
    tl.fromTo(
      ".mini-btn",
      { opacity: 0, x: 600, y: -400, rotation: 45 },
      { opacity: 1, x: 0, y: 0, rotation: 0, duration: 2.2, ease: "power3.out" },
      0.7
    );

    // 5. Mini Tag (from left edge)
    tl.fromTo(
      ".mini-tag",
      { opacity: 0, x: -1000, y: -100, rotation: -30 },
      { opacity: 1, x: 0, y: 0, rotation: 0, duration: 2.2, ease: "power3.out" },
      0.55
    );

    // 6. Mini Headline (from bottom-left edge)
    tl.fromTo(
      ".mini-title",
      { opacity: 0, x: -900, y: 500, rotation: -15, scale: 0.8 },
      { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, duration: 2.4, ease: "power3.out" },
      0.65
    );

    // 7. Mini Description text (from bottom-left/center edge)
    tl.fromTo(
      ".mini-desc",
      { opacity: 0, x: -700, y: 600 },
      { opacity: 1, x: 0, y: 0, duration: 2.4, ease: "power3.out" },
      0.75
    );

    // 8. Mini Features List (from bottom-left edge)
    tl.fromTo(
      ".mini-features",
      { opacity: 0, x: -600, y: 650 },
      { opacity: 1, x: 0, y: 0, duration: 2.4, ease: "power3.out" },
      0.8
    );

    // 9. Mini Buttons/CTAs (from bottom edge)
    tl.fromTo(
      ".mini-ctas",
      { opacity: 0, x: -400, y: 700, rotation: 10 },
      { opacity: 1, x: 0, y: 0, rotation: 0, duration: 2.4, ease: "power3.out" },
      0.85
    );

    // 10. Mini Image Preview card (from bottom-right / offscreen-right edge)
    tl.fromTo(
      ".mini-image",
      { opacity: 0, x: 800, y: 300, rotation: 25, scale: 1.5 },
      { opacity: 1, x: 0, y: 0, rotation: 0, scale: 1, duration: 2.6, ease: "power3.out" },
      0.6
    );

    // 11. Mini Rating Badge (from bottom-right edge)
    tl.fromTo(
      ".mini-rating",
      { opacity: 0, x: 700, y: 500 },
      { opacity: 1, x: 0, y: 0, duration: 2.6, ease: "power3.out" },
      0.9
    );

  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center justify-center py-20 px-6 md:px-12 lg:px-20 overflow-hidden bg-background"
    >
      {/* Decorative Editorial Background Grid Lines */}
      <div className="absolute inset-0 pointer-events-none flex justify-between px-6 md:px-12 lg:px-20">
        <div className="grid-line w-[1px] h-full bg-foreground origin-top opacity-0" />
        <div className="grid-line w-[1px] h-full bg-foreground origin-top opacity-0 hidden md:block" />
        <div className="grid-line w-[1px] h-full bg-foreground origin-top opacity-0 hidden md:block" />
        <div className="grid-line w-[1px] h-full bg-foreground origin-top opacity-0" />
      </div>
      <div className="absolute inset-0 pointer-events-none flex flex-col justify-between py-20">
        <div className="grid-line w-full h-[1px] bg-foreground origin-left opacity-0" />
        <div className="grid-line w-full h-[1px] bg-foreground origin-left opacity-0" />
      </div>

      <div className="relative z-10 w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Left Side: Typography & CTAs */}
        <div className="hero-left lg:col-span-6 flex flex-col gap-8 text-left">
          <div className="hero-element opacity-0 text-[10px] md:text-xs font-mono uppercase tracking-[0.22em] text-accent font-semibold">
            Процесс разработки • Сборка сайта
          </div>
          <Headline />
          <Subtext />
          <CTAButtons />
        </div>

        {/* Right Side: Tablet Mockup with 3D perspective wrapper */}
        <div className="lg:col-span-6 w-full [perspective:1000px] flex items-center justify-center">
          <TabletMockup />
        </div>
      </div>
    </section>
  );
}
