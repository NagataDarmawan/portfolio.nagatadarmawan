"use client";

import { useState } from "react";
import { projectsData, type ProjectItem } from "@/data/projects";
import Footer from "@/components/layout/Footer";
import Button from "@/components/ui/Button";
import { useLanguage } from "@/context/LanguageContext";
import { projects as projectsId } from "@/data/i18n/id/projects";
import { projects as projectsEn } from "@/data/i18n/en/projects";
import { projects as projectsJa } from "@/data/i18n/ja/projects";
import ProjectHero from "@/components/projects/detail/ProjectHero";
import ProjectGallery from "@/components/projects/detail/ProjectGallery";
import ProjectLightbox from "@/components/projects/detail/ProjectLightbox";
import ProjectNotFound from "@/components/projects/detail/ProjectNotFound";
import RelatedProjects from "@/components/projects/detail/RelatedProjects";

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
    techLabel: "Teknologi",
    otherProjects: "Proyek Lainnya",
    viewAll: "Lihat Semua",
    prevProject: "Proyek Sebelumnya",
    nextProject: "Proyek Berikutnya",
    closePreview: "Tutup preview",
    prevImage: "Foto sebelumnya",
    nextImage: "Foto berikutnya",
  },
  en: {
    backToProjects: "Back to All Projects",
    notFoundTitle: "Project not found",
    notFoundDesc:
      "Sorry, the project you are looking for is unavailable or the link has changed.",
    overviewLabel: "About Project",
    yearLabel: "Year",
    categoryLabel: "Category",
    techLabel: "Tech Stack",
    otherProjects: "Other Projects",
    viewAll: "View All",
    prevProject: "Previous Project",
    nextProject: "Next Project",
    closePreview: "Close preview",
    prevImage: "Previous image",
    nextImage: "Next image",
  },
  ja: {
    backToProjects: "プロジェクト一覧に戻る",
    notFoundTitle: "プロジェクトが見つかりません",
    notFoundDesc:
      "お探しのプロジェクトは存在しないか、リンクが変更された可能性があります。",
    overviewLabel: "プロジェクト詳細",
    yearLabel: "制作年",
    categoryLabel: "カテゴリ",
    techLabel: "技術スタック",
    otherProjects: "その他のプロジェクト",
    viewAll: "すべて見る",
    prevProject: "前のプロジェクト",
    nextProject: "次のプロジェクト",
    closePreview: "プレビューを閉じる",
    prevImage: "前の画像",
    nextImage: "次の画像",
  },
};

export default function ProjectDetailClient({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const t = projectsText[lang];
  const u = uiLabels[lang];

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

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
      <ProjectNotFound
        title={u.notFoundTitle}
        description={u.notFoundDesc}
        backToProjectsLabel={u.backToProjects}
      />
    );
  }

  const galleryImages =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.imageUrl
        ? [project.imageUrl]
        : [];

  const heroImage = project.imageUrl || galleryImages[0];

  const prevProject =
    currentIndex > 0 ? projectsData[currentIndex - 1] : null;
  const nextProject =
    currentIndex < projectsData.length - 1
      ? projectsData[currentIndex + 1]
      : null;

  const relatedProjects = projectsData
    .filter((p) => p.id !== project.id)
    .slice(0, 3);

  return (
    <>
      <main className="relative min-h-screen w-full overflow-hidden bg-cream pb-20 text-ink md:pb-28">
        {/* Background Layer: Grid Kotak-Kotak (Sama seperti About, Contact & Hero) */}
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
              maskImage:
                "radial-gradient(ellipse 90% 80% at 50% 45%, black 60%, transparent 100%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 90% 80% at 50% 45%, black 60%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative z-10">
          <ProjectHero
            project={project}
            heroImage={heroImage}
            categoryLabel={t.categories[project.category]}
            backToProjectsLabel={u.backToProjects}
            demoLabel={t.demoLabel}
            repoLabel={t.repoLabel}
          />

          <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 md:px-12 lg:px-16">
            <ProjectGallery
              title={project.title}
              images={galleryImages}
              onSelect={setLightboxIndex}
            />

            {/* Tentang Proyek (kiri) + Box 3D Tahun, Kategori & Teknologi (kanan) */}
            <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1fr_320px] lg:gap-12">
              <div>
                <h2 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                  {u.overviewLabel}
                </h2>
                <p className="mt-4 max-w-4xl whitespace-pre-line text-base leading-relaxed text-ink-muted sm:text-lg">
                  {getDescription(project)}
                </p>
              </div>

              {/* Box 3D Info Proyek */}
              <aside className="border-2 border-ink bg-cream-dark p-5 shadow-[4px_4px_0_0_var(--color-ink)] sm:p-6">
                <div className="flex items-center gap-6 border-b border-ink/15 pb-4">
                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                      {u.yearLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-ink">
                      {project.year}
                    </p>
                  </div>

                  <div className="h-7 w-px bg-ink/15" />

                  <div>
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                      {u.categoryLabel}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-ink">
                      {t.categories[project.category]}
                    </p>
                  </div>
                </div>

                {project.tags.length > 0 && (
                  <div className="pt-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted">
                      {u.techLabel}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded border border-ink/25 bg-cream px-2.5 py-1 font-mono text-[11px] font-semibold text-ink"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </aside>
            </div>

            {/* Proyek Lainnya (seperti Berita Lainnya) */}
            <RelatedProjects
              projects={relatedProjects}
              categories={t.categories}
              headingLabel={u.otherProjects}
              viewAllLabel={u.viewAll}
            />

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
        </div>
      </main>

      <ProjectLightbox
        title={project.title}
        images={galleryImages}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
        closeLabel={u.closePreview}
        prevLabel={u.prevImage}
        nextLabel={u.nextImage}
      />

      <Footer />
    </>
  );
}