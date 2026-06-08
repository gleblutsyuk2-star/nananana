"use client";

import React, { useState } from "react";
import { Plus, Minus } from "@phosphor-icons/react";

interface ProcessStep {
  number: string;
  title: string;
  description: string;
  details: string[];
}

export function Process() {
  const [activeStep, setActiveStep] = useState<number | null>(0);

  const steps: ProcessStep[] = [
    {
      number: "01",
      title: "Исследование и Проектирование",
      description: "Глубокое погружение в бизнес-задачи вашего продукта, анализ конкурентов и проектирование пользовательских сценариев (UX).",
      details: [
        "Интервью с ключевыми стейкхолдерами",
        "Создание информационной архитектуры",
        "Разработка интерактивных прототипов в Figma",
      ],
    },
    {
      number: "02",
      title: "Эстетика и Визуальный дизайн",
      description: "Создание уникального графического языка, подбор шрифтов, цветов и проработка интерактивных прототипов с акцентом на бренд.",
      details: [
        "Разработка визуальной концепции UI",
        "Проработка адаптивных сетчатых макетов",
        "Дизайн интерактивных состояний и переходов",
      ],
    },
    {
      number: "03",
      title: "Разработка и Анимация",
      description: "Перевод дизайна в чистый, производительный код с использованием Next.js, TypeScript, Tailwind CSS и сложных анимаций GSAP.",
      details: [
        "Верстка по методологии Pixel-Perfect",
        "Реализация анимаций скролла (GSAP ScrollTrigger)",
        "Оптимизация производительности (Lighthouse 100/100)",
      ],
    },
    {
      number: "04",
      title: "Тестирование и Запуск",
      description: "Проверка качества, кроссбраузерное тестирование, оптимизация доступности (A11y) и публикация проекта на надежном хостинге.",
      details: [
        "Кроссбраузерный аудит (Safari, Chrome, Firefox)",
        "Проверка на контрастность цветов и доступность",
        "Деплой на Vercel/Netlify и подключение домена",
      ],
    },
  ];

  return (
    <section
      id="process"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-background max-w-[1400px] mx-auto border-t border-foreground/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Title */}
        <div className="lg:col-span-5 sticky top-28">
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-foreground select-none">
            Рабочий <br />
            <span className="italic font-light text-accent">процесс</span>.
          </h2>
          <p className="text-base text-muted mt-6 max-w-[35ch] font-sans">
            Каждый шаг прозрачен, выверен и направлен на достижение наилучшего результата для вашего бизнеса.
          </p>
        </div>

        {/* Right Accordion List */}
        <div className="lg:col-span-7 flex flex-col font-sans">
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <div
                key={step.number}
                className="border-b border-foreground/10 py-6 last:border-b-0"
              >
                <button
                  onClick={() => setActiveStep(isActive ? null : index)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <div className="flex items-center gap-6">
                    <span className="font-mono text-sm text-accent font-medium">
                      {step.number}
                    </span>
                    <h3 className="text-xl md:text-2xl font-serif text-foreground group-hover:text-accent transition-colors duration-300">
                      {step.title}
                    </h3>
                  </div>
                  <div className="p-2 border border-foreground/5 rounded-full bg-foreground/5 text-foreground hover:bg-accent hover:text-background transition-colors duration-300">
                    {isActive ? (
                      <Minus className="w-4 h-4" />
                    ) : (
                      <Plus className="w-4 h-4" />
                    )}
                  </div>
                </button>

                {/* Animated collapse container */}
                <div
                  className={`overflow-hidden transition-all duration-500 ease-in-out ${
                    isActive ? "max-h-[300px] opacity-100 mt-6" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="text-muted leading-relaxed max-w-[55ch] text-sm md:text-base">
                    {step.description}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {step.details.map((detail, dIdx) => (
                      <li
                        key={dIdx}
                        className="flex items-center gap-3 text-xs md:text-sm text-foreground/80 font-medium"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        {detail}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
