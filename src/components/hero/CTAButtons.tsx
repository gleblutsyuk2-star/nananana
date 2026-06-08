import React from "react";
import { ArrowUpRight } from "@phosphor-icons/react";

export function CTAButtons() {
  return (
    <div className="hero-element opacity-0 flex flex-wrap gap-4 font-sans">
      <a
        href="#contact"
        className="group relative inline-flex items-center justify-center px-8 py-4 bg-foreground text-background text-sm font-medium rounded-full overflow-hidden hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-sm"
      >
        <span className="relative z-10 flex items-center gap-2">
          Обсудить проект
          <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
        <div className="absolute inset-0 bg-[#333333] scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500 ease-out" />
      </a>
      <a
        href="#work"
        className="group inline-flex items-center justify-center px-8 py-4 border border-foreground/15 text-foreground text-sm font-medium rounded-full hover:border-foreground/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
      >
        Смотреть работы
      </a>
    </div>
  );
}
