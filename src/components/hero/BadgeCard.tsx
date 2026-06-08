import React from "react";

export function BadgeCard() {
  return (
    <div className="hero-element opacity-0 bg-accent/10 rounded-2xl p-6 shadow-sm border border-accent/25 flex flex-col justify-between aspect-square hover:scale-[1.01] hover:-translate-y-1 transition-all duration-300 select-none cursor-pointer">
      <span className="text-[10px] font-mono uppercase tracking-widest text-accent font-semibold">Манифест</span>
      <div className="mt-auto">
        <div className="text-2xl md:text-3xl font-serif leading-tight text-foreground">
          100%<br />Crafted
        </div>
        <p className="text-[9px] text-muted tracking-wider uppercase mt-2 font-mono">
          Чистый код и эстетика
        </p>
      </div>
    </div>
  );
}
