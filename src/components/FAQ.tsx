"use client";

import React, { useState } from "react";
import { CaretDown } from "@phosphor-icons/react";

interface FAQItem {
  question: string;
  answer: string;
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs: FAQItem[] = [
    {
      question: "Каковы средние сроки разработки проекта?",
      answer: "Обычно разработка уникального веб-интерфейса занимает от 4 до 8 недель. Это включает исследование, дизайн UI/UX, программирование и отладку анимаций. Точные сроки зависят от масштаба проекта.",
    },
    {
      question: "Можете ли вы работать с моим готовым дизайном в Figma?",
      answer: "Да, конечно. Я могу взять на себя исключительно разработку на Next.js и интеграцию анимаций GSAP, точно воссоздавая ваш дизайн по методологии Pixel-Perfect.",
    },
    {
      question: "Какова стоимость создания сайта?",
      answer: "Каждый проект оценивается индивидуально, исходя из его сложности, требований к интерактивности и функционала. После детального обсуждения ваших задач я предоставлю подробное коммерческое предложение с фиксированной стоимостью.",
    },
    {
      question: "Оказываете ли вы поддержку после запуска сайта?",
      answer: "Да, я предоставляю бесплатную техническую поддержку в течение 30 дней после релиза, чтобы гарантировать стабильность работы. Также возможна долгосрочная поддержка по ежемесячной подписке.",
    },
  ];

  return (
    <section
      id="faq"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-background max-w-[1400px] mx-auto border-t border-foreground/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Title */}
        <div className="lg:col-span-4">
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-foreground select-none">
            Вопросы <br className="hidden lg:block" />
            <span className="italic font-light text-accent">и ответы</span>.
          </h2>
          <p className="text-base text-muted mt-4 font-sans max-w-[30ch]">
            Если у вас остались другие вопросы, вы можете задать их лично через форму обратной связи.
          </p>
        </div>

        {/* FAQ List */}
        <div className="lg:col-span-8 flex flex-col gap-4 font-sans">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl border border-foreground/5 overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-left p-6 md:p-8 font-medium text-foreground hover:text-accent transition-colors duration-300"
                >
                  <span className="text-base md:text-lg pr-4 font-serif">
                    {faq.question}
                  </span>
                  <div
                    className={`p-1 border border-foreground/5 rounded-full bg-foreground/5 text-foreground transition-transform duration-300 ${
                      isOpen ? "rotate-180 bg-accent text-background border-accent" : ""
                    }`}
                  >
                    <CaretDown className="w-4 h-4" />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[200px] opacity-100 border-t border-foreground/5" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="p-6 md:p-8 text-muted leading-relaxed text-sm md:text-base">
                    {faq.answer}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
