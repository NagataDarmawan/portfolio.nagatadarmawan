"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { projectsData, type ProjectItem } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import Button from "@/components/ui/Button";
import WaveDivider from "@/components/ui/WaveDivider";
import DashedCircles from "@/components/ui/DashedCircles";
import { useLanguage } from "@/context/LanguageContext";
import { projects as projectsId } from "@/data/i18n/id/projects";
import { projects as projectsEn } from "@/data/i18n/en/projects";
import { projects as projectsJa } from "@/data/i18n/ja/projects";

const MAX_FEATURED = 5;

const projectsText = {
  id: projectsId,
  en: projectsEn,
  ja: projectsJa,
};

export default function Projects() {
  const router = useRouter();
  const { lang } = useLanguage();
  const t = projectsText[lang];
  const [activeIndex, setActiveIndex] = useState(0);

  // Batasi maksimal 5 proyek di beranda
  const featuredProjects = projectsData.slice(0, MAX_FEATURED);
  const total = featuredProjects.length;

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const getRelativeOffset = (index: number) => {
    let diff = index - activeIndex;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const getSummary = (project: ProjectItem) =>
    project.summary[lang as keyof typeof project.summary] ??
    project.summary.en ??
    project.summary.id;

  return (
    <section
      id="projects"
      className="relative w-full overflow-hidden bg-accent py-24 text-cream md:py-32"
    >
      {/* Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--color-cream, #faf8f5) 1px, transparent 1px), linear-gradient(to bottom, var(--color-cream, #faf8f5) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 90% 80% at 50% 50%, black 60%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 50% 50%, black 60%, transparent 100%)",
          }}
        />

        <DashedCircles
          seed={3}
          count={7}
          opacity={0.35}
          className="[&>div]:!border-cream"
        />
      </div>

      {/* Gerigi Atas */}
      <div className="absolute inset-x-0 top-0 z-10 bg-cream-dark">
        <WaveDivider fill="var(--color-accent, #ff5500)" />
      </div>

      {/* Header Section */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 md:px-12 lg:px-16">
        <div className="mx-auto max-w-2xl text-center">
          <div className="mb-4 inline-flex w-fit -skew-x-12 items-center border border-cream/35 bg-cream/15 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-cream">
            <span className="skew-x-12">{t.eyebrow}</span>
          </div>

          <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-cream sm:text-4xl lg:text-[2.75rem]">
            {t.titleStart} <span className="text-ink">{t.titleHighlight}</span>
          </h2>
        </div>
      </div>

      {/* Stacked Overlapping Carousel (5 Proyek) */}
      <div className="relative z-10 mx-auto mt-14 flex h-[400px] w-full items-center justify-center overflow-hidden sm:h-[440px] md:h-[480px]">
        {featuredProjects.map((project, index) => {
          const offset = getRelativeOffset(index);
          const absOffset = Math.abs(offset);

          const isActive = offset === 0;
          const isVisible = absOffset <= 2;

          const clampedOffset = Math.max(-3, Math.min(3, offset));
          const translateX = clampedOffset * 72;
          const scale = isActive
            ? 1
            : absOffset === 1
              ? 0.88
              : absOffset === 2
                ? 0.76
                : 0.65;

          const opacity = isActive
            ? 1
            : absOffset === 1
              ? 0.94
              : absOffset === 2
                ? 0.75
                : 0;

          const zIndex = isActive
            ? 40
            : absOffset === 1
              ? 30
              : absOffset === 2
                ? 20
                : 0;

          return (
            <div
              key={project.id}
              className={`absolute h-full w-[265px] sm:w-[310px] md:w-[350px] lg:w-[380px] ${
                isVisible ? "pointer-events-auto" : "pointer-events-none"
              }`}
              style={{
                transform: `translateX(${translateX}%) scale(${scale})`,
                zIndex,
                opacity,
                transition:
                  "transform 550ms cubic-bezier(0.22, 1, 0.36, 1), opacity 400ms ease",
                willChange: "transform, opacity",
              }}
            >
              <ProjectCard
                project={project}
                index={index}
                isActive={isActive}
                summaryText={getSummary(project)}
                onClick={() => {
                  if (isActive) {
                    router.push(`/projects/${project.id}`);
                  } else {
                    setActiveIndex(index);
                  }
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Kontrol Navigasi, Petunjuk & Tombol Lihat Lainnya */}
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 md:px-12 lg:px-16">
        <div className="mt-10 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label={t.prevAria}
            className="flex h-10 w-11 -skew-x-12 cursor-pointer items-center justify-center border-2 border-ink bg-cream font-mono text-base font-bold text-ink shadow-[3px_3px_0_0_var(--color-ink)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-ink hover:text-cream hover:shadow-none"
          >
            <span className="skew-x-12">&lt;</span>
          </button>

          <span className="min-w-[4.5ch] text-center font-mono text-sm font-bold text-cream tabular-nums">
            {activeIndex + 1} / {total}
          </span>

          <button
            type="button"
            onClick={handleNext}
            aria-label={t.nextAria}
            className="flex h-10 w-11 -skew-x-12 cursor-pointer items-center justify-center border-2 border-ink bg-cream font-mono text-base font-bold text-ink shadow-[3px_3px_0_0_var(--color-ink)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-ink hover:text-cream hover:shadow-none"
          >
            <span className="skew-x-12">&gt;</span>
          </button>
        </div>

        <p className="mt-4 text-center font-mono text-xs text-cream/85">
          {t.clickHint}
        </p>

        {/* Tombol Lihat Proyek Lainnya */}
        <div className="mt-8 flex justify-center">
          <Button
            href="/projects"
            variant="outline"
            className="!font-mono !text-xs !font-bold uppercase tracking-wider"
          >
            {t.viewAllLabel} <span aria-hidden="true">→</span>
          </Button>
        </div>
      </div>

      {/* Gerigi Bawah */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-accent">
        <WaveDivider fill="var(--color-cream, #faf8f5)" />
      </div>
    </section>
  );
}