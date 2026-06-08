import React from "react";
import Image from "next/image";

export function VisualCard() {
  return (
    <div className="hero-element opacity-0 w-full aspect-[4/3] relative rounded-2xl overflow-hidden shadow-sm border border-foreground/5 bg-white p-2 hover:scale-[1.01] hover:-translate-y-1 transition-all duration-300 select-none cursor-pointer">
      <div className="relative w-full h-full rounded-xl overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&h=600&q=80"
          alt="Scandinavian Design Interior"
          fill
          sizes="(max-w-768px) 100vw, 50vw"
          className="object-cover"
          priority
        />
      </div>
    </div>
  );
}
