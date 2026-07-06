"use client";

import React from "react";
import { ArrowUp } from "@phosphor-icons/react";

export function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="border-t border-foreground/5 bg-background px-6 md:px-12 lg:px-20 py-12">
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6 font-sans">
        <div className="flex flex-col md:flex-row items-center gap-6">
          <span className="text-sm font-serif text-foreground font-medium">Глеб Ковалев</span>
          <span className="hidden md:block w-px h-4 bg-foreground/15" />
          <span className="text-xs text-muted">© {year} — Все права защищены</span>
        </div>

        <div className="flex items-center gap-8">
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors">
            GitHub
          </a>
          <a href="https://t.me/gleb_kovalev" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors">
            Telegram
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-xs uppercase tracking-widest text-muted hover:text-accent transition-colors">
            LinkedIn
          </a>
          <button
            onClick={scrollToTop}
            aria-label="Наверх"
            className="ml-4 p-2.5 border border-foreground/10 rounded-full text-foreground hover:border-accent hover:text-accent transition-all duration-300 hover:-translate-y-1"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
