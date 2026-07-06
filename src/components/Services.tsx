"use client";

import React from "react";
import { ArrowRight } from "@phosphor-icons/react";

interface ServiceItem {
  index: string;
  title: string;
  description: string;
  mockup: React.ReactNode;
}

export function Services() {
  const services: ServiceItem[] = [
    {
      index: "01",
      title: "Лендинг",
      description: "Одностраничный сайт для продвижения услуги или продукта. Помогает привлекать клиентов и увеличивать продажи.",
      mockup: (
        /* Landing Mockup: Watch Brand Hero */
        <div className="w-full h-full bg-[#111111] p-4 flex flex-col justify-between relative overflow-hidden select-none text-white rounded-xl border border-white/5">
          {/* Header */}
          <div className="flex items-center justify-between text-[7px] opacity-75 font-sans">
            <span className="font-serif tracking-wider font-bold">AETERNA</span>
            <div className="flex gap-2">
              <span>Коллекция</span>
              <span>О бренде</span>
            </div>
          </div>

          {/* Body */}
          <div className="my-auto flex flex-col items-center text-center gap-1.5 pt-2">
            <span className="text-[5px] uppercase tracking-widest text-[#B4A48D]">Swiss Made</span>
            <h5 className="font-serif text-sm tracking-wider font-normal leading-tight">
              Искусство времени
            </h5>
            <span className="text-[6px] opacity-60 max-w-[80%] leading-normal">
              Швейцарская точность и безупречный дизайн для ценителей.
            </span>
          </div>

          {/* Central CSS Watch Dial Graphic */}
          <div className="absolute right-[-10px] bottom-[-15px] w-20 h-20 rounded-full border border-[#B4A48D]/30 bg-black flex items-center justify-center shadow-lg opacity-85">
            <div className="w-16 h-16 rounded-full border border-[#B4A48D]/15 relative flex items-center justify-center">
              {/* Dial marks */}
              <span className="absolute top-0.5 text-[5px] text-[#B4A48D]/70 font-serif">XII</span>
              <span className="absolute bottom-0.5 text-[5px] text-[#B4A48D]/70 font-serif">VI</span>
              {/* Watch hands */}
              <div className="absolute w-[1px] h-6 bg-[#B4A48D] origin-bottom bottom-1/2 rotate-[45deg]" />
              <div className="absolute w-[1px] h-4 bg-[#B4A48D]/70 origin-bottom bottom-1/2 rotate-[-60deg]" />
              {/* Center pin */}
              <div className="w-1.5 h-1.5 rounded-full bg-[#B4A48D] z-10" />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-[6px] border-t border-white/5 pt-2">
            <span className="text-[#B4A48D] font-mono">Смотреть коллекцию →</span>
            <span className="opacity-50">next.js</span>
          </div>
        </div>
      )
    },
    {
      index: "02",
      title: "Корпоративный сайт",
      description: "Многостраничный сайт для компании с удобной структурой, информацией об услугах и кейсами.",
      mockup: (
        /* Corporate Mockup: Architectural Villa website */
        <div className="w-full h-full bg-[#FAF8F5] p-4 flex flex-col justify-between relative overflow-hidden select-none text-[#111111] rounded-xl border border-foreground/5">
          {/* Header */}
          <div className="flex items-center justify-between text-[7px] text-[#111111]/70 font-sans">
            <span className="font-bold tracking-tight">FORMA.</span>
            <div className="flex gap-2">
              <span>Проекты</span>
              <span>Контакты</span>
            </div>
          </div>

          {/* Body */}
          <div className="my-auto flex flex-col items-start text-left gap-1 pt-2 max-w-[65%]">
            <span className="text-[5px] font-mono uppercase tracking-wider text-muted">Архитектурное бюро</span>
            <h5 className="font-sans text-[11px] font-bold text-foreground leading-tight">
              Архитектура в деталях
            </h5>
            <span className="text-[6px] text-muted leading-relaxed font-light mt-1">
              Проектируем современные виллы и общественные пространства.
            </span>
          </div>

          {/* Architectural Concrete block graphics */}
          <div className="absolute right-2 bottom-6 w-[70px] h-[55px] flex flex-col gap-1 items-end opacity-90">
            <div className="w-[50px] h-[30px] bg-[#EBE9E4] rounded shadow-sm flex items-center justify-center">
              <div className="w-[42px] h-[22px] border border-white/40 border-dashed rounded" />
            </div>
            <div className="w-[65px] h-[20px] bg-[#D9D7D2] rounded shadow-sm flex justify-between px-1.5 items-center">
              <span className="w-2 h-2 rounded-full bg-white/50" />
              <span className="w-6 h-[2px] bg-white/40" />
            </div>
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between text-[6px] border-t border-foreground/5 pt-2">
            <span className="font-semibold">Обсудить проект →</span>
            <span className="text-muted">figma + next.js</span>
          </div>
        </div>
      )
    },
    {
      index: "03",
      title: "Редизайн сайта",
      description: "Обновлю дизайн и структуру вашего сайта, сделаю его современным, удобным и эффективным.",
      mockup: (
        /* Redesign Mockup: Old vs New site split screen */
        <div className="w-full h-full bg-white flex rounded-xl border border-foreground/5 overflow-hidden relative select-none">
          {/* Left Panel: Old website */}
          <div className="w-[40%] bg-[#E5E5E5] p-3 flex flex-col justify-between border-r border-foreground/5 text-[#666666]">
            <div>
              <span className="text-[5px] font-mono font-bold tracking-wider opacity-60">СТАРЫЙ САЙТ</span>
              <div className="w-full h-[6px] bg-[#D0D0D0] rounded mt-2" />
              <div className="w-[80%] h-[4px] bg-[#D0D0D0] rounded mt-1" />
              <div className="w-[50%] h-[4px] bg-[#D0D0D0] rounded mt-1" />
            </div>
            <div className="w-10 h-3 bg-[#C4C4C4] rounded flex items-center justify-center">
              <div className="w-6 h-[2px] bg-[#B0B0B0] rounded" />
            </div>
          </div>

          {/* Right Panel: New website */}
          <div className="w-[60%] bg-[#161616] p-3 flex flex-col justify-between text-white relative">
            <div>
              <div className="flex items-center justify-between text-[5px] text-accent/90 font-mono">
                <span>НОВЫЙ САЙТ</span>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </div>
              <h5 className="font-sans text-[7.5px] font-bold text-white leading-normal mt-2">
                Создаем пространства для жизни
              </h5>
              <div className="w-[45%] h-[1px] bg-accent/40 mt-1.5" />
            </div>
            
            {/* Mock new dark design interactive button */}
            <div className="w-12 h-3.5 bg-accent text-[5px] text-foreground font-bold rounded flex items-center justify-center shadow-sm">
              Подробнее
            </div>

            {/* Glowing background hint */}
            <div className="absolute right-[-10px] bottom-[-10px] w-12 h-12 rounded-full bg-accent/20 blur-xl pointer-events-none" />
          </div>
        </div>
      )
    }
  ];

  return (
    <section
      id="services"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-background max-w-[1400px] mx-auto border-t border-foreground/5"
    >
      <div className="flex flex-col gap-12">
        {/* Title Section (Left-aligned, no paragraph) */}
        <div className="text-left">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-2 font-sans">
            Услуги —
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight text-foreground select-none">
            Что я могу для вас сделать
          </h2>
        </div>

        {/* Services 3-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.index}
              className="group bg-white p-8 md:p-10 flex flex-col justify-between rounded-[28px] md:rounded-[36px] border border-foreground/5 hover:border-accent/20 hover:shadow-xl transition-all duration-500 ease-out hover:-translate-y-1.5"
            >
              <div className="flex flex-col text-left">
                {/* Index prefix */}
                <span className="font-mono text-xs text-accent font-medium">
                  {service.index}
                </span>
                
                {/* Title */}
                <h3 className="text-xl md:text-2xl font-semibold text-foreground mt-4 mb-3 tracking-tight group-hover:text-accent transition-colors duration-300">
                  {service.title}
                </h3>
                
                {/* Description */}
                <p className="text-muted leading-relaxed text-sm font-light mb-8 max-w-[32ch] min-h-[60px]">
                  {service.description}
                </p>
              </div>

              {/* Service Mockup Graphic */}
              <div className="w-full aspect-[1.5] rounded-2xl overflow-hidden bg-background mb-8 relative p-1 shadow-inner border border-foreground/[0.03] transition-all duration-500 group-hover:shadow-md">
                {service.mockup}
              </div>

              {/* Bottom "Read More" button */}
              <a
                href="#contact"
                className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-semibold text-foreground hover:text-accent transition-colors font-sans w-fit"
              >
                <span>Подробнее</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
