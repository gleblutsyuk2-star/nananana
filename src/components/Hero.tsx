"use client";

import React, { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

// Register useGSAP plugin
gsap.registerPlugin(useGSAP);

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(".hero-fade", { opacity: 1, y: 0, scale: 1 });
      return;
    }

    const tl = gsap.timeline({
      defaults: {
        ease: "power3.out",
      },
    });

    // Smooth fade in and scale down for the background image
    tl.fromTo(
      ".hero-bg-container",
      { opacity: 0, scale: 1.04 },
      { opacity: 1, scale: 1, duration: 2.2, ease: "power2.out" }
    );

    // Fade-in-up for text elements
    tl.fromTo(
      ".hero-text-element",
      { opacity: 0, y: 25 },
      { opacity: 1, y: 0, stagger: 0.12, duration: 1.2 },
      "-=1.6"
    );
  }, { scope: containerRef });

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex items-center bg-background overflow-hidden"
    >
      {/* Absolute background image container with masks to blend into page bg */}
      <div className="hero-bg-container opacity-0 absolute bottom-0 right-0 h-[85dvh] w-full lg:w-[65%] pointer-events-none z-0">
        <Image
          src="/gleb_kovalev_enhanced.png"
          alt="Глеб Ковалев — Разработчик"
          fill
          priority
          className="object-cover"
          style={{ 
            objectPosition: "center bottom",
            transform: "scale(1.18) translateX(-9%) translateY(7%)"
          }}
          sizes="(max-width: 1024px) 100vw, 65vw"
        />
        {/* Blending Gradients to ensure 100% seamless match with page background */}
        {/* Left Side Fade (Desktop only) */}
        <div className="absolute inset-y-0 left-0 w-[25%] bg-gradient-to-r from-background via-background/45 to-transparent hidden lg:block" />
        
        {/* Right Side Fade (Desktop only) */}
        <div className="absolute inset-y-0 right-0 w-[10%] bg-gradient-to-l from-background to-transparent hidden lg:block" />
        
        {/* Top Side Fade (All screens) */}
        <div className="absolute inset-x-0 top-0 h-[4%] bg-gradient-to-b from-background to-transparent" />
        
        {/* Bottom Side Fade (All screens) — helps transition table to the next section on scroll */}
        <div className="absolute inset-x-0 bottom-0 h-[12%] bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Decorative vertical lines from the grid (optional, but keep it elegant) */}
      <div className="absolute inset-y-0 left-0 pointer-events-none flex justify-between px-6 md:px-12 lg:px-20 w-full z-10">
        <div className="w-[1px] h-full bg-foreground/5" />
        <div className="w-[1px] h-full bg-foreground/5 hidden md:block" />
        <div className="w-[1px] h-full bg-foreground/5 hidden md:block" />
        <div className="w-[1px] h-full bg-foreground/5" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 pt-28 pb-16 h-full flex flex-col justify-center">
        <div className="max-w-[720px] flex flex-col gap-6 md:gap-8 items-start">
          
          {/* Top developer name tagline */}
          <div className="hero-text-element opacity-0 text-sm md:text-base font-sans font-medium tracking-tight text-foreground/80">
            Глеб Ковалев
          </div>

          {/* Main Headline */}
          <h1 className="hero-text-element opacity-0 text-4xl sm:text-5xl md:text-6xl lg:text-[70px] font-sans font-semibold leading-[1.12] tracking-tight text-foreground select-none text-left">
            Создаю сайты,<br />
            которые помогают<br />
            бизнесу получать<br />
            клиентов
          </h1>

          {/* Services Tagline */}
          <p className="hero-text-element opacity-0 text-sm sm:text-base text-muted font-sans font-normal tracking-wide text-left">
            Лендинги • Корпоративные сайты • Редизайн
          </p>

          {/* Action Buttons */}
          <div className="hero-text-element opacity-0 flex flex-wrap gap-4 font-sans mt-2">
            <a
              href="#contact"
              className="group inline-flex items-center justify-center px-8 py-4 bg-foreground text-background text-sm font-semibold rounded-xl hover:bg-foreground/90 active:scale-[0.98] transition-all duration-300 shadow-sm"
            >
              Обсудить проект
            </a>
            
            <a
              href="#work"
              className="group inline-flex items-center justify-center px-8 py-4 border border-foreground/10 bg-foreground/[0.02] text-foreground text-sm font-medium rounded-xl hover:bg-foreground/5 active:scale-[0.98] transition-all duration-300"
            >
              Смотреть работы
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
