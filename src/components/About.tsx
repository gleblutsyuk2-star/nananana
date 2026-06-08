import React from "react";

export function About() {
  return (
    <section
      id="about"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-background max-w-[1400px] mx-auto border-t border-foreground/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Headline */}
        <div className="lg:col-span-6">
          <h2 className="text-4xl md:text-6xl font-serif leading-tight tracking-tight text-foreground select-none">
            Создаем интерфейсы, которые приятно{" "}
            <span className="italic font-light text-accent">чувствовать</span> и{" "}
            <span className="italic font-light text-accent">использовать</span>.
          </h2>
        </div>

        {/* Right: Detailed text & stats */}
        <div className="lg:col-span-6 flex flex-col gap-8 text-left font-sans">
          <p className="text-base md:text-lg text-muted leading-relaxed max-w-[60ch]">
            Мой подход основан на слиянии инженерной дисциплины и визуальной эстетики. Я не просто верстаю макеты — я проектирую цифровую архитектуру, которая загружается мгновенно, работает плавно на любых устройствах и вызывает эмоции у пользователей.
          </p>
          <p className="text-base text-muted leading-relaxed max-w-[60ch]">
            Вместе с вами мы превращаем сложные бизнес-задачи в простые, изящные и эффективные решения. Каждый пиксель, каждая строка кода и микро-анимация имеют свою цель: помочь вашему продукту выделиться на рынке.
          </p>

          {/* Minimalist values row */}
          <div className="grid grid-cols-2 gap-8 pt-8 border-t border-foreground/5">
            <div>
              <div className="text-4xl md:text-5xl font-serif text-foreground font-light">
                5+
              </div>
              <div className="text-xs uppercase tracking-wider text-muted mt-2 font-mono">
                Лет опыта в индустрии
              </div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-serif text-foreground font-light">
                100%
              </div>
              <div className="text-xs uppercase tracking-wider text-muted mt-2 font-mono">
                Внимания к деталям
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
