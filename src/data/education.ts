export interface EducationItem {
  id: string;
  period: {
    id: string;
    en: string;
    ja: string;
  };
  degree: {
    id: string;
    en: string;
    ja: string;
  };
  institution: string;
  description: {
    id: string;
    en: string;
    ja: string;
  };
}

export interface CertificateItem {
  id: string;
  year: string;
  title: {
    id: string;
    en: string;
    ja: string;
  };
  issuer: {
    id: string;
    en: string;
    ja: string;
  };
  imageUrl?: string; // Isi URL gambar atau path lokal, misal "/images/cert-1.jpg"
}

export const educationData: EducationItem[] = [
  {
    id: "uhn-d4",
    period: {
      id: "2024 – Sekarang",
      en: "2024 – Present",
      ja: "2024年 – 現在",
    },
    degree: {
      id: "D4 Teknik Informatika",
      en: "Applied Bachelor (D4) Informatics Engineering",
      ja: "情報工学（D4・応用学士課程）",
    },
    institution: "Universitas Harkat Negeri, Tegal",
    description: {
      id: "Fokus pada rekayasa perangkat lunak, sistem informasi, basis data, serta eksplorasi teknologi web dan data.",
      en: "Focused on software engineering, information systems, databases, and exploring modern web and data technologies.",
      ja: "ソフトウェア工学、情報システム、データベースを専攻し、モダンなWeb技術およびデータ技術の探究に注力しています。",
    },
  },
  {
    id: "smdk",
    period: {
      id: "2020 – 2023",
      en: "2020 – 2023",
      ja: "2020年 – 2023年",
    },
    degree: {
      id: "Ilmu Pengetahuan Sosial (IPS)",
      en: "Social Sciences (IPS)",
      ja: "社会科学（IPS）",
    },
    institution: "SMAN 1 Dukuhwaru, Kab. Tegal",
    description: {
      id: "Fokus pada ilmu sosial, ekonomi, dan analisis masalah, serta aktif mengembangkan kemampuan organisasi dan literasi digital.",
      en: "Focused on social sciences, economics, and problem analysis, while actively developing organizational skills and digital literacy.",
      ja: "社会科学、経済学、問題分析を学びながら、組織運営スキルとデジタルリテラシーの習得に積極的に取り組みました。",
    },
  },
];

export const certificatesData: CertificateItem[] = [
  {
    id: "cert-1",
    year: "2026",
    title: {
      id: "Sekolah Pasar Modal (Lanjutan)",
      en: "Capital Market School (Advanced)",
      ja: "資本市場スクール（上級）",
    },
    issuer: {
      id: "Bursa Efek Indonesia",
      en: "Indonesia Stock Exchange",
      ja: "インドネシア証券取引所",
    },
    imageUrl: "",
  },
  {
    id: "cert-2",
    year: "2025",
    title: {
      id: "Sekolah Pasar Modal (Dasar)",
      en: "Capital Market School (Basic)",
      ja: "資本市場スクール（基礎）",
    },
    issuer: {
      id: "Bursa Efek Indonesia",
      en: "Indonesia Stock Exchange",
      ja: "インドネシア証券取引所",
    },
    imageUrl: "",
  },
  {
    id: "cert-3",
    year: "2025",
    title: {
      id: "Invofest IT Talkshow & Seminar",
      en: "Invofest IT Talkshow & Seminar",
      ja: "Invofest ITトークショー & セミナー",
    },
    issuer: {
      id: "Invofest",
      en: "Invofest",
      ja: "Invofest",
    },
    imageUrl: "",
  },
  {
    id: "cert-4",
    year: "2026",
    title: {
      id: "Seminar Edukasi Keuangan",
      en: "Financial Education Seminar",
      ja: "金融教育セミナー",
    },
    issuer: {
      id: "Semarang",
      en: "Semarang",
      ja: "スマラン",
    },
    imageUrl: "",
  },
  {
    id: "cert-5",
    year: "2026",
    title: {
      id: "Sertifikat 05",
      en: "Certificate 05",
      ja: "資格・修了証 05",
    },
    issuer: {
      id: "Penyelenggara",
      en: "Issuer",
      ja: "発行元",
    },
    imageUrl: "",
  },
  {
    id: "cert-6",
    year: "2026",
    title: {
      id: "Sertifikat 06",
      en: "Certificate 06",
      ja: "資格・修了証 06",
    },
    issuer: {
      id: "Penyelenggara",
      en: "Issuer",
      ja: "発行元",
    },
    imageUrl: "",
  },
];