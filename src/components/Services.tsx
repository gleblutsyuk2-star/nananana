"use client";

import React from "react";
import { Browser, PaintBrush, Sparkle, TrendUp } from "@phosphor-icons/react";

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
  deliverables: string[];
}

export function Services() {
  const services: ServiceItem[] = [
    {
      icon: <PaintBrush className="w-8 h-8 text-accent" />,
      title: "Дизайн Интерфейсов (UI/UX)",
      description: "Создание эстетически выверенных интерактивных прототипов и дизайн-систем, которые подчеркивают ценности вашего бренда.",
      deliverables: ["Дизайн мобильных и десктопных приложений", "Проработка интерактивных прототипов в Figma", "Создание гибких UI-китов и дизайн-систем"],
    },
    {
      icon: <Browser className="w-8 h-8 text-accent" />,
      title: "Разработка на React & Next.js",
      description: "Создание отказоустойчивых веб-приложений с использованием современного стека: React Server Components, TypeScript и Tailwind CSS.",
      deliverables: ["Разработка на Next.js (App Router)", "Интеграция с безголовыми CMS (Headless)", "Написание поддерживаемого TypeScript кода"],
    },
    {
      icon: <Sparkle className="w-8 h-8 text-accent" />,
      title: "Интерактивный дизайн & Анимации",
      description: "Создание плавных интерфейсов с дорогими анимациями (GSAP, ScrollTrigger, Motion), вовлекающими пользователя в продукт.",
      deliverables: ["Scroll-based анимации и презентации", "Интерактивные переходы между страницами", "Микро-анимации состояний элементов"],
    },
    {
      icon: <TrendUp className="w-8 h-8 text-accent" />,
      title: "Оптимизация скорости & SEO",
      description: "Достижение максимальных показателей Core Web Vitals и оптимизация структуры под поисковые системы для лучшей видимости.",
      deliverables: ["Оптимизация показателей Lighthouse (100%)", "Настройка семантической верстки и метаданных", "Минимизация задержек рендеринга (INP, LCP)"],
    },
  ];

  return (
    <section
      id="services"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-background max-w-[1400px] mx-auto border-t border-foreground/5"
    >
      <div className="flex flex-col gap-12">
        {/* Title Section */}
        <div className="max-w-[65ch] text-left">
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-foreground select-none">
            Направления <span className="italic font-light text-accent">работы</span>.
          </h2>
          <p className="text-base md:text-lg text-muted mt-4 font-sans">
            Я предлагаю полный цикл создания цифровых продуктов — от концептуального проектирования до финальной разработки и поисковой оптимизации.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-foreground/10 border border-foreground/10 rounded-2xl overflow-hidden font-sans">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-background p-8 md:p-12 flex flex-col justify-between hover:bg-foreground/[0.01] transition-colors duration-300"
            >
              <div>
                <div className="mb-6">{service.icon}</div>
                <h3 className="text-xl md:text-2xl font-serif text-foreground mb-4">
                  {service.title}
                </h3>
                <p className="text-muted leading-relaxed text-sm md:text-base mb-8 max-w-[45ch]">
                  {service.description}
                </p>
              </div>

              <div className="border-t border-foreground/5 pt-6 mt-auto">
                <span className="text-xs uppercase tracking-wider text-accent font-semibold block mb-4">
                  Результаты
                </span>
                <ul className="space-y-2.5">
                  {service.deliverables.map((item, i) => (
                    <li
                      key={i}
                      className="text-xs md:text-sm text-foreground/80 flex items-center gap-2.5 font-medium"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-accent/60" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
