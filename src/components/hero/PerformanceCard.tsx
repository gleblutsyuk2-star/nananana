import React from "react";

export function PerformanceCard() {
  return (
    <div className="hero-element opacity-0 w-full bg-white rounded-2xl p-6 shadow-sm border border-foreground/5 font-mono select-none hover:scale-[1.01] hover:-translate-y-1 transition-all duration-300 cursor-pointer">
      <div className="flex justify-between items-center border-b border-foreground/5 pb-3 mb-4">
        <span className="text-xs uppercase tracking-wider text-muted font-medium">Core Web Vitals</span>
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
      </div>
      <div className="space-y-3">
        <div className="flex justify-between items-baseline">
          <span className="text-sm text-muted">LCP</span>
          <span className="text-lg font-bold text-foreground">0.8s</span>
        </div>
        <div className="flex justify-between items-baseline">
          <span className="text-sm text-muted">INP</span>
          <span className="text-lg font-bold text-foreground">38ms</span>
        </div>
        <div className="flex justify-between items-baseline">
          <span className="text-sm text-muted">CLS</span>
          <span className="text-lg font-bold text-foreground">0.00</span>
        </div>
      </div>
    </div>
  );
}
