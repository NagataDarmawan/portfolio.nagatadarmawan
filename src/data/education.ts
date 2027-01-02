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
  credentialId?: string;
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
    id: "dts-intermediate-web-dev",
    year: "Agt 2026",
    title: {
      id: "Intermediate Assistant Web Developer - VBL (Digital Talent Academy)",
      en: "Intermediate Assistant Web Developer - VBL (Digital Talent Academy)",
      ja: "中級アシスタントWeb開発者 - VBL (Digital Talent Academy)",
    },
    issuer: {
      id: "Digital Talent Scholarship",
      en: "Digital Talent Scholarship",
      ja: "Digital Talent Scholarship",
    },
    credentialId: "212128331110-13",
    imageUrl: "images/sertifikat/Intermediate Assistant Web Developer - VBL (Digital Talent Academy).png",
  },
  {
    id: "dts-fundamental-web-dev",
    year: "Jul 2026",
    title: {
      id: "Fundamental Assistant Web Developer - VBL (Digital Talent Academy)",
      en: "Fundamental Assistant Web Developer - VBL (Digital Talent Academy)",
      ja: "基礎アシスタントWeb開発者 - VBL (Digital Talent Academy)",
    },
    issuer: {
      id: "Digital Talent Scholarship",
      en: "Digital Talent Scholarship",
      ja: "Digital Talent Scholarship",
    },
    credentialId: "212128251110-17",
    imageUrl: "",
  },
  {
    id: "dts-mindset-digital",
    year: "Jul 2026",
    title: {
      id: "Mindset Digital (Micro Skill)",
      en: "Digital Mindset (Micro Skill)",
      ja: "デジタルマインドセット（マイクロスキル）",
    },
    issuer: {
      id: "Digital Talent Scholarship",
      en: "Digital Talent Scholarship",
      ja: "Digital Talent Scholarship",
    },
    credentialId: "2299815850-25750",
    imageUrl: "",
  },
  {
    id: "huawei-math-basic",
    year: "Nov 2025",
    title: {
      id: "Math Basic",
      en: "Math Basic",
      ja: "数学基礎（Math Basic）",
    },
    issuer: {
      id: "Huawei",
      en: "Huawei",
      ja: "Huawei",
    },
    credentialId: "EBG20251118000019",
    imageUrl: "",
  },
  {
    id: "uhn-mobile-dev-workshop",
    year: "Nov 2025",
    title: {
      id: 'National IT Workshop "MOBILE DEVELOPMENT"',
      en: 'National IT Workshop "MOBILE DEVELOPMENT"',
      ja: '全国ITワークショップ「MOBILE DEVELOPMENT」',
    },
    issuer: {
      id: "Universitas Harkat Negeri",
      en: "Universitas Harkat Negeri",
      ja: "Universitas Harkat Negeri",
    },
    credentialId: "216.25/HMPTI.KMUHN/XI/2025",
    imageUrl: "",
  },
  {
    id: "huawei-info-rep-data-org",
    year: "Jun 2025",
    title: {
      id: "Information Representation and Data Organization",
      en: "Information Representation and Data Organization",
      ja: "情報表現とデータ構造（Information Representation and Data Organization）",
    },
    issuer: {
      id: "Huawei",
      en: "Huawei",
      ja: "Huawei",
    },
    credentialId: "ICT20250607000001",
    imageUrl: "",
  },
  {
    id: "huawei-algo-program-design",
    year: "Jun 2025",
    title: {
      id: "Algorithm and Program Design",
      en: "Algorithm and Program Design",
      ja: "アルゴリズムとプログラム設計（Algorithm and Program Design）",
    },
    issuer: {
      id: "Huawei",
      en: "Huawei",
      ja: "Huawei",
    },
    credentialId: "ICT20250606000073",
    imageUrl: "",
  },
  {
    id: "poltek-harber-uiux-workshop",
    year: "Jun 2025",
    title: {
      id: "Workshop UI/UX Design Strategy from Zero to Hero",
      en: "Workshop UI/UX Design Strategy from Zero to Hero",
      ja: "ワークショップ：ゼロからヒーローへのUI/UXデザイン戦略",
    },
    issuer: {
      id: "Politeknik Harapan Bersama",
      en: "Politeknik Harapan Bersama",
      ja: "Politeknik Harapan Bersama",
    },
    credentialId: "055.25/HMPTI.KMPOLTEKHARBER/VI/2025",
    imageUrl: "",
  },
];