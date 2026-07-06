"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "@phosphor-icons/react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

// Register useGSAP plugin
gsap.registerPlugin(useGSAP);

interface Project {
  index: string;
  title: string;
  category: string;
  result: string;
  description: string;
  tags: string[];
  domain: string;
  mockBrand: string;
  mockHeadline: string;
  gradient: string;
}

export function SelectedWork() {
  const [activeIndex, setActiveIndex] = useState(0);
  const textRef = useRef<HTMLDivElement>(null);
  const lastWheelTime = useRef(0);
  const touchStart = useRef(0);

  const projects: Project[] = [
    {
      index: "01",
      title: "Стоматология «ДентЛайн»",
      category: "Медицинские услуги",
      result: "Обновлённый сайт → рост заявок на 40%",
      description: "Полный редизайн и техническое обновление. Разработали удобное онлайн-расписание врачей, форму быстрой записи и оптимизировали скорость загрузки до 0.8 секунд.",
      tags: ["Next.js", "Адаптивный UI", "Формы записи"],
      domain: "dentline.kovalev.dev",
      mockBrand: "ДентЛайн",
      mockHeadline: "Здоровая улыбка с первой консультации",
      gradient: "from-[#E0F2F1] to-[#B2DFDB]"
    },
    {
      index: "02",
      title: "Коттеджный поселок «ДомСтрой»",
      category: "Недвижимость",
      result: "Продающий лендинг → конверсия 4.8%",
      description: "Лендинг для продажи домов премиум-класса. Спроектировали интерактивную карту поселка с выбором участков, 3D-планировки коттеджей и квиз-калькулятор стоимости.",
      tags: ["React", "Интерактивная карта", "Калькулятор"],
      domain: "domstroy.kovalev.dev",
      mockBrand: "ДомСтрой",
      mockHeadline: "Премиальные дома в окружении природы",
      gradient: "from-[#FDFBF7] to-[#EAE5D9]"
    },
    {
      index: "03",
      title: "Юридическое бюро «Ковалев и партнёры»",
      category: "B2B услуги",
      result: "Многостраничный сайт → рост звонков в 2 раза",
      description: "Строгий и презентабельный сайт для юридической фирмы. Проработали удобный блог с судебной практикой, страницы адвокатов и калькулятор судебных пошлин.",
      tags: ["Next.js", "SEO оптимизация", "Блог"],
      domain: "kovalev-lawyers.ru",
      mockBrand: "Ковалев & Партнеры",
      mockHeadline: "Профессиональная правовая защита вашего бизнеса",
      gradient: "from-[#ECEFF1] to-[#CFD8DC]"
    },
    {
      index: "04",
      title: "Студия флористики «Флора»",
      category: "E-commerce",
      result: "Интернет-магазин → рост продаж на 50%",
      description: "Удобный интернет-магазин с каталогом букетов. Реализовали корзину в один клик, интеграцию онлайн-оплаты через СБП и авто-расчет стоимости курьерской доставки.",
      tags: ["E-commerce", "Интеграция СБП", "Корзина"],
      domain: "flora-flowers.ru",
      mockBrand: "Флора",
      mockHeadline: "Авторские букеты с доставкой за 2 часа",
      gradient: "from-[#FFF3E0] to-[#FFE0B2]"
    },
  ];

  // GSAP animation for text change
  useGSAP(() => {
    if (!textRef.current) return;

    gsap.fromTo(
      textRef.current.querySelectorAll(".animate-text"),
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.5, stagger: 0.08, ease: "power2.out" }
    );
  }, { dependencies: [activeIndex], scope: textRef });

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      if (
        activeEl &&
        (activeEl.tagName === "INPUT" ||
          activeEl.tagName === "TEXTAREA" ||
          activeEl.getAttribute("contenteditable") === "true")
      ) {
        return;
      }

      if (e.key === "ArrowRight") {
        setActiveIndex((prev) => (prev + 1) % projects.length);
      } else if (e.key === "ArrowLeft") {
        setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [projects.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + projects.length) % projects.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % projects.length);
  };

  // Touch Swipe Navigation
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const touchEnd = e.changedTouches[0].clientX;
    const diff = touchStart.current - touchEnd;
    if (Math.abs(diff) > 50) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  // Mouse Wheel Navigation
  const handleWheel = (e: React.WheelEvent) => {
    const now = Date.now();
    if (now - lastWheelTime.current < 900) return;

    const threshold = 40;
    if (Math.abs(e.deltaX) > threshold) {
      if (e.deltaX > 0) {
        handleNext();
        lastWheelTime.current = now;
      } else {
        handlePrev();
        lastWheelTime.current = now;
      }
    } else if (Math.abs(e.deltaY) > threshold) {
      // Horizontal behavior for mouse wheel if user scrolls vertically on the slider
      if (e.deltaY > 0) {
        handleNext();
        lastWheelTime.current = now;
      } else {
        handlePrev();
        lastWheelTime.current = now;
      }
    }
  };

  return (
    <section id="work" className="py-24 md:py-36 bg-background border-t border-foreground/5 overflow-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
        
        {/* Section Header */}
        <div className="max-w-[60ch] text-left mb-16">
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-foreground select-none">
            Избранные <span className="italic font-light text-accent">проекты</span>.
          </h2>
          <p className="text-base text-muted mt-4 font-sans">
            Реальные результаты работы: сайты, которые не просто красиво выглядят, но и приводят клиентов в бизнес.
          </p>
        </div>

        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Project Info */}
          <div ref={textRef} className="lg:col-span-5 flex flex-col text-left min-h-[420px] justify-between">
            <div>
              {/* Category */}
              <span className="animate-text text-xs font-mono uppercase tracking-widest text-accent font-semibold mb-3 block">
                {projects[activeIndex].category}
              </span>

              {/* Title */}
              <h3 className="animate-text text-4xl md:text-5xl font-serif text-foreground mb-4 tracking-tight leading-tight">
                {projects[activeIndex].title}
              </h3>

              {/* Result Badge */}
              <div className="animate-text text-xs font-sans font-medium text-foreground/80 mb-6 bg-foreground/[0.03] py-2 px-3.5 rounded-lg border-l-2 border-accent self-start inline-block">
                Результат: {projects[activeIndex].result}
              </div>

              {/* Description */}
              <p className="animate-text text-sm md:text-base text-muted leading-relaxed mb-8 font-light max-w-[45ch]">
                {projects[activeIndex].description}
              </p>
            </div>

            <div>
              {/* Tech Tags */}
              <div className="animate-text flex flex-wrap gap-1.5 mb-8">
                {projects[activeIndex].tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1.5 rounded-lg border border-foreground/10 bg-white/40 text-[10px] md:text-xs font-mono text-muted shadow-sm"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* View Project Button */}
              <div className="animate-text">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-white border border-foreground/10 text-foreground text-xs md:text-sm font-semibold rounded-xl hover:bg-foreground hover:text-background active:scale-[0.98] transition-all duration-300 shadow-sm group"
                >
                  <span>Смотреть проект</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Cards Slider */}
          <div 
            className="lg:col-span-7 relative overflow-hidden w-full select-none"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            onWheel={handleWheel}
          >
            <div 
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] gap-[var(--card-gap)]"
              style={{
                transform: `translateX(calc(-1 * ${activeIndex} * (var(--card-width) + var(--card-gap))))`,
                "--card-width": "85%",
                "--card-gap": "4%",
              } as React.CSSProperties}
            >
              {projects.map((project, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={project.index}
                    className={`relative w-[var(--card-card)] flex-shrink-0 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] ${
                      isActive ? "scale-100 opacity-100" : "scale-[0.96] opacity-40 hover:opacity-60 cursor-pointer"
                    }`}
                    style={{ width: "var(--card-width)" }}
                    onClick={() => idx !== activeIndex && setActiveIndex(idx)}
                  >
                    {/* Browser Mockup Window */}
                    <div className="w-full aspect-[4/3] rounded-[24px] md:rounded-[32px] overflow-hidden border border-foreground/5 bg-white flex flex-col shadow-lg hover:shadow-xl transition-all duration-500">
                      
                      {/* Browser Address Bar */}
                      <div className="flex items-center gap-1.5 px-4 md:px-5 py-3 bg-[#EAE7E2] border-b border-foreground/5 flex-shrink-0">
                        {/* Red, Yellow, Green mock window dots */}
                        <div className="flex gap-1.5 flex-shrink-0">
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]" />
                          <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]" />
                        </div>
                        {/* Domain address input */}
                        <div className="flex-1 max-w-[280px] mx-auto bg-white/60 text-[9px] md:text-[10px] text-muted py-0.5 px-3 rounded text-center truncate font-mono">
                          {project.domain}
                        </div>
                      </div>

                      {/* Mockup Landing Page Body */}
                      <div className={`flex-1 w-full bg-gradient-to-br ${project.gradient} p-6 md:p-8 flex flex-col justify-between relative overflow-hidden select-none`}>
                        
                        {/* Header logo & menu */}
                        <div className="flex items-center justify-between text-foreground/80 font-sans text-[10px] md:text-xs">
                          <span className="font-semibold">{project.mockBrand}</span>
                          <div className="flex gap-3 text-[9px] md:text-[10px] opacity-70">
                            <span>Услуги</span>
                            <span>Кейсы</span>
                            <span>Контакты</span>
                          </div>
                        </div>

                        {/* Mid Headline */}
                        <div className="my-auto text-left flex flex-col gap-2 max-w-[80%]">
                          <span className="text-[9px] uppercase tracking-wider text-foreground/50 font-bold">{project.category}</span>
                          <h4 className="text-lg md:text-2xl font-serif text-foreground leading-tight font-medium">
                            {project.mockHeadline}
                          </h4>
                          <div className="w-12 h-0.5 bg-foreground/20 mt-1" />
                        </div>

                        {/* Footer details */}
                        <div className="flex items-end justify-between border-t border-foreground/5 pt-4">
                          <div className="flex flex-col text-left">
                            <span className="text-[8px] uppercase tracking-wider text-foreground/40 font-mono">Результат бизнеса</span>
                            <span className="text-[10px] md:text-xs font-semibold text-foreground">{project.result}</span>
                          </div>
                          <div className="px-3 py-1 bg-foreground text-background text-[9px] md:text-[10px] font-bold rounded-lg shadow-sm">
                            Сайт под ключ
                          </div>
                        </div>

                        {/* Soft premium visual light glow */}
                        <div className="absolute -right-20 -bottom-20 w-48 h-48 rounded-full bg-white/20 blur-3xl pointer-events-none" />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

        {/* Slider Bottom Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 mt-16 pt-8 border-t border-foreground/5 font-sans">
          
          {/* Navigation Arrows */}
          <div className="flex gap-4">
            <button 
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-foreground/10 flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-all duration-300 active:scale-95 cursor-pointer bg-white"
              aria-label="Предыдущий проект"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-foreground/10 flex items-center justify-center text-foreground hover:bg-foreground hover:text-background transition-all duration-300 active:scale-95 cursor-pointer bg-white"
              aria-label="Следующий проект"
            >
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {/* Progress Indicator Line */}
          <div className="flex-1 max-w-[240px] h-[2px] bg-foreground/10 relative overflow-hidden rounded-full mx-4">
            <div 
              className="h-full bg-accent absolute top-0 left-0 transition-all duration-500 ease-out"
              style={{ 
                width: `${100 / projects.length}%`,
                transform: `translateX(${activeIndex * 100}%)`
              }}
            />
          </div>

          {/* Mouse Wheel & Keyboard Hint */}
          <div className="text-xs text-muted font-light tracking-wide hidden md:block">
            Используйте ← → или колесо мыши
          </div>

        </div>

      </div>
    </section>
  );
}
