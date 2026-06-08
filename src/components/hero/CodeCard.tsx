import React from "react";

export function CodeCard() {
  return (
    <div className="hero-element opacity-0 w-full bg-[#1A1816] text-[#E6E1DC] rounded-2xl p-6 shadow-md border border-white/5 font-mono text-xs select-none hover:scale-[1.01] hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden">
      <div className="flex gap-1.5 mb-4">
        <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
        <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
      </div>
      <pre className="leading-relaxed overflow-x-auto whitespace-pre-wrap">
        <code className="text-[#a7a7a7]">
          {`// Наша архитектурная философия\n`}
          <span className="text-[#B4A48D]">const</span> <span className="text-[#E6E1DC]">craftedApp</span> = <span className="text-[#B4A48D]">new</span> <span className="text-[#DA4939]">DigitalProduct</span>({`{\n`}
          {`  design: `}<span className="text-[#A5C261]">"Scandinavian"</span>,{`\n`}
          {`  density: `}<span className="text-[#6D9CBE]">3</span>,{` \n`}
          {`  motion: `}<span className="text-[#6D9CBE]">"gsap"</span>,{`\n`}
          {`  performance: `}<span className="text-[#6D9CBE]">100</span>{`\n`}
          {`});`}
        </code>
      </pre>
    </div>
  );
}
