"use client";

import React from "react";
import Image from "next/image";
import { Globe, Atom, ChatCircle, ShieldCheck } from "@phosphor-icons/react";

export function AboutMe() {
  const badges = [
    {
      icon: <Globe className="w-5 h-5 text-accent flex-shrink-0" />,
      label: "Работаю удаленно"
    },
    {
      icon: (
        <span className="w-5 h-5 rounded-full bg-[#111111] text-white flex items-center justify-center font-sans font-bold text-[10px] select-none shadow-sm flex-shrink-0">
          N
        </span>
      ),
      label: "Next.js"
    },
    {
      icon: <Atom className="w-5 h-5 text-accent flex-shrink-0" />,
      label: "React"
    },
    {
      icon: (
        <span className="w-5 h-5 rounded bg-[#007ACC] text-white flex items-center justify-center font-sans font-bold text-[8px] select-none shadow-sm flex-shrink-0">
          TS
        </span>
      ),
      label: "TypeScript"
    },
    {
      icon: <ChatCircle className="w-5 h-5 text-accent flex-shrink-0" />,
      label: "Отвечаю в течение часа"
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-accent flex-shrink-0" />,
      label: "Поддержка после запуска"
    }
  ];

  return (
    <section
      id="about"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-background max-w-[1400px] mx-auto border-t border-foreground/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
        
        {/* Left Column: Profile Photo */}
        <div className="lg:col-span-5">
          <div className="relative w-full aspect-[4/5] rounded-[32px] overflow-hidden border border-foreground/5 shadow-md bg-white">
            <Image
              src="/gleb_about.jpg"
              alt="Глеб Ковалев — Веб-разработчик"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 40vw"
            />
          </div>
        </div>

        {/* Right Column: Bio details */}
        <div className="lg:col-span-7 flex flex-col text-left font-sans">
          
          {/* Header */}
          <h2 className="text-4xl md:text-5xl font-sans font-bold text-foreground mb-1 select-none">
            Глеб Ковалев
          </h2>
          <span className="text-lg md:text-xl text-muted font-medium mb-6 block select-none">
            Веб-разработчик
          </span>

          {/* Shortened Bio paragraphs */}
          <p className="text-base md:text-lg text-foreground leading-relaxed font-light mb-4">
            Разрабатываю современные, быстрые и удобные веб-приложения, ориентированные на решение бизнес-задач и пользу для клиентов. Чистый код, внимание к деталям и продуманный пользовательский опыт — основа моего подхода.
          </p>
          <p className="text-base md:text-lg text-muted leading-relaxed font-light mb-8">
            Ценю прозрачную коммуникацию, соблюдение сроков и всегда остаюсь на связи. Постоянно внедряю новые технологии (Next.js, React) там, где они действительно улучшают продукт.
          </p>

          {/* Badges Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {badges.map((badge, index) => (
              <div
                key={index}
                className="bg-white border border-foreground/5 rounded-2xl px-5 py-4 flex items-center gap-3.5 hover:shadow-md transition-all duration-300 shadow-sm"
              >
                {badge.icon}
                <span className="text-xs md:text-sm font-semibold text-foreground/80 font-sans">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
