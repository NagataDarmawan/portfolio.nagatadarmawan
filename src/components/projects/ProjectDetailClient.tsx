"use client";

import { useState } from "react";
import Link from "next/link";
import { projectsData, type ProjectItem } from "@/data/projects";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import DashedCircles from "@/components/ui/DashedCircles";
import { useLanguage } from "@/context/LanguageContext";
import { projects as projectsId } from "@/data/i18n/id/projects";
import { projects as projectsEn } from "@/data/i18n/en/projects";
import { projects as projectsJa } from "@/data/i18n/ja/projects";

const projectsText = {
  id: projectsId,
  en: projectsEn,
  ja: projectsJa,
};

const uiLabels = {
  id: {
    backToProjects: "Kembali ke Semua Proyek",
    notFoundTitle: "Proyek tidak ditemukan",
    notFoundDesc:
      "Maaf, proyek yang kamu cari tidak tersedia atau tautannya sudah berubah.",
    overviewLabel: "Tentang Proyek",
    yearLabel: "Tahun",
    categoryLabel: "Kategori",
    prevProject: "Proyek Sebelumnya",
    nextProject: "Proyek Berikutnya",
  },
  en: {
    backToProjects: "Back to All Projects",
    notFoundTitle: "Project not found",
    notFoundDesc:
      "Sorry, the project you are looking for is unavailable or the link has changed.",
    overviewLabel: "About Project",
    yearLabel: "Year",
    categoryLabel: "Category",
    prevProject: "Previous Project",
    nextProject: "Next Project",
  },
  ja: {
    backToProjects: "プロジェクト一覧に戻る",
    notFoundTitle: "プロジェクトが見つかりません",
    notFoundDesc:
      "お探しのプロジェクトは存在しないか、リンクが変更された可能性があります。",
    overviewLabel: "プロジェクト詳細",
    yearLabel: "制作年",
    categoryLabel: "カテゴリ",
    prevProject: "前のプロジェクト",
    nextProject: "次のプロジェクト",
  },
};

export default function ProjectDetailClient({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const t = projectsText[lang];
  const u = uiLabels[lang];
  const [imgError, setImgError] = useState(false);

  const currentIndex = projectsData.findIndex((p) => p.id === slug);
  const project = currentIndex !== -1 ? projectsData[currentIndex] : null;

  const getDescription = (item: ProjectItem) =>
    item.description?.[lang as keyof typeof item.description] ??
    item.description?.en ??
    item.description?.id ??
    item.summary[lang as keyof typeof item.summary] ??
    item.summary.en ??
    item.summary.id;

  if (!project) {
    return (
      <>
        <Navbar />
        <main className="flex min-h-screen w-full flex-col items-center justify-center bg-cream px-5 text-center text-ink">
          <p className="font-mono text-6xl font-extrabold text-accent">404</p>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            {u.notFoundTitle}
          </h1>
          <p className="mt-2 max-w-md text-sm text-ink-muted sm:text-base">
            {u.notFoundDesc}
          </p>
          <div className="mt-8">
            <Button
              href="/projects"
              variant="primary"
              className="!font-mono !text-xs !font-bold uppercase tracking-wider"
            >
              ← {u.backToProjects}
            </Button>
          </div>
        </main>
        <Footer />
      </>
    );
  }

  const prevProject =
    currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projectsData.length - 1
      ? projectsData[currentIndex + 1]
      : null;

  const numberLabel = `#${String(currentIndex + 1).padStart(2, "0")}`;
  const hasDemo = Boolean(project.demoUrl?.trim());
  const hasRepo = Boolean(project.repoUrl?.trim());

  return (
    <>
      <Navbar />

      <main className="relative min-h-screen w-full overflow-hidden bg-cream pt-28 pb-20 text-ink md:pt-36 md:pb-28">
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
          <DashedCircles seed={currentIndex + 2} count={5} opacity={0.3} />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-6 md:px-12 lg:px-16">
          <Link
            href="/projects"
            className="mb-6 inline-flex items-center gap-2 font-mono text-xs font-semibold text-ink-muted transition-colors hover:text-accent"
          >
            <span aria-hidden="true">←</span>
            <span>{u.backToProjects}</span>
          </Link>

          {/* 1. Preview Gambar Utama */}
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-2 translate-y-2 rounded-2xl bg-accent"
            />
            <div className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden rounded-2xl border-2 border-ink bg-ink text-center">
              {project.imageUrl && !imgError ? (
                <img
                  src={project.imageUrl}
                  alt={project.title}
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <span className="px-6 text-3xl font-extrabold tracking-tight text-cream sm:text-5xl">
                  {project.title}
                </span>
              )}
            </div>
          </div>

          {/* 2. Metadata Singkat, Judul & Action Buttons */}
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <div className="inline-flex w-fit -skew-x-12 items-center border border-ink/15 bg-cream-dark px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
              <span className="skew-x-12">{project.year}</span>
            </div>
            <span className="font-mono text-sm font-bold text-accent">
              {numberLabel}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-5xl">
            {project.title}
          </h1>

          {(hasDemo || hasRepo) && (
            <div className="mt-6 flex flex-wrap items-center gap-4">
              {hasDemo && (
                <Button
                  href={project.demoUrl!.trim()}
                  variant="primary"
                  className="!font-mono !text-xs !font-bold uppercase tracking-wider"
                >
                  {t.demoLabel} <span aria-hidden="true">↗</span>
                </Button>
              )}
              {hasRepo && (
                <Button
                  href={project.repoUrl!.trim()}
                  variant="outline"
                  className="!font-mono !text-xs !font-bold uppercase tracking-wider"
                >
                  {t.repoLabel} <span aria-hidden="true">↗</span>
                </Button>
              )}
            </div>
          )}

          {/* 3. Grid Deskripsi Panjang & Metadata */}
          <div className="mt-12 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h2 className="font-mono text-xs font-bold uppercase tracking-widest text-accent">
                {u.overviewLabel}
              </h2>
              <p className="mt-4 whitespace-pre-line text-base leading-relaxed text-ink-muted sm:text-lg">
                {getDescription(project)}
              </p>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-6 rounded-xl border border-ink bg-cream-dark p-6">
                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                    {u.yearLabel}
                  </p>
                  <p className="mt-1 font-mono text-sm font-bold text-ink">
                    {project.year}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                    {u.categoryLabel}
                  </p>
                  <p className="mt-1 font-mono text-sm font-bold text-ink">
                    {t.categories[project.category]}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                    {t.techLabel}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-ink/15 bg-cream px-2.5 py-1 font-mono text-[11px] font-semibold text-ink"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>
          </div>

          {/* 4. Navigasi Proyek Sebelumnya / Berikutnya */}
          {(prevProject || nextProject) && (
            <div className="mt-16 flex flex-col justify-between gap-4 border-t border-ink/15 pt-8 sm:flex-row">
              {prevProject ? (
                <Button
                  href={`/projects/${prevProject.id}`}
                  variant="outline"
                  className="!font-mono !text-xs !font-bold"
                >
                  ← {u.prevProject}
                </Button>
              ) : (
                <div />
              )}

              {nextProject && (
                <Button
                  href={`/projects/${nextProject.id}`}
                  variant="primary"
                  className="!font-mono !text-xs !font-bold"
                >
                  {u.nextProject} →
                </Button>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}