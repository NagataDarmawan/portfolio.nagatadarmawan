"use client";

import { useState, useEffect, useRef } from "react";
import type { ProjectItem } from "@/data/projects";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  isActive: boolean;
  summaryText: string;
  onClick?: () => void;
}

export default function ProjectCard({
  project,
  index,
  isActive,
  summaryText,
  onClick,
}: ProjectCardProps) {
  const [imgError, setImgError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);
  const numberLabel = `#${String(index + 1).padStart(2, "0")}`;

  // Reset error jika ganti proyek & cek gambar yang sudah gagal saat SSR/hydration
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setImgError(false);
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0) {
      setImgError(true);
    }
  }, [project.imageUrl]);

  const showImage = Boolean(project.imageUrl?.trim()) && !imgError;

  return (
    <article
      onClick={onClick}
      className={`group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl border bg-ink text-cream transition-all duration-500 ease-out select-none ${
        isActive
          ? "border-accent/60 shadow-2xl shadow-ink/40"
          : "border-cream/15 brightness-[0.65] grayscale hover:brightness-90"
      }`}
    >
      {/* Gambar / Thumbnail Background */}
      <div className="relative h-full w-full overflow-hidden">
        {showImage ? (
          <img
            ref={imgRef}
            src={project.imageUrl}
            alt={project.title}
            onError={() => setImgError(true)}
            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-ink via-[#1f1f1f] to-ink px-6 pb-28 text-center sm:pb-32">
            <span className="break-words text-2xl font-extrabold leading-tight tracking-tight text-cream/90 uppercase sm:text-3xl">
              {project.title}
            </span>
          </div>
        )}

        {/* Gradient Gelap di Bagian Bawah */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t transition-opacity duration-300 ${
            isActive
              ? "from-ink via-ink/80 to-ink/10"
              : "from-ink via-ink/55 to-transparent"
          }`}
        />

        {/* Info Bawah Card */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-col justify-end p-5 sm:p-6">
          <div className="flex items-end justify-between gap-3">
            <div className="min-w-0 flex-1">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-cream/65">
                {project.year}
              </p>
              <h3 className="mt-1 text-lg font-extrabold leading-snug tracking-tight text-cream uppercase sm:text-xl">
                {project.title}
              </h3>
            </div>

            <span
              className={`shrink-0 font-mono text-2xl font-extrabold leading-none tracking-tight sm:text-3xl ${
                isActive ? "text-accent" : "text-cream/40"
              }`}
            >
              {numberLabel}
            </span>
          </div>

          {isActive && (
            <p className="mt-2.5 text-xs leading-relaxed text-cream/80 sm:text-[13px]">
              {summaryText}
            </p>
          )}
        </div>
      </div>
    </article>
  );
}