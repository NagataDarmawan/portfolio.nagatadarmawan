"use client";

import { useState } from "react";
import { projectsData, type ProjectItem } from "@/data/projects";
import DashedCircles from "@/components/ui/DashedCircles";
import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectGridCard from "@/components/projects/ProjectGridCard";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { useLanguage } from "@/context/LanguageContext";
import { projects as projectsId } from "@/data/i18n/id/projects";
import { projects as projectsEn } from "@/data/i18n/en/projects";
import { projects as projectsJa } from "@/data/i18n/ja/projects";

type FilterKey = "all" | "live";

const ITEMS_PER_PAGE = 6;

const projectsText = {
  id: projectsId,
  en: projectsEn,
  ja: projectsJa,
};

export default function ProjectsPage() {
  const { lang } = useLanguage();
  const t = projectsText[lang];

  const [filter, setFilter] = useState<FilterKey>("all");
  const [currentPage, setCurrentPage] = useState(0);

  const filteredProjects =
    filter === "all"
      ? projectsData
      : projectsData.filter((p) => Boolean(p.demoUrl?.trim()));

  const totalPages = Math.ceil(filteredProjects.length / ITEMS_PER_PAGE);
  const startIndex = currentPage * ITEMS_PER_PAGE;
  const visibleProjects = filteredProjects.slice(
    startIndex,
    startIndex + ITEMS_PER_PAGE
  );

  const filterOptions: { key: FilterKey; label: string }[] = [
    { key: "all", label: t.filterAll },
    { key: "live", label: "Live Demo" },
  ];

  const handleFilterChange = (key: FilterKey) => {
    setFilter(key);
    setCurrentPage(0);
  };

  const handlePrevPage = () => {
    setCurrentPage((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleNextPage = () => {
    setCurrentPage((prev) => (prev + 1) % totalPages);
  };

  const getSummary = (project: ProjectItem) =>
    project.summary[lang as keyof typeof project.summary] ??
    project.summary.en ??
    project.summary.id;

  return (
    <>
      <Navbar />

      <main className="w-full bg-cream text-ink">
        {/* Compact Hero */}
        <ProjectsHero
          backHome={t.backHome}
          eyebrow={t.pageEyebrow}
          titleStart={t.pageTitleStart}
          titleHighlight={t.pageTitleHighlight}
          subtitle={t.pageSubtitle}
          totalProjects={projectsData.length}
        />

        {/* Grid Proyek dengan background kotak-kotak sampai bawah */}
        <section className="relative w-full overflow-hidden bg-cream py-16 md:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-[0.1]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--color-ink, #111111) 1px, transparent 1px), linear-gradient(to bottom, var(--color-ink, #111111) 1px, transparent 1px)",
                backgroundSize: "44px 44px",
              }}
            />
            <DashedCircles seed={7} count={5} opacity={0.3} />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 md:px-12 lg:px-16">
            {/* Filter Kategori */}
            <div className="flex flex-wrap gap-3">
              {filterOptions.map((opt) => {
                const isActive = filter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => handleFilterChange(opt.key)}
                    className={`inline-flex -skew-x-12 cursor-pointer items-center border px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider transition-colors ${
                      isActive
                        ? "border-ink bg-accent text-white"
                        : "border-ink/20 bg-cream-dark text-ink hover:border-ink"
                    }`}
                  >
                    <span className="skew-x-12">{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Grid Proyek + Navigasi Kiri Kanan */}
            {filteredProjects.length === 0 ? (
              <p className="mt-14 font-mono text-sm text-ink-muted">
                {t.emptyText}
              </p>
            ) : (
              <>
                <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
                  {visibleProjects.map((project, idx) => (
                    <ProjectGridCard
                      key={project.id}
                      project={project}
                      index={startIndex + idx}
                      summaryText={getSummary(project)}
                    />
                  ))}
                </div>

                {/* Tombol Kiri Kanan 3D */}
                <div className="mt-12 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handlePrevPage}
                    disabled={totalPages <= 1}
                    aria-label={t.prevAria}
                    className="flex h-10 w-11 -skew-x-12 cursor-pointer items-center justify-center border-2 border-ink bg-cream-dark font-mono text-base font-bold text-ink shadow-[3px_3px_0_0_var(--color-ink)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-accent hover:text-white hover:shadow-none disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:bg-cream-dark disabled:hover:text-ink disabled:hover:shadow-[3px_3px_0_0_var(--color-ink)]"
                  >
                    <span className="skew-x-12">&lt;</span>
                  </button>

                  <span className="min-w-[4.5ch] text-center font-mono text-sm font-bold text-ink tabular-nums">
                    {currentPage + 1} / {Math.max(1, totalPages)}
                  </span>

                  <button
                    type="button"
                    onClick={handleNextPage}
                    disabled={totalPages <= 1}
                    aria-label={t.nextAria}
                    className="flex h-10 w-11 -skew-x-12 cursor-pointer items-center justify-center border-2 border-ink bg-cream-dark font-mono text-base font-bold text-ink shadow-[3px_3px_0_0_var(--color-ink)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:bg-accent hover:text-white hover:shadow-none disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-x-0 disabled:hover:translate-y-0 disabled:hover:bg-cream-dark disabled:hover:text-ink disabled:hover:shadow-[3px_3px_0_0_var(--color-ink)]"
                  >
                    <span className="skew-x-12">&gt;</span>
                  </button>
                </div>
              </>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}