"use client";

import React from "react";
import Image from "next/image";

export function TabletMockup() {
  return (
    <div className="relative w-full max-w-[640px] mx-auto select-none">
      {/* Tablet Body (Bezel & Frame) */}
      <div className="tablet-frame opacity-0 relative w-full aspect-[4/3] bg-neutral-950 rounded-[2rem] sm:rounded-[2.5rem] p-3 sm:p-4 md:p-5 shadow-2xl border border-neutral-800 flex flex-col justify-between overflow-visible">
        {/* Glossy Bezel shine & camera dot */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-neutral-800 mt-1 sm:mt-2 z-20" />
        
        {/* Screen container */}
        <div className="relative w-full h-full bg-[#F5F2ED] rounded-[1.25rem] sm:rounded-[1.75rem] shadow-inner p-3 sm:p-4 md:p-6 flex flex-col justify-between overflow-visible border border-black/5">
          
          {/* Mini Header */}
          <div className="flex items-center justify-between w-full border-b border-foreground/5 pb-2 sm:pb-3">
            {/* Mini Logo */}
            <div className="mini-logo opacity-0 text-[8px] sm:text-xs font-serif font-bold tracking-wider text-foreground">
              DENTAL ATELIER
            </div>
            {/* Mini Nav Links */}
            <div className="mini-nav opacity-0 flex gap-2 sm:gap-3.5 text-[5px] sm:text-[7.5px] font-sans text-muted font-semibold">
              <span className="hover:text-accent cursor-pointer transition-colors">Услуги</span>
              <span className="hover:text-accent cursor-pointer transition-colors">Врачи</span>
              <span className="hover:text-accent cursor-pointer transition-colors">Цены</span>
              <span className="hover:text-accent cursor-pointer transition-colors">Контакты</span>
            </div>
            {/* Contact Phone & Mini Button */}
            <div className="flex items-center gap-2 sm:gap-3">
              <span className="mini-phone opacity-0 hidden md:inline text-[5.5px] sm:text-[7.5px] font-mono text-muted">+7 495 123-45-67</span>
              <div className="mini-btn opacity-0 px-2 py-0.5 sm:px-3 sm:py-1 bg-foreground text-[#F5F2ED] text-[5px] sm:text-[7.5px] font-sans uppercase tracking-wider rounded-full font-semibold cursor-pointer hover:bg-accent hover:text-foreground transition-all">
                Запись
              </div>
            </div>
          </div>

          {/* Mini Hero Layout */}
          <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center my-auto flex-1 py-1 sm:py-2">
            {/* Left side: tag, headline, description, features list, buttons */}
            <div className="col-span-7 flex flex-col gap-1.5 sm:gap-2.5 text-left">
              {/* Mini Tag */}
              <div className="mini-tag opacity-0 self-start px-1.5 py-0.5 border border-accent/30 rounded-full bg-accent/5 text-[4.5px] sm:text-[6px] font-mono uppercase tracking-wider text-accent font-bold">
                • Авторская стоматология в Москве •
              </div>
              {/* Mini Headline */}
              <h1 className="mini-title opacity-0 text-[9px] xs:text-[11px] sm:text-sm md:text-base lg:text-[13px] xl:text-[17px] font-serif text-foreground font-medium leading-tight">
                Создаем улыбки, которые <span className="italic font-light text-accent">вдохновляют</span>.
              </h1>
              {/* Mini Description text */}
              <p className="mini-desc opacity-0 text-[5.5px] xs:text-[6.5px] sm:text-[8px] lg:text-[7.5px] xl:text-[9.5px] text-muted max-w-[95%] leading-relaxed font-sans font-medium">
                Швейцарские технологии, собственная зуботехническая лаборатория и безболезненное лечение под микроскопом с пожизненной гарантией.
              </p>
              {/* Mini Features List */}
              <div className="mini-features opacity-0 flex flex-wrap gap-x-2 gap-y-0.5 text-[4.5px] sm:text-[6.5px] text-foreground/75 font-sans font-medium">
                <span className="flex items-center gap-0.5"><span className="w-1 h-1 rounded-full bg-accent" />Без боли (седация)</span>
                <span className="flex items-center gap-0.5"><span className="w-1 h-1 rounded-full bg-accent" />3D-моделирование</span>
                <span className="flex items-center gap-0.5"><span className="w-1 h-1 rounded-full bg-accent" />Гарантия 5 лет</span>
              </div>
              {/* Mini Buttons */}
              <div className="mini-ctas opacity-0 flex gap-1.5 sm:gap-2 mt-0.5 sm:mt-1 text-[5px] sm:text-[7px] font-sans font-semibold">
                <span className="px-2.5 py-1 bg-foreground text-[#F5F2ED] rounded-full cursor-pointer hover:bg-accent transition-colors">
                  Консультация
                </span>
                <span className="px-2.5 py-1 border border-foreground/20 text-foreground rounded-full cursor-pointer hover:border-foreground transition-colors">
                  Наши работы
                </span>
              </div>
            </div>

            {/* Right side: image card & ratings badge */}
            <div className="col-span-5 flex flex-col gap-1.5 sm:gap-2 justify-center">
              <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden shadow-sm mini-image opacity-0 bg-white border border-foreground/5 p-0.5 sm:p-1">
                <div className="relative w-full h-full rounded-sm sm:rounded-md overflow-hidden bg-neutral-200">
                  <Image
                    src="/dental_clinic.png"
                    alt="Эстетическая стоматология"
                    fill
                    sizes="(max-width: 640px) 150px, 200px"
                    className="object-cover"
                  />
                </div>
              </div>
              {/* Mini Rating Badge */}
              <div className="mini-rating opacity-0 flex items-center justify-between text-[4.5px] sm:text-[6.5px] text-muted border-t border-foreground/5 pt-1.5 font-sans font-medium">
                <span className="flex items-center gap-0.5">Яндекс Карта ★ 5.0</span>
                <span>280+ отзывов</span>
              </div>
            </div>
          </div>

          {/* Mini Bottom bar */}
          <div className="w-full flex justify-center pt-1">
            <span className="w-4 sm:w-8 h-[2px] bg-foreground/10 rounded-full" />
          </div>
          
        </div>
      </div>

      {/* Decorative shadows under the tablet */}
      <div className="absolute -bottom-4 sm:-bottom-6 left-[10%] right-[10%] h-4 sm:h-6 bg-black/15 blur-xl rounded-full -z-10 animate-pulse" />
    </div>
  );
}
