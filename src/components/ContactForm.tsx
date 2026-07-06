"use client";

import React from "react";

export function ContactForm() {
  return (
    <section
      id="contact"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-background max-w-[1400px] mx-auto border-t border-foreground/5 flex flex-col items-center justify-center text-center"
    >
      {/* Title */}
      <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif text-foreground leading-tight tracking-tight select-none mb-6">
        Какой сайт мы <br className="sm:hidden" /> создадим вместе?
      </h2>

      {/* Subtitle */}
      <p className="text-sm md:text-base text-muted font-light leading-relaxed max-w-[32ch] mb-10 select-none">
        Расскажите о своей идее. <br />
        Обычно отвечаю в течение часа.
      </p>

      {/* Telegram Button */}
      <a
        href="https://t.me/gleb_kovalev"
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 px-8 py-4.5 bg-[#111111] text-white text-xs md:text-sm font-semibold rounded-xl hover:bg-accent hover:text-foreground transition-all duration-300 shadow-md hover:scale-[1.02] active:scale-[0.98] cursor-pointer mb-16"
      >
        <span>Обсудить проект</span>
        <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
      </a>

      {/* Divider */}
      <div className="w-full h-[1px] bg-foreground/10 mb-8" />

      {/* Footer Info links */}
      <div className="w-full flex flex-col sm:flex-row justify-center gap-8 sm:gap-24 text-left font-sans text-xs md:text-sm">
        <div className="flex flex-col gap-1.5">
          <span className="uppercase tracking-widest text-muted text-[10px] font-bold">
            Telegram
          </span>
          <a
            href="https://t.me/gleb_kovalev"
            target="_blank"
            rel="noopener noreferrer"
            className="text-foreground hover:text-accent transition-colors font-medium"
          >
            @gleb_kovalev
          </a>
        </div>
        
        <div className="flex flex-col gap-1.5">
          <span className="uppercase tracking-widest text-muted text-[10px] font-bold">
            Email
          </span>
          <a
            href="mailto:hello@kovalev.dev"
            className="text-foreground hover:text-accent transition-colors font-medium"
          >
            hello@kovalev.dev
          </a>
        </div>
      </div>
    </section>
  );
}
