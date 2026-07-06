"use client";

import React, { useState, useEffect, useRef } from "react";

export function Principles() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  const principles = [
    "Сначала решаю задачу бизнеса.",
    "Не продаю шаблонные решения.",
    "Только потом думаю об анимациях.",
    "Остаюсь на связи после запуска."
  ];

  // Sync activeIndex with scroll progress of the container
  useEffect(() => {
    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const totalHeight = rect.height - window.innerHeight;
      const scrolled = -rect.top;

      if (scrolled >= 0 && scrolled <= totalHeight) {
        const progress = scrolled / totalHeight;
        const index = Math.min(
          principles.length - 1,
          Math.floor(progress * principles.length)
        );
        setActiveIndex(index);
      } else if (scrolled < 0) {
        setActiveIndex(0);
      } else if (scrolled > totalHeight) {
        setActiveIndex(principles.length - 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, [principles.length]);

  return (
    <div ref={containerRef} className="relative w-full bg-background h-[240vh] border-t border-foreground/5">
      
      {/* Sticky Inner container */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden py-16 md:py-24">
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 flex flex-col justify-between h-full items-center">
          
          {/* Top Metadata Row */}
          <div className="w-full flex items-center justify-between text-xs font-mono uppercase tracking-widest select-none flex-shrink-0">
            <span className="text-accent font-semibold transition-all duration-300">
              / 0{activeIndex + 1}
            </span>
            <span className="text-muted/60">
              Обо мне
            </span>
          </div>

          {/* Centered Content */}
          <div className="my-auto flex flex-col items-center justify-center">
            
            {/* Title */}
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif text-foreground text-center mb-12 md:mb-20 select-none">
              Мои принципы работы
            </h2>

            {/* Principles Vertical Flow */}
            <div className="flex flex-col items-center gap-6 md:gap-8 font-sans">
              {principles.map((principle, idx) => {
                const isActive = idx === activeIndex;
                const isPassed = idx < activeIndex;
                
                return (
                  <React.Fragment key={idx}>
                    {/* Divider Arrow */}
                    {idx > 0 && (
                      <span 
                        className={`text-xl md:text-2xl transition-all duration-500 ease-out ${
                          isPassed || isActive ? "text-accent scale-100 opacity-90" : "text-foreground/10 opacity-30 scale-90"
                        }`}
                      >
                        ↓
                      </span>
                    )}

                    {/* Principle item text */}
                    <div
                      className={`text-xl md:text-3xl lg:text-[40px] font-sans font-medium text-center transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] tracking-tight max-w-[28ch] leading-tight select-none ${
                        isActive
                          ? "text-foreground scale-105 opacity-100 font-semibold"
                          : "text-foreground/20 opacity-30 scale-98"
                      }`}
                    >
                      {principle}
                    </div>
                  </React.Fragment>
                );
              })}
            </div>

          </div>

          {/* Empty bottom spacer matching header height for vertical balance */}
          <div className="h-4 w-full flex-shrink-0" />

        </div>
      </div>

    </div>
  );
}
