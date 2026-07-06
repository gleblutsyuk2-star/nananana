"use client";

import React, { useState, useEffect } from "react";
import { List, X } from "@phosphor-icons/react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Проекты", href: "#work" },
    { label: "Обо мне", href: "#about" },
    { label: "Услуги", href: "#services" },
    { label: "Процесс", href: "#process" },
    { label: "Контакты", href: "#contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "h-16 bg-background/80 backdrop-blur-md border-b border-foreground/5"
          : "h-20 bg-transparent"
      }`}
    >
      <div className="max-w-[1400px] h-full mx-auto px-6 md:px-12 lg:px-20 flex items-center justify-between">
        {/* Logo */}
        <a
          href="#"
          className="text-lg font-serif font-bold tracking-tight text-foreground hover:opacity-80 transition-opacity"
        >
          Глеб Ковалев
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-10 font-sans text-sm font-medium">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-muted hover:text-foreground transition-colors relative group py-2"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-full h-[1px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </a>
          ))}
        </nav>

        {/* CTA Button */}
        <div className="hidden lg:block font-sans">
          <a
            href="#contact"
            className="inline-flex items-center justify-center px-6 py-2.5 border border-foreground text-foreground text-xs font-semibold rounded-full hover:bg-foreground hover:text-background transition-all duration-300"
          >
            Обсудить проект
          </a>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-foreground focus:outline-none"
          aria-label={isOpen ? "Закрыть меню" : "Открыть меню"}
        >
          {isOpen ? <X className="w-6 h-6" /> : <List className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-16 left-0 w-full h-[calc(100vh-64px)] bg-background z-40 transition-transform duration-500 ease-in-out lg:hidden flex flex-col justify-between p-8 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col gap-6 font-sans text-2xl font-medium pt-8">
          {navLinks.map((link, i) => (
            <a
              key={link.label}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-foreground hover:text-accent transition-colors py-2 border-b border-foreground/5 flex items-center justify-between"
              style={{
                transitionDelay: `${i * 50}ms`,
              }}
            >
              <span>{link.label}</span>
              <span className="text-sm font-mono text-accent">0{i + 1}</span>
            </a>
          ))}
        </nav>

        <div className="flex flex-col gap-4 font-sans pb-12">
          <a
            href="#contact"
            onClick={() => setIsOpen(false)}
            className="w-full inline-flex items-center justify-center py-4 bg-foreground text-background text-sm font-medium rounded-full"
          >
            Обсудить проект
          </a>
          <div className="text-center text-xs text-muted mt-6 font-mono">
            © {new Date().getFullYear()} • Создано с душой
          </div>
        </div>
      </div>
    </header>
  );
}
