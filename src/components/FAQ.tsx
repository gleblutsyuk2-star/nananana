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
      question: "Каковы средние сроки разработки сайта?",
      answer: "Создание лендинга под ключ занимает 5–10 рабочих дней. Более крупные корпоративные сайты разрабатываются за 2–4 недели, а интернет-магазины — от 3 до 5 недель в зависимости от каталога продукции.",
    },
    {
      question: "Можете ли вы сверстать сайт по моему макету в Figma?",
      answer: "Да, конечно. Я могу выполнить только техническую часть: сверстать ваш дизайн на Next.js / React пиксель в пиксель, настроить формы обратной связи и выгрузить сайт на хостинг.",
    },
    {
      question: "Какова стоимость создания сайта?",
      answer: "Итоговая стоимость зависит от сложности структуры, количества разделов и необходимых интеграций (оплата, CRM, калькуляторы). После обсуждения задачи я предложу несколько вариантов реализации под ваш бюджет.",
    },
    {
      question: "Оказываете ли вы поддержку после запуска сайта?",
      answer: "Да, после релиза я предоставляю 30 дней бесплатной технической поддержки: слежу за стабильностью работы, помогаю с вопросами администрирования и хостинга.",
    },
  ];

  return (
    <section
      id="faq"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-background max-w-[1400px] mx-auto border-t border-foreground/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 xl:gap-24 items-start">
        
        {/* Title (Aligned baseline with card content using lg:pt-6) */}
        <div className="lg:col-span-4 text-left lg:pt-6 lg:sticky lg:top-28">
          <span className="text-xs uppercase tracking-widest text-accent font-semibold block mb-2 font-sans">
            Частые вопросы —
          </span>
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-foreground select-none">
            Вопросы <br className="hidden lg:block" />
            <span className="italic font-light text-accent">и ответы</span>.
          </h2>
          <p className="text-sm md:text-base text-muted mt-4 font-sans max-w-[30ch]">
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
                className="bg-white rounded-[20px] md:rounded-[24px] border border-foreground/5 overflow-hidden transition-all duration-300 hover:shadow-md"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between text-left p-6 md:p-8 font-medium text-foreground hover:text-accent transition-colors duration-300 cursor-pointer"
                >
                  <span className="text-lg md:text-xl font-serif tracking-tight pr-4 font-medium">
                    {faq.question}
                  </span>
                  <div
                    className={`p-1.5 border border-foreground/5 rounded-full bg-foreground/5 text-foreground transition-transform duration-300 flex-shrink-0 ${
                      isOpen ? "rotate-180 bg-accent text-background border-accent" : ""
                    }`}
                  >
                    <CaretDown className="w-4 h-4" />
                  </div>
                </button>

                <div
                  className={`overflow-hidden transition-all duration-300 ease-in-out ${
                    isOpen ? "max-h-[300px] opacity-100 border-t border-foreground/5" : "max-h-0 opacity-0"
                  }`}
                >
                  <p className="p-6 md:p-8 pt-4 md:pt-4 text-muted/90 leading-relaxed text-sm md:text-base font-light">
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
