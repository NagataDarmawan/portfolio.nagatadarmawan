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
    <div
      onClick={onClick}
      className={`group relative flex h-full w-full cursor-pointer text-left select-none transition-all duration-500 ease-out ${
        isActive
          ? "opacity-100"
          : "opacity-75 brightness-[0.65] grayscale hover:opacity-95 hover:brightness-90"
      }`}
    >
      {/* Offset Shadow Oranye (muncul saat aktif) */}
      <div
        aria-hidden="true"
        className={`absolute inset-0 rounded-xl bg-accent transition-transform duration-300 ${
          isActive
            ? "translate-x-1.5 translate-y-1.5 group-hover:translate-x-2.5 group-hover:translate-y-2.5"
            : "translate-x-0 translate-y-0 opacity-0"
        }`}
      />

      {/* Card Utama (Tetap Tema Gelap) */}
      <article
        className={`relative flex w-full flex-col overflow-hidden rounded-xl border bg-ink text-cream transition-transform duration-300 ${
          isActive
            ? "border-accent/60 group-hover:-translate-x-0.5 group-hover:-translate-y-0.5"
            : "border-cream/15"
        }`}
      >
        {/* Thumbnail */}
        <div className="relative flex aspect-[16/10] w-full shrink-0 items-center justify-center overflow-hidden border-b border-cream/15 bg-black text-center">
          {showImage ? (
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
                ref={imgRef}
                src={project.imageUrl}
                alt={project.title}
                onError={() => setImgError(true)}
                className="relative z-10 h-full w-full object-contain object-center transition-transform duration-500 group-hover:scale-105"
              />
            </>
          ) : (
            <span className="px-4 text-xl font-extrabold tracking-tight text-cream/90 sm:text-2xl">
              {project.title}
            </span>
          )}
        </div>

        {/* Konten */}
        <div className="flex flex-1 flex-col p-5 sm:p-6">
          <div className="flex items-center justify-between gap-2">
            <span className="font-mono text-[11px] font-semibold text-cream/60">
              {project.year}
            </span>
            <span
              className={`font-mono text-[11px] font-bold ${
                isActive ? "text-accent" : "text-cream/40"
              }`}
            >
              {numberLabel}
            </span>
          </div>

          <h3 className="mt-2 text-lg font-extrabold tracking-tight text-cream sm:text-xl">
            {project.title}
          </h3>

          <p className="mt-2 flex-1 text-xs leading-relaxed text-cream/75 sm:text-sm">
            {summaryText}
          </p>

          {/* CTA Lihat Detail (tampil saat aktif) */}
          {isActive && (
            <div className="mt-4 flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
              <span>Lihat detail</span>
              <span
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-1"
              >
                →
              </span>
            </div>
          )}
        </div>
      </article>
    </div>
  );
}