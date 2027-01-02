"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProjectItem } from "@/data/projects";

interface RelatedProjectsProps {
  projects: ProjectItem[];
  categories: Record<ProjectItem["category"], string>;
  headingLabel: string;
  viewAllLabel: string;
}

export default function RelatedProjects({
  projects,
  categories,
  headingLabel,
  viewAllLabel,
}: RelatedProjectsProps) {
  const [imgErrors, setImgErrors] = useState<Record<string, boolean>>({});

  if (projects.length === 0) return null;

  return (
    <section className="mt-16 border-t border-ink/15 pt-10">
      <div className="mb-6 flex items-end justify-between gap-4">
        <h2 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
          {headingLabel}
        </h2>
        <Link
          href="/projects"
          className="shrink-0 font-mono text-xs font-bold uppercase tracking-wider text-accent transition-opacity hover:opacity-80"
        >
          {viewAllLabel} →
        </Link>
      </div>

      {/* Mobile: Horizontal Scroll | Tablet & Desktop: Grid */}
      <div className="flex gap-5 overflow-x-auto scroll-smooth pb-2 pr-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:pb-0 sm:pr-0 md:grid-cols-3">
        {projects.map((item) => {
          const thumb = item.imageUrl || item.gallery?.[0];

          return (
            <Link
              key={item.id}
              href={`/projects/${item.id}`}
              className="group flex w-[78vw] max-w-[320px] shrink-0 flex-col overflow-hidden border-2 border-ink bg-cream-dark shadow-[4px_4px_0_0_var(--color-ink)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent hover:shadow-[4px_4px_0_0_var(--color-accent)] sm:w-auto sm:max-w-none"
            >
              {/* Thumbnail 16:9 */}
              <div className="aspect-[16/9] w-full overflow-hidden border-b-2 border-ink bg-ink">
                {thumb && !imgErrors[item.id] ? (
                  <img
                    src={thumb}
                    alt={item.title}
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [item.id]: true }))
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center font-mono text-xs font-bold text-cream/60">
                    {categories[item.category]}
                  </div>
                )}
              </div>

              {/* Info Singkat */}
              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-accent">
                    {categories[item.category]}
                  </span>
                  <span className="text-ink-muted">•</span>
                  <span className="font-mono text-[10px] font-bold text-ink-muted">
                    {item.year}
                  </span>
                </div>

                <h3 className="mt-1.5 line-clamp-2 text-base font-extrabold leading-snug text-ink transition-colors group-hover:text-accent">
                  {item.title}
                </h3>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}