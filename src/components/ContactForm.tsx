"use client";

import React, { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react";

export function ContactForm() {
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    projectType: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-36 px-6 md:px-12 lg:px-20 bg-background max-w-[1400px] mx-auto border-t border-foreground/5"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
        {/* Left */}
        <div className="lg:col-span-5">
          <h2 className="text-4xl md:text-6xl font-serif leading-tight text-foreground select-none">
            Давайте создадим{" "}
            <span className="italic font-light text-accent">что-то выдающееся</span>{" "}
            вместе.
          </h2>
          <p className="text-base text-muted mt-8 font-sans leading-relaxed max-w-[38ch]">
            Расскажите мне о вашем проекте — и я свяжусь с вами в течение 24 часов с персонализированным предложением.
          </p>
          <div className="mt-12 flex flex-col gap-4 font-sans">
            <a href="mailto:hello@example.com" className="text-sm text-muted hover:text-accent transition-colors flex items-center gap-2 group">
              <span className="text-xs font-mono uppercase tracking-widest">Email</span>
              <span className="ml-4 group-hover:translate-x-1 transition-transform">hello@example.com</span>
            </a>
            <a href="https://t.me/username" className="text-sm text-muted hover:text-accent transition-colors flex items-center gap-2 group">
              <span className="text-xs font-mono uppercase tracking-widest">Telegram</span>
              <span className="ml-2 group-hover:translate-x-1 transition-transform">@username</span>
            </a>
          </div>
        </div>

        {/* Right — Form */}
        <div className="lg:col-span-7 font-sans">
          {submitted ? (
            <div className="flex flex-col items-start justify-start py-16">
              <div className="w-12 h-12 rounded-full bg-accent/15 flex items-center justify-center mb-6">
                <span className="text-accent text-xl">✓</span>
              </div>
              <h3 className="text-2xl font-serif text-foreground mb-4">Сообщение отправлено!</h3>
              <p className="text-muted leading-relaxed max-w-[40ch]">
                Спасибо за ваше обращение. Я свяжусь с вами в течение 24 часов, чтобы обсудить детали проекта.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label htmlFor="name" className="text-xs uppercase tracking-widest text-muted font-medium">
                    Ваше имя <span className="text-accent">*</span>
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Иван Иванов"
                    className="bg-white border border-foreground/10 rounded-xl px-5 py-4 text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className="text-xs uppercase tracking-widest text-muted font-medium">
                    Email <span className="text-accent">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formState.email}
                    onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                    placeholder="ivan@company.ru"
                    className="bg-white border border-foreground/10 rounded-xl px-5 py-4 text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="projectType" className="text-xs uppercase tracking-widest text-muted font-medium">
                  Тип проекта
                </label>
                <select
                  id="projectType"
                  value={formState.projectType}
                  onChange={(e) => setFormState({ ...formState, projectType: e.target.value })}
                  className="bg-white border border-foreground/10 rounded-xl px-5 py-4 text-foreground text-sm focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200 appearance-none"
                >
                  <option value="">Выберите направление</option>
                  <option value="website">Корпоративный сайт</option>
                  <option value="portfolio">Портфолио</option>
                  <option value="webapp">Веб-приложение</option>
                  <option value="landing">Лендинг</option>
                  <option value="other">Другое</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-xs uppercase tracking-widest text-muted font-medium">
                  Расскажите о проекте <span className="text-accent">*</span>
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Опишите вашу идею, цели и примерные сроки..."
                  className="bg-white border border-foreground/10 rounded-xl px-5 py-4 text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent/30 transition-all duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className="group self-start inline-flex items-center justify-center gap-3 px-8 py-4 bg-foreground text-background text-sm font-medium rounded-full hover:bg-accent hover:text-foreground transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
              >
                Отправить заявку
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
