import { educationData, certificatesData } from "@/data/education";
import { projectsData } from "@/data/projects";
import { runningSkills } from "@/data/skills";
import { CONTACT_EMAIL, socialLinks } from "@/data/socials";
import { about } from "@/data/i18n/id/about";
import { hero } from "@/data/i18n/id/hero";
import { skills } from "@/data/i18n/id/skills";
import { contact } from "@/data/i18n/id/contact";
import { projects as projectsText } from "@/data/i18n/id/projects";

export interface KnowledgeChunk {
  id: string;
  category:
    | "profile"
    | "education"
    | "certificate"
    | "project"
    | "skill"
    | "contact";
  keywords: string[];
  content: string;
}

const cleanText = (text: string) => text.replace(/\s+/g, " ").trim();

const isRealRepoUrl = (url?: string) => {
  const trimmed = url?.trim();
  if (!trimmed) return false;
  return !/^https?:\/\/github\.com\/?$/i.test(trimmed);
};

const uniqueLower = (items: string[]) =>
  Array.from(
    new Set(items.map((item) => item.trim().toLowerCase()).filter(Boolean))
  );

// Deteksi otomatis apakah di projectsData sudah ada proyek mobile apps
const MOBILE_KEYWORDS = [
  "mobile",
  "android",
  "ios",
  "flutter",
  "dart",
  "react native",
  "kotlin",
  "swift",
];

const mobileProjects = projectsData.filter((project) => {
  const searchable = [
    project.title,
    project.summary.id,
    project.description?.id ?? "",
    ...project.tags,
  ]
    .join(" ")
    .toLowerCase();

  return MOBILE_KEYWORDS.some((kw) => searchable.includes(kw));
});

const mobileProjectAvailabilityText =
  mobileProjects.length > 0
    ? ` Proyek kategori/berbasis mobile apps yang tersedia (${mobileProjects.length}): ${mobileProjects
        .map((p) => p.title)
        .join(", ")}.`
    : " Saat ini Nagata BELUM memiliki proyek mobile apps (Android/iOS/Flutter) yang dipublikasikan di daftar proyek portofolio ini. Seluruh proyek yang ditampilkan saat ini merupakan aplikasi berbasis web.";

// Gabungkan seluruh skill dari i18n/id/skills.ts + tambahan dari runningSkills (Hero marquee)
const groupedSkillItems = skills.groups.flatMap((group) => group.items);
const groupedSkillSet = new Set(
  groupedSkillItems.map((item) => item.toLowerCase())
);
const extraRunningSkills = runningSkills.filter(
  (item) => !groupedSkillSet.has(item.toLowerCase())
);
const allSkillGroupsText = skills.groups
  .map((group) => `${group.title}: ${group.items.join(", ")}`)
  .join("; ");
const fullSkillsDescription =
  extraRunningSkills.length > 0
    ? `${allSkillGroupsText}; Lainnya: ${extraRunningSkills.join(", ")}.`
    : `${allSkillGroupsText}.`;

// Format tautan sosial langsung dari socials.ts (tanpa menduplikasi email)
const formattedSocialLinks = socialLinks
  .filter((social) => social.id !== "email")
  .map((social) => `${social.label}: ${social.url}`)
  .join("; ");

// Ekstrak keyword lokasi, sosial media, dan domain email secara dinamis dari file data
const locationKeywords = uniqueLower([
  ...contact.locationValue.split(","),
  ...about.locationValue.split(","),
]);

const socialKeywords = uniqueLower(
  socialLinks.flatMap((social) => [
    social.id,
    social.label,
    ...(social.id === "instagram" ? ["ig"] : []),
  ])
);

const emailDomainKeyword = CONTACT_EMAIL.split("@")[1]?.split(".")[0] ?? "";

const currentEducation = educationData[0];

const aboutBio = cleanText(
  about.paragraphs
    .join(" ")
    .replace(/^Saya Nagata Darmawan,\s*/i, "Nagata Darmawan adalah ")
    .replace(/\bSaya\b/g, "Nagata")
    .replace(/\bsaya\b/g, "Nagata")
);

// 1. Otomatis ubah projectsData jadi chunk (sinkron dengan projects.ts & i18n/id/projects.ts)
const projectChunks: KnowledgeChunk[] = projectsData.map((project) => {
  const categoryLabel = projectsText.categories[project.category];
  const summary = cleanText(project.summary.id);
  const details = project.description?.id
    ? cleanText(project.description.id)
    : summary;
  const demoUrl = project.demoUrl?.trim();
  const demoInfo = demoUrl
    ? ` Live Demo: ${demoUrl}`
    : " Belum memiliki tautan live demo publik.";
  const repoInfo = isRealRepoUrl(project.repoUrl)
    ? ` Source Code: ${project.repoUrl!.trim()}`
    : "";
  // Sertakan tags agar chatbot bisa menjawab jika pengunjung secara eksplisit menanyakan teknologi proyek
  // (tanpa memasukkannya ke keywords supaya tidak menenggelamkan chunk skills-main saat query skill umum)
  const techInfo =
    project.tags.length > 0 ? ` Teknologi: ${project.tags.join(", ")}.` : "";

  return {
    id: `project-${project.id}`,
    category: "project",
    keywords: uniqueLower([
      "proyek",
      "project",
      "karya",
      "aplikasi",
      "web",
      "website",
      "portfolio",
      "portofolio",
      "demo",
      "link",
      "detail",
      "tahun",
      project.year,
      project.category,
      categoryLabel,
      project.id,
      project.id.replace(/-/g, " "),
      project.title,
    ]),
    content: `Proyek "${project.title}" (Kategori: ${categoryLabel}, Tahun: ${project.year}). ${summary} ${details}${demoInfo}${repoInfo}${techInfo}`,
  };
});

// Ringkasan daftar semua proyek (ID "projects-summary" sesuai fallback di retriever.ts)
const allProjectsSummaryChunk: KnowledgeChunk = {
  id: "projects-summary",
  category: "project",
  keywords: [
    "proyek",
    "project",
    "semua",
    "daftar",
    "list",
    "apa saja",
    "berapa",
    "jumlah",
    "karya",
    "portfolio",
    "portofolio",
    "arsip",
    "demo",
    "link",
    "mobile",
    "mobile app",
    "mobile apps",
    "aplikasi mobile",
    "android",
    "ios",
    "flutter",
    "dart",
    "ada",
    "punya",
  ],
  content: `Daftar lengkap proyek Nagata (${projectsData.length} proyek): ${projectsData
    .map((p) => {
      const categoryLabel = projectsText.categories[p.category];
      const demo = p.demoUrl?.trim()
        ? ` - Live Demo: ${p.demoUrl.trim()}`
        : " - belum ada live demo publik";
      return `${p.title} (${categoryLabel}, ${p.year})${demo}`;
    })
    .join("; ")}.${mobileProjectAvailabilityText} Detail lengkap setiap proyek juga dapat dilihat di halaman /projects pada website ini.`,
};

// 2. Otomatis ubah educationData jadi chunk
const educationChunks: KnowledgeChunk[] = educationData.map((edu) => ({
  id: `edu-${edu.id}`,
  category: "education",
  keywords: uniqueLower([
    "pendidikan",
    "riwayat",
    "sekolah",
    "kuliah",
    "kampus",
    "universitas",
    "sma",
    "sman",
    "jurusan",
    "lulus",
    "belajar",
    "education",
    "school",
    "university",
    "degree",
    edu.institution,
    edu.degree.id,
    edu.degree.en,
    edu.period.id,
  ]),
  content: `Pendidikan: ${edu.degree.id} (${edu.degree.en}) di ${edu.institution}, periode ${edu.period.id}. ${cleanText(edu.description.id)}`,
}));

// 3. Otomatis ubah certificatesData jadi chunk
const certificateChunks: KnowledgeChunk[] = certificatesData.map((cert) => ({
  id: `cert-${cert.id}`,
  category: "certificate",
  keywords: uniqueLower([
    "sertifikat",
    "sertifikasi",
    "pelatihan",
    "workshop",
    "certificate",
    "certification",
    "training",
    "kredensial",
    "credential",
    cert.year,
    cert.issuer.id,
    cert.title.id,
    cert.title.en,
    cert.credentialId ?? "",
  ]),
  content: `Sertifikasi: "${cert.title.id}" yang diterbitkan oleh ${cert.issuer.id} pada ${cert.year}.${cert.credentialId ? ` ID Kredensial: ${cert.credentialId}.` : ""}`,
}));

// Ringkasan semua sertifikat agar daftar lengkap tidak terpotong batas topK di retriever
const allCertificatesSummaryChunk: KnowledgeChunk = {
  id: "certificates-summary",
  category: "certificate",
  keywords: [
    "sertifikat",
    "sertifikasi",
    "pelatihan",
    "workshop",
    "semua",
    "daftar",
    "list",
    "apa saja",
    "berapa",
    "jumlah",
    "pencapaian",
    "certificate",
    "certification",
    "training",
  ],
  content: `Daftar lengkap sertifikat & pelatihan Nagata (${certificatesData.length} sertifikat): ${certificatesData
    .map(
      (cert) =>
        `"${cert.title.id}" oleh ${cert.issuer.id} (${cert.year}${cert.credentialId ? `, ID Kredensial: ${cert.credentialId}` : ""})`
    )
    .join("; ")}.`,
};

// 4. Data profil, skill, dan kontak (disinkronkan dengan i18n/id, skills.ts, dan socials.ts)
const staticChunks: KnowledgeChunk[] = [
  {
    id: "profile-main",
    category: "profile",
    keywords: uniqueLower([
      "siapa",
      "profil",
      "tentang",
      "nagata",
      "darmawan",
      "nama",
      "role",
      "peran",
      "fokus",
      "asal",
      "lokasi",
      "domisili",
      "tinggal",
      ...locationKeywords,
      "status",
      "magang",
      "internship",
      "kolaborasi",
      "collaboration",
      "bahasa",
      "who",
      "about",
      "profile",
      "name",
      "location",
      "based",
    ]),
    content: cleanText(
      `${aboutBio} Peran (role): Software Developer. ` +
        (currentEducation
          ? `Saat ini menempuh ${currentEducation.degree.id} (${currentEducation.degree.en}) di ${currentEducation.institution} (${currentEducation.period.id}). `
          : "") +
        `Berbasis di ${contact.locationValue}. Status: ${hero.badge}. Fokus utama di halaman utama: Web Development dan Business Solutions. ` +
        `Saat ini menampilkan ${projectsData.length} proyek dan ${certificatesData.length} sertifikat & pelatihan di portofolio ini. ` +
        `Website portofolio mendukung 3 bahasa: Bahasa Indonesia (ID), English (EN), dan Jepang (JA).`
    ),
  },
  {
    id: "skills-main",
    category: "skill",
    keywords: uniqueLower([
      "skill",
      "keahlian",
      "teknologi",
      "bahasa",
      "pemrograman",
      "framework",
      "stack",
      "tech",
      "tools",
      "database",
      "deployment",
      "frontend",
      "backend",
      "mobile",
      "data",
      "ai",
      "spasial",
      ...skills.groups.map((group) => group.title),
      ...groupedSkillItems,
      ...extraRunningSkills,
    ]),
    content: `Keahlian, bahasa pemrograman, framework, database, dan tools yang tercantum di portofolio Nagata meliputi: ${fullSkillsDescription} Catatan: daftar keahlian ini tidak selalu berarti sudah ada proyek yang dipublikasikan untuk setiap teknologi; selalu rujuk daftar proyek (projects-summary) untuk memastikan proyek apa saja yang sudah ada.`,
  },
  {
    id: "contact-main",
    category: "contact",
    keywords: uniqueLower([
      "kontak",
      "hubungi",
      "email",
      emailDomainKeyword,
      ...socialKeywords,
      "sosial",
      "sosmed",
      "tautan",
      "link",
      "lokasi",
      "alamat",
      ...locationKeywords,
      "magang",
      "kolaborasi",
      "pesan",
      "form",
      "contact",
      "reach",
      "social",
      "hire",
    ]),
    content: cleanText(
      `Untuk menghubungi Nagata Darmawan (${contact.subtitle}): ` +
        `Email: ${CONTACT_EMAIL}. Lokasi: ${contact.locationValue}. ` +
        `Tautan sosial: ${formattedSocialLinks}. ` +
        `Pengunjung juga dapat mengisi form pesan pada bagian Contact di website ini (pengiriman akan membuka aplikasi email ke ${CONTACT_EMAIL}).`
    ),
  },
];

export const knowledgeBase: KnowledgeChunk[] = [
  ...staticChunks,
  allProjectsSummaryChunk,
  ...projectChunks,
  ...educationChunks,
  allCertificatesSummaryChunk,
  ...certificateChunks,
];