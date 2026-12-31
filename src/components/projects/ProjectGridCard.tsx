"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProjectItem } from "@/data/projects";

interface ProjectGridCardProps {
  project: ProjectItem;
  index: number;
  summaryText: string;
}

export default function ProjectGridCard({
  project,
  index,
  summaryText,
}: ProjectGridCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Link
      href={`/projects/${project.id}`}
      className="group relative flex h-full text-left"
    >
      {/* Offset Shadow Oranye */}
      <div
        aria-hidden="true"
        className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-xl bg-accent transition-transform duration-300 group-hover:translate-x-2.5 group-hover:translate-y-2.5"
      />

      {/* Card */}
      <article className="relative flex w-full flex-col overflow-hidden rounded-xl border border-ink bg-cream-dark transition-transform duration-300 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5">
        {/* Thumbnail */}
        <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-ink bg-ink text-center">
          {project.imageUrl && !imgError ? (
            <>
              {/* Background blur mengisi sisa ruang */}
              <img
                src={project.imageUrl}
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full scale-110 object-cover object-center opacity-35 blur-md"
              />
              {/* Gambar utama utuh tanpa terpotong */}
              <img
                src={project.imageUrl}
                alt={project.title}
                onError={() => setImgError(true)}
                className="relative z-10 h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
              />
            </>
          ) : (
            <span className="px-4 text-xl font-extrabold tracking-tight text-cream sm:text-2xl">
              {project.title}
            </span>
          )}
        </div>

        {/* Konten */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold text-ink-muted">
              {project.year}
            </span>
            <span className="font-mono text-[11px] font-bold text-accent">
              #{String(index + 1).padStart(2, "0")}
            </span>
          </div>

          <h2 className="mt-2 text-lg font-extrabold tracking-tight text-ink sm:text-xl">
            {project.title}
          </h2>

          <p className="mt-2 flex-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
            {summaryText}
          </p>

          {/* Tags Teknologi */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded border border-ink/15 bg-cream px-2 py-0.5 font-mono text-[10px] font-semibold text-ink"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </article>
    </Link>
  );
}