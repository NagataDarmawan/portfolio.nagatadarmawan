import type { ProjectItem } from "@/data/projects";

export const projects = {
  eyebrow: "Proyek Pilihan",
  titleStart: "Karya yang pernah",
  titleHighlight: "saya bangun.",
  clickHint: "Klik kartu di tengah untuk melihat detail lengkap.",
  viewAllLabel: "Lihat Proyek Lainnya",
  pageEyebrow: "Arsip Proyek",
  pageTitleStart: "Semua proyek yang",
  pageTitleHighlight: "pernah dibuat.",
  pageSubtitle:
    "Kumpulan lengkap proyek perangkat lunak, data & AI, hingga sistem informasi yang pernah saya kembangkan.",
  backHome: "Kembali ke Beranda",
  filterAll: "Semua",
  emptyText: "Belum ada proyek di kategori ini.",
  categories: {
    software: "Software",
    data: "Data & AI",
    system: "Sistem",
  } as Record<ProjectItem["category"], string>,
  demoLabel: "Live Demo",
  repoLabel: "Source Code",
  closeAria: "Tutup detail proyek",
  prevAria: "Proyek sebelumnya",
  nextAria: "Proyek berikutnya",
  techLabel: "Teknologi",
};