"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProjectItem } from "@/data/projects";
import Button from "@/components/ui/Button";

interface ProjectHeroProps {
  project: ProjectItem;
  heroImage?: string;
  categoryLabel: string;
  backToProjectsLabel: string;
  demoLabel: string;
  repoLabel: string;
}

export default function ProjectHero({
  project,
  heroImage,
  categoryLabel,
  backToProjectsLabel,
  demoLabel,
  repoLabel,
}: ProjectHeroProps) {
  const [heroImgError, setHeroImgError] = useState(false);

  const hasDemo = Boolean(project.demoUrl?.trim());
  const hasRepo = Boolean(project.repoUrl?.trim());

  return (
    <section className="relative flex w-full flex-col justify-end overflow-hidden bg-cream sm:aspect-[16/9]">
      {/* Background Image */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative aspect-[16/9] w-full shrink-0 overflow-hidden bg-cream sm:absolute sm:inset-0 sm:aspect-auto sm:h-full"
      >
        {heroImage && !heroImgError ? (
          <img
            src={heroImage}
            alt=""
            onError={() => setHeroImgError(true)}
            className="h-full w-full object-cover object-center opacity-85"
          />
        ) : (
          <div className="h-full w-full bg-cream-dark" />
        )}
        {/* Gradasi Cream: bening di atas, solid cream di bawah agar menyatu */}
        <div className="absolute inset-0 bg-gradient-to-b from-cream/10 via-cream/40 via-45% to-cream" />
      </div>

      {/* Tombol Kembali Ikon < Miring, Oranye & 3D Hitam */}
      <div className="absolute top-4 left-0 right-0 z-30 sm:top-5">
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-12 lg:px-16">
          <Link
            href="/projects"
            aria-label={backToProjectsLabel}
            className="group inline-flex h-7 w-7 -skew-x-12 items-center justify-center border-2 border-ink bg-accent font-mono text-xs font-bold text-white shadow-[2px_2px_0_0_var(--color-ink)] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none sm:h-8 sm:w-8 sm:text-sm"
          >
            <span aria-hidden="true" className="skew-x-12 leading-none">
              {"<"}
            </span>
          </Link>
        </div>
      </div>

      {/* Konten Bawah Hero */}
      <div className="relative z-10 mx-auto -mt-6 w-full max-w-7xl px-5 pb-6 sm:mt-0 sm:px-8 sm:pb-8 md:px-12 md:pb-10 lg:px-16">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent sm:text-xs">
            {categoryLabel}
          </span>
          <span className="text-ink-muted">•</span>
          <span className="font-mono text-[11px] font-bold text-ink sm:text-xs">
            {project.year}
          </span>
        </div>

        <h1 className="mt-1 text-2xl font-extrabold leading-[1.1] tracking-tight text-ink [text-shadow:0_2px_16px_rgba(247,243,234,0.95)] sm:text-5xl md:text-6xl">
          {project.title}
        </h1>

        {/* Tombol Aksi 3D */}
        {(hasDemo || hasRepo) && (
          <div className="mt-5 flex flex-wrap items-center gap-3.5">
            {hasDemo && (
              <Button
                href={project.demoUrl!.trim()}
                variant="primary"
                className="!font-mono !text-xs !font-bold uppercase tracking-wider"
              >
                {demoLabel} <span aria-hidden="true">↗</span>
              </Button>
            )}
            {hasRepo && (
              <Button
                href={project.repoUrl!.trim()}
                variant="outline"
                className="!font-mono !text-xs !font-bold uppercase tracking-wider"
              >
                {repoLabel} <span aria-hidden="true">↗</span>
              </Button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}