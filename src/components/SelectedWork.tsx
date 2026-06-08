"use client";

import React from "react";
import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { StickyStack } from "./StickyStack";

interface ProjectCardProps {
  index: string;
  title: string;
  category: string;
  year: string;
  description: string;
  tags: string[];
  imageUrl: string;
  color: string;
}

function ProjectCard({ index, title, category, year, description, tags, imageUrl, color }: ProjectCardProps) {
  return (
    <div
      className="w-full max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20"
    >
      <div
        className="rounded-3xl overflow-hidden p-8 md:p-12 lg:p-16 min-h-[70dvh] flex flex-col md:flex-row items-end gap-12"
        style={{ backgroundColor: color }}
      >
        {/* Left info */}
        <div className="flex-1 flex flex-col justify-between h-full gap-8">
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-foreground/50">
            <span>{index}</span>
            <span>{year}</span>
          </div>

          <div className="mt-auto">
            <div className="text-xs font-mono uppercase tracking-widest text-foreground/50 mb-4">{category}</div>
            <h3 className="text-4xl md:text-6xl font-serif text-foreground leading-tight mb-6">{title}</h3>
            <p className="text-sm md:text-base text-foreground/60 leading-relaxed max-w-[42ch] font-sans mb-8">{description}</p>

            <div className="flex flex-wrap gap-2 mb-10">
              {tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full border border-foreground/15 text-xs font-mono text-foreground/70">
                  {tag}
                </span>
              ))}
            </div>

            <a
              href="#contact"
              className="group inline-flex items-center gap-2 text-sm font-medium text-foreground hover:text-accent transition-colors font-sans"
            >
              Подробнее
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          </div>
        </div>

        {/* Right image */}
        <div className="flex-1 w-full md:max-w-[50%] aspect-[4/3] relative rounded-2xl overflow-hidden shadow-lg">
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </div>
  );
}

export function SelectedWork() {
  const projects = [
    {
      index: "01",
      title: "Ваш Проект Здесь",
      category: "UI/UX Дизайн & Разработка",
      year: "2024",
      description: "Описание вашего первого проекта появится здесь после наполнения контентом. Расскажите о задаче, решении и результате.",
      tags: ["Next.js", "GSAP", "Tailwind CSS"],
      imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&h=600&q=80",
      color: "#EDE8E0",
    },
    {
      index: "02",
      title: "Второй Проект",
      category: "Веб-приложение",
      year: "2024",
      description: "Место для описания второго проекта. Добавьте скриншот, назовите технологии и расскажите о достигнутых результатах.",
      tags: ["React", "TypeScript", "API Integration"],
      imageUrl: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=800&h=600&q=80",
      color: "#E8EDE4",
    },
    {
      index: "03",
      title: "Третий Проект",
      category: "Брендинг & Дизайн",
      year: "2025",
      description: "Место для вашего третьего избранного кейса. Покажите лучшие результаты из вашего портфолио в этом разделе.",
      tags: ["Figma", "Motion Design", "Next.js"],
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&h=600&q=80",
      color: "#E8E4ED",
    },
  ];

  return (
    <section id="work" className="py-16 bg-background">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20 mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <h2 className="text-4xl md:text-5xl font-serif leading-tight text-foreground select-none">
            Избранные <span className="italic font-light text-accent">проекты</span>.
          </h2>
          <p className="text-sm text-muted font-sans max-w-[32ch] md:text-right">
            Скоро здесь появятся ваши реальные проекты. Нужно только заполнить контент.
          </p>
        </div>
      </div>

      <StickyStack
        cards={projects.map((project) => (
          <ProjectCard key={project.index} {...project} />
        ))}
      />
    </section>
  );
}
