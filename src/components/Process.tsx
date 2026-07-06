"use client";

import React, { useState, useEffect, useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

// Register useGSAP plugin
gsap.registerPlugin(useGSAP);

interface Stage {
  number: string;
  stageLabel: string;
  title: string;
  subtitle: string;
  details: string;
  result: string;
  duration: string;
}

export function Process() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const stages: Stage[] = [
    {
      number: "01",
      stageLabel: "ЭТАП 01",
      title: "Знакомство и ТЗ",
      subtitle: "Созваниваемся, обсуждаем цели вашего бизнеса, требования к сайту и составляем ТЗ.",
      details: "Мы детально обсуждаем ваш проект, цели, задачи и пожелания. Я анализирую конкурентов в вашей нише, фиксирую требования к страницам, формам и интеграциям, после чего формирую подробное техническое задание (ТЗ) со сметой и календарным планом.",
      result: "Чёткое понимание задач, готовое ТЗ и план дальнейшей работы.",
      duration: "1–2 дня"
    },
    {
      number: "02",
      stageLabel: "ЭТАП 02",
      title: "Дизайн и структура",
      subtitle: "Разрабатываю логическую структуру будущего сайта и рисуем дизайн в Figma.",
      details: "Создаю удобную карту переходов и пользовательских путей (UX), затем разрабатываю индивидуальный визуальный стиль и детальный интерфейс всех страниц сайта (UI). Готовлю адаптивные макеты под планшеты и смартфоны для полного согласования с вами.",
      result: "Интерактивный прототип и готовый дизайн-макет в Figma, утвержденный вами.",
      duration: "3–7 дней"
    },
    {
      number: "03",
      stageLabel: "ЭТАП 03",
      title: "Разработка",
      subtitle: "Верстаю сайт на современном быстром движке, настраиваю интеграции.",
      details: "Делаю чистую, быструю и адаптивную верстку на Next.js / React с использованием Tailwind CSS. Настраиваю формы обратной связи, Telegram-уведомления о новых заявках, подключаю интерактивные элементы и оптимизирую скорость загрузки страниц.",
      result: "Полностью рабочий, быстрый и адаптивный сайт на хостинге, готовый к запуску.",
      duration: "5–12 дней"
    },
    {
      number: "04",
      stageLabel: "ЭТАП 04",
      title: "Запуск сайта",
      subtitle: "Тестирую сайт, подключаю домен, настраиваю базовое SEO и публикую.",
      details: "Провожу кроссбраузерное и мобильное тестирование, подключаю домен и настраиваю надежный хостинг. Интегрирую первичные поисковые настройки (SEO), подключаю Яндекс.Метрику для аналитики и передаю управление проектом.",
      result: "Запущенный сайт в сети, полностью готовый привлекать новых клиентов.",
      duration: "1–2 дня"
    }
  ];

  // GSAP Animation for card content transition on stage change
  useGSAP(() => {
    if (!cardRef.current) return;

    gsap.fromTo(
      cardRef.current.querySelectorAll(".animate-card-content"),
      { opacity: 0, y: 12 },
      { opacity: 1, y: 0, duration: 0.45, stagger: 0.05, ease: "power2.out" }
    );
  }, { dependencies: [activeIndex], scope: cardRef });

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
          stages.length - 1,
          Math.floor(progress * stages.length)
        );
        setActiveIndex(index);
      } else if (scrolled < 0) {
        setActiveIndex(0);
      } else if (scrolled > totalHeight) {
        setActiveIndex(stages.length - 1);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, [stages.length]);

  // Click scroll handler to scroll smoothly to the target stage position
  const handleStageClick = (idx: number) => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const scrollTop = window.scrollY;
    const containerTop = rect.top + scrollTop;
    const totalHeight = rect.height - window.innerHeight;
    const targetScroll = containerTop + (idx / stages.length) * totalHeight;

    window.scrollTo({
      top: targetScroll,
      behavior: "smooth"
    });
  };

  return (
    <div ref={containerRef} className="relative w-full bg-background h-[320vh]">
      
      {/* Sticky container wrapping the screen contents */}
      <div className="sticky top-0 min-h-screen md:h-screen w-full flex flex-col justify-center overflow-hidden py-12 md:py-0">
        <div className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 flex flex-col justify-center h-full gap-8 md:gap-12">
          
          {/* Section Header */}
          <div className="text-left flex-shrink-0">
            <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-2 font-sans">
              Процесс работы —
            </span>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-tight text-foreground select-none">
              Как проходит работа
            </h2>
          </div>

          {/* Main Grid: Selectors (Left) & Content Card (Right) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-16 lg:gap-24 items-start">
            
            {/* Left Column: Stage Index buttons */}
            <div className="md:col-span-4 lg:col-span-3 flex-shrink-0">
              
              {/* Desktop Vertical Layout */}
              <div className="hidden md:flex flex-col gap-[var(--vertical-gap)] pl-10 border-l border-foreground/10 relative py-2 text-left [--btn-height:64px] [--vertical-gap:32px] lg:[--btn-height:80px] lg:[--vertical-gap:40px]">
                {/* Vertical slider indicator bar */}
                <div 
                  className="absolute left-0 w-[2px] bg-foreground transition-all duration-500 ease-in-out"
                  style={{
                    height: "var(--btn-height)",
                    transform: `translateY(calc(${activeIndex} * (var(--btn-height) + var(--vertical-gap))))`
                  }}
                />
                {stages.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={stage.number}
                      onClick={() => handleStageClick(idx)}
                      className={`h-[var(--btn-height)] flex items-center font-sans text-5xl md:text-6xl lg:text-[76px] font-semibold transition-all duration-300 cursor-pointer ${
                        isActive ? "text-foreground scale-105 font-medium" : "text-foreground/25 hover:text-foreground/45"
                      }`}
                    >
                      {stage.number}
                    </button>
                  );
                })}
              </div>

              {/* Mobile Horizontal Layout */}
              <div className="flex md:hidden flex-row justify-between w-full border-b border-foreground/10 pb-4 relative mb-4">
                {/* Horizontal slider indicator bar */}
                <div 
                  className="absolute bottom-0 h-[2px] bg-foreground transition-all duration-500 ease-in-out"
                  style={{
                    width: "25%",
                    transform: `translateX(${activeIndex * 100}%)`
                  }}
                />
                {stages.map((stage, idx) => {
                  const isActive = idx === activeIndex;
                  return (
                    <button
                      key={stage.number}
                      onClick={() => handleStageClick(idx)}
                      className={`px-3 py-1 font-sans text-2xl font-semibold transition-all duration-300 cursor-pointer ${
                        isActive ? "text-foreground scale-105 font-medium" : "text-foreground/20"
                      }`}
                    >
                      {stage.number}
                    </button>
                  );
                })}
              </div>

            </div>

            {/* Right Column: Stage details Card */}
            <div ref={cardRef} className="md:col-span-8 lg:col-span-9 text-left">
              <div className="w-full bg-white rounded-[24px] md:rounded-[32px] border border-foreground/5 p-6 md:p-12 shadow-lg hover:shadow-xl transition-all duration-500 flex flex-col min-h-[380px] md:min-h-[460px] justify-between">
                
                {/* Card Top Info */}
                <div>
                  <span className="animate-card-content font-mono text-[10px] md:text-xs uppercase tracking-widest text-accent font-semibold block">
                    {stages[activeIndex].stageLabel}
                  </span>
                  
                  <h3 className="animate-card-content font-serif text-2xl md:text-4xl text-foreground font-semibold mt-3 md:mt-4 mb-2 md:mb-3 leading-tight">
                    {stages[activeIndex].title}
                  </h3>
                  
                  <p className="animate-card-content font-sans text-sm md:text-base text-muted leading-relaxed font-light max-w-[50ch]">
                    {stages[activeIndex].subtitle}
                  </p>
                </div>

                {/* Divider 1 */}
                <div className="animate-card-content w-full h-[1px] bg-foreground/10 my-6 md:my-8" />

                {/* Card Detailed Steps */}
                <div>
                  <span className="animate-card-content font-sans text-[9px] md:text-[10px] uppercase tracking-wider text-muted font-bold block mb-2 md:mb-3">
                    Что происходит на этом этапе
                  </span>
                  <p className="animate-card-content font-sans text-xs md:text-sm text-foreground/80 leading-relaxed font-light max-w-[62ch]">
                    {stages[activeIndex].details}
                  </p>
                </div>

                {/* Divider 2 */}
                <div className="animate-card-content w-full h-[1px] bg-foreground/10 my-6 md:my-8" />

                {/* Card Bottom: Results & Timeline grid */}
                <div className="animate-card-content grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8 text-left">
                  <div className="flex flex-col">
                    <span className="font-sans text-[9px] md:text-[10px] uppercase tracking-wider text-muted font-bold">
                      Результат
                    </span>
                    <span className="font-sans text-xs md:text-sm text-foreground/80 font-medium mt-1.5 leading-relaxed max-w-[32ch]">
                      {stages[activeIndex].result}
                    </span>
                  </div>
                  <div className="flex flex-col">
                    <span className="font-sans text-[9px] md:text-[10px] uppercase tracking-wider text-muted font-bold">
                      Срок
                    </span>
                    <span className="font-sans text-xs md:text-sm text-foreground/80 font-medium mt-1.5">
                      {stages[activeIndex].duration}
                    </span>
                  </div>
                </div>

              </div>
            </div>

          </div>
          
        </div>
      </div>

    </div>
  );
}
