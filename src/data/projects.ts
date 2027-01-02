export interface ProjectItem {
  id: string;
  category: "software" | "data" | "system";
  title: string;
  year: string;
  // Penjelasan singkat (untuk card di beranda & halaman /projects)
  summary: {
    id: string;
    en: string;
    ja: string;
  };
  // Penjelasan panjang (khusus halaman detail /projects/[slug])
  description?: {
    id: string;
    en: string;
    ja: string;
  };
  tags: string[];
  imageUrl?: string; // Isi URL atau path lokal "/images/..." (opsional)
  gallery?: string[]; // Daftar foto untuk galeri di halaman detail (gaya Play Store)
  demoUrl?: string;
  repoUrl?: string;
}

export const projectsData: ProjectItem[] = [
  {
    id: "nagata-darmawan",
    category: "software",
    title: "Nagata Darmawan",
    year: "2026",
    summary: {
      id: "Website personal identity dan hub digital pribadi yang merangkum profil, eksplorasi keuangan, catatan belajar, serta arsip karya.",
      en: "Personal identity website and digital hub encompassing profile, finance exploration, learning notes, and curated archives.",
      ja: "プロフィール、金融の探求、学習記録、制作アーカイブをまとめたパーソナルアイデンティティ・デジタルハブ。",
    },
    description: {
      id: "Nagata Darmawan adalah website personal identity dan ruang digital pribadi yang merepresentasikan profil, minat, serta perjalanan belajar di luar sekadar etalase portofolio teknis.\n\nWebsite ini menjadi pusat dokumentasi lintas bidang—mulai dari pengembangan perangkat lunak, eksplorasi keuangan & investasi, hingga catatan dan aktivitas pribadi—sehingga pengunjung dapat mengenal karakter dan arah karya secara lebih utuh.\n\nDibangun menggunakan Next.js, Tailwind CSS, dan TypeScript dengan tampilan responsif, performa pemuatan cepat, navigasi dinamis, halaman indeks dengan filter serta paginasi, dan halaman detail berbasis dynamic routing.",
      en: "Nagata Darmawan is a personal identity website and digital space that represents profile, interests, and learning journeys beyond a typical technical portfolio showcase.\n\nIt serves as a cross-disciplinary documentation hub—covering software development, finance & investment exploration, as well as personal notes and activities—giving visitors a fuller picture of the person behind the work.\n\nBuilt with Next.js, Tailwind CSS, and TypeScript, it features a responsive layout, fast loading performance, dynamic navigation, a filterable and paginated index, and dynamic routing for detail pages.",
      ja: "Nagata Darmawanは、単なる技術ポートフォリオの枠を超え、プロフィールや関心分野、学びの歩みを表現するパーソナルアイデンティティ・デジタル空間です。\n\nソフトウェア開発、金融・投資の探求、個人の記録や活動など分野を横断するドキュメントハブとして機能し、制作者の人物像や方向性をより多角的に伝えます。\n\nNext.js、Tailwind CSS、TypeScriptで構築され、レスポンシブなレイアウト、高速な表示性能、動的ナビゲーション、フィルタ・ページネーション付き一覧、動的ルーティングによる詳細ページを備えています。",
    },
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    imageUrl: "/images/projects/nagatadarmawan/nagatadarmawan.png",
    gallery: [
      "/images/projects/nagatadarmawan/nagatadarmawan.png",
      "/images/projects/nagatadarmawan/nagatadarmawan-2.png",
      "/images/projects/nagatadarmawan/nagatadarmawan-3.png",
    ],
    demoUrl: "https://nagatadarmawan.vercel.app",
    repoUrl: "https://github.com/",
  },
  {
    id: "portfolio-nagata",
    category: "software",
    title: "Portfolio Nagata Darmawan",
    year: "2026",
    summary: {
      id: "Website portofolio developer interaktif dengan integrasi AI Chatbot (RAG) yang menampilkan profil, keahlian teknis, dan etalase proyek pilihan.",
      en: "Interactive developer portfolio website featuring an integrated RAG-based AI Chatbot, showcasing profile, technical skills, and curated software projects.",
      ja: "RAGベースのAIチャットボットを統合し、プロフィール、技術スキル、厳選された開発プロジェクトを紹介するインタラクティブな開発者ポートフォリオサイト。",
    },
    description: {
      id: "Portfolio Nagata Darmawan adalah website portofolio developer yang dirancang sebagai etalase utama untuk menampilkan karya, keahlian teknis, dan pengalaman pengembangan perangkat lunak secara terstruktur.\n\nWebsite ini menampilkan deretan proyek pilihan mulai dari AgroFly, Persekat Tegal, ribuanMDPL.id, AngonDuit, hingga SIMESTRA Ekstrakurikuler lengkap dengan ringkasan, tech stack, dan tautan akses langsung.\n\nDilengkapi juga dengan fitur AI Chatbot interaktif berbasis RAG (Retrieval-Augmented Generation) yang mendukung berbagai bahasa untuk menjawab pertanyaan pengunjung seputar profil, keahlian, pengalaman, dan proyek secara langsung dan kontekstual.\n\nDibangun menggunakan Next.js, Tailwind CSS, dan TypeScript dengan antarmuka responsif, performa pemuatan cepat, serta navigasi yang intuitif sehingga nyaman dijelajahi baik oleh rekruter, kolaborator, maupun pengunjung melalui desktop maupun perangkat seluler.",
      en: "Portfolio Nagata Darmawan is a developer portfolio website designed as a central showcase for presenting software engineering works, technical skills, and development experience in a structured layout.\n\nIt highlights curated projects including AgroFly, Persekat Tegal, ribuanMDPL.id, AngonDuit, and SIMESTRA Ekstrakurikuler, complete with summaries, tech stacks, and direct links.\n\nIt also features an interactive RAG-based (Retrieval-Augmented Generation) AI Chatbot with multi-language support, enabling visitors to ask questions and receive contextual answers about the developer's profile, skills, experience, and projects directly.\n\nBuilt with Next.js, Tailwind CSS, and TypeScript, it delivers a responsive interface, fast loading performance, and intuitive navigation tailored for recruiters, collaborators, and visitors across both desktop and mobile devices.",
      ja: "Portfolio Nagata Darmawan は、ソフトウェア開発の実績、技術スキル、開発経験を分かりやすく紹介するために設計された開発者ポートフォリオサイトです。\n\nAgroFly、Persekat Tegal、ribuanMDPL.id、AngonDuit、SIMESTRA Ekstrakurikulerなどの厳選プロジェクトを、概要・使用技術・直接リンクとともに掲載しています。\n\nさらに、多言語対応のRAG（検索拡張生成）ベースAIチャットボットを搭載しており、訪問者がプロフィール、スキル、経験、プロジェクトについて直接質問し、文脈に沿った回答を得ることができます。\n\nNext.js、Tailwind CSS、TypeScriptで構築され、レスポンシブなデザインと高速な表示性能、直感的なナビゲーションにより、採用担当者や協業者、訪問者がPC・スマートフォンのどちらからでも快適に閲覧できます。",
    },
    tags: ["Next.js", "Tailwind CSS", "TypeScript", "AI Chatbot", "RAG"],
    imageUrl: "/images/projects/portfolionagatadarmawan/portfolionagatadarmawan.png",
    gallery: [
      "/images/projects/portfolionagatadarmawan/portfolionagatadarmawan-1.png",
      "/images/projects/portfolionagatadarmawan/portfolionagatadarmawan-2.png",
      "/images/projects/portfolionagatadarmawan/portfolionagatadarmawan-3.png",
    ],
    demoUrl: "https://portfolionagatadarmawan.vercel.app",
    repoUrl: "https://github.com/NagataDarmawan/portfolio.nagatadarmawan.git",
  },
  {
    id: "agrofly",
    category: "software",
    title: "AgroFly",
    year: "2026",
    summary: {
      id: "Platform web modern untuk layanan dan solusi pemantauan pertanian berbasis teknologi drone.",
      en: "Modern web platform for drone-based agricultural monitoring services and solutions.",
      ja: "ドローン技術を活用した農業モニタリングサービス・ソリューションのためのモダンなWebプラットフォーム。",
    },
    description: {
      id: "AgroFly adalah platform web yang dirancang untuk memperkenalkan dan mengelola layanan pertanian berbasis teknologi drone. Tampilan antarmuka dibangun agar informatif, cepat diakses, dan responsif di berbagai ukuran layar.\n\nProyek ini difokuskan pada penyajian layanan secara terstruktur serta kemudahan bagi pengunjung untuk memahami manfaat otomasi dan pemetaan udara di sektor pertanian modern.",
      en: "AgroFly is a web platform designed to showcase and manage drone-based agricultural services. The interface is built to be informative, fast, and responsive across different screen sizes.\n\nThis project focuses on structured service presentation and making it easy for visitors to understand the benefits of automation and aerial mapping in modern agriculture.",
      ja: "AgroFlyは、ドローン技術を活用した農業サービスを紹介・管理するために設計されたWebプラットフォームです。さまざまな画面サイズで快適に閲覧できるよう、高速でレスポンシブなインターフェースを採用しています。\n\n現代農業における自動化や空撮マッピングのメリットを分かりやすく伝えるため、サービス情報を整理して構成しています。",
    },
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    imageUrl: "/images/projects/agrofly.png",
    demoUrl: "https://agrofly.vercel.app",
    repoUrl: "https://github.com/",
  },
  {
    id: "persekat-tegal",
    category: "software",
    title: "Persekat Tegal",
    year: "2026",
    summary: {
      id: "Konsep website penggemar tidak resmi untuk klub sepak bola Persekat Tegal dengan sorotan laga, profil skuad, dan klasemen.",
      en: "Unofficial fan website concept for Persekat Tegal football club featuring match highlights, squad profiles, and standings.",
      ja: "サッカークラブ「Persekat Tegal」の非公式ファンサイトコンセプト。試合ハイライト、選手プロフィール、順位表を掲載。",
    },
    description: {
      id: "Persekat Tegal (BolaTegal) adalah konsep website penggemar tidak resmi untuk mendukung klub sepak bola lokal Persekat Tegal. Website ini menyajikan informasi pertandingan, sorotan laga, profil skuad, hingga klasemen liga dalam satu tampilan yang bersih.\n\nDibangun dengan fokus pada kecepatan akses dan kenyamanan membaca baik melalui perangkat desktop maupun ponsel bagi para suporter.",
      en: "Persekat Tegal (BolaTegal) is an unofficial fan website concept dedicated to supporting the local football club Persekat Tegal. It brings together match information, highlights, squad profiles, and league standings in one clean interface.\n\nBuilt with a focus on fast loading and comfortable readability for supporters on both desktop and mobile devices.",
      ja: "Persekat Tegal（BolaTegal）は、地元サッカークラブPersekat Tegalを応援する非公式ファンサイトのコンセプトです。試合情報、ハイライト、選手プロフィール、リーグ順位表をシンプルで見やすいUIにまとめています。\n\nデスクトップとモバイルの両方で快適に閲覧できるよう、表示速度と読みやすさを重視して構築しました。",
    },
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    imageUrl: "/images/projects/bolategal.png",
    demoUrl: "https://bolategal.vercel.app",
    repoUrl: "https://github.com/",
  },
  {
    id: "ribuanmdpl",
    category: "software",
    title: "ribuanMDPL.id",
    year: "2026",
    summary: {
      id: "Website informasi dan eksplorasi pendakian gunung serta wisata alam ketinggian di Indonesia.",
      en: "Information and exploration website for mountain hiking and high-altitude nature destinations in Indonesia.",
      ja: "インドネシアの登山・山岳自然スポットを紹介する情報・探索Webサイト。",
    },
    description: {
      id: "ribuanMDPL.id adalah platform web yang dirancang untuk menghadirkan informasi dan eksplorasi seputar aktivitas pendakian gunung serta destinasi alam di dataran tinggi Indonesia.\n\nAntarmuka dibuat responsif dan mudah dijelajahi sehingga pengguna dapat menemukan informasi rute dan destinasi secara nyaman melalui berbagai perangkat.",
      en: "ribuanMDPL.id is a web platform created to provide information and exploration around mountain hiking and highland nature destinations in Indonesia.\n\nThe interface is crafted to be responsive and easy to browse, allowing users to explore routes and destinations smoothly across devices.",
      ja: "ribuanMDPL.idは、インドネシアの登山や高原の自然スポットに関する情報を提供・探索するためのWebプラットフォームです。\n\nさまざまなデバイスからルートやスポット情報を快適に閲覧できるよう、レスポンシブで使いやすいインターフェースを実装しています。",
    },
    tags: ["Next.js", "Tailwind CSS", "TypeScript"],
    imageUrl: "/images/projects/ribuanmdpl.png",
    demoUrl: "https://ribuanmdpl.vercel.app",
    repoUrl: "https://github.com/",
  },
  {
    id: "angonduit",
    category: "software",
    title: "AngonDuit",
    year: "2026",
    summary: {
      id: "Aplikasi pelacak portofolio investasi multi-mata uang (IDR/USD) dengan pencatatan dividen, IPO, dan ekspor laporan.",
      en: "Multi-currency (IDR/USD) investment portfolio tracker with dividend logging, IPO conversion, and report exports.",
      ja: "配当記録、IPO管理、レポート出力機能を備えた多通貨（IDR/USD）投資ポートフォリオ管理アプリ。",
    },
    description: {
      id: "AngonDuit adalah aplikasi pelacak portofolio investasi pribadi yang mendukung pencatatan aset dalam mata uang IDR maupun USD dalam satu dashboard terpadu. Dibangun menggunakan Next.js di sisi frontend, Express.js sebagai backend API, dan Prisma ORM.\n\nAplikasi ini mempermudah pencatatan alokasi saham dan E-IPO beserta konversi otomatisnya, riwayat dividen, hingga fitur ekspor laporan ke format Excel/CSV untuk kebutuhan analisis lanjutan.",
      en: "AngonDuit is a personal investment portfolio tracker that supports tracking assets in both IDR and USD within a single unified dashboard. Built with Next.js on the frontend, Express.js for the backend API, and Prisma ORM.\n\nIt simplifies tracking stock and E-IPO allocations with automated conversion, dividend history, and report exports to Excel/CSV formats for further analysis.",
      ja: "AngonDuitは、IDRとUSDの両通貨の資産を単一のダッシュボードで一元管理できる個人向け投資ポートフォリオ管理アプリです。フロントエンドにNext.js、バックエンドAPIにExpress.js、ORMにPrismaを採用しています。\n\n株式やE-IPOの配分・自動換算、配当履歴の記録、さらに分析用のExcel/CSV形式でのレポート出力機能を備えています。",
    },
    tags: ["Next.js", "Express.js", "Prisma"],
    imageUrl: "/images/projects/angonduit.png",
    demoUrl: "",
    repoUrl: "https://github.com/",
  },
  {
    id: "simestra",
    category: "system",
    title: "SIMESTRA Ekstrakurikuler",
    year: "2026",
    summary: {
      id: "Platform manajemen kegiatan ekstrakurikuler sekolah dengan pembagian hak akses Superadmin dan Pengelola.",
      en: "School extracurricular management platform with role-based access for Superadmin and Coordinators.",
      ja: "特権管理者と担当者ごとの権限管理を備えた学校の部活動・課外活動管理プラットフォーム。",
    },
    description: {
      id: "SIMESTRA Ekstrakurikuler adalah platform web untuk mendigitalisasi pengelolaan kegiatan ekstrakurikuler di lingkungan sekolah. Sistem ini memisahkan hak akses antara peran Superadmin dan Pengelola Ekskul agar proses pendataan, penjadwalan, dan pemantauan kegiatan berjalan lebih tertata.\n\nDibangun menggunakan Next.js, Tailwind CSS, dan PostgreSQL dengan tampilan yang responsif agar mudah diakses baik oleh pihak sekolah maupun pengelola.",
      en: "SIMESTRA Ekstrakurikuler is a web platform designed to digitize school extracurricular management. It separates permissions between Superadmin and Coordinator roles to keep data management, scheduling, and activity monitoring well organized.\n\nBuilt with Next.js, Tailwind CSS, and PostgreSQL with a responsive interface accessible for both school administrators and coordinators.",
      ja: "SIMESTRA Ekstrakurikulerは、学校の部活動・課外活動管理をデジタル化するWebプラットフォームです。特権管理者と担当者の権限を分離することで、データ管理やスケジュール調整、活動状況の確認を効率化します。\n\nNext.js、Tailwind CSS、PostgreSQLを用いて構築され、レスポンシブなUIでどこからでも利用できます。",
    },
    tags: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    imageUrl: "/images/projects/simestra.png",
    demoUrl: "",
    repoUrl: "https://github.com/",
  },
  {
    id: "simap-presensi",
    category: "system",
    title: "SIMAP Presensi",
    year: "2026",
    summary: {
      id: "Sistem manajemen absensi dan presensi digital untuk memantau kehadiran serta merekap laporan secara terstruktur.",
      en: "Digital attendance management system for tracking presence and generating structured reports.",
      ja: "出欠状況を追跡し、整理されたレポートを作成するためのデジタル出席管理システム。",
    },
    description: {
      id: "SIMAP Presensi adalah sistem informasi yang dirancang untuk mempermudah pencatatan, pemantauan, dan rekapitulasi kehadiran secara digital. Sistem ini membantu mengurangi kesalahan pencatatan manual serta mempercepat proses pembuatan laporan presensi.\n\nDibangun dengan antarmuka yang bersih dan responsif sehingga memudahkan pengelola maupun pengguna dalam mengakses riwayat kehadiran dengan cepat.",
      en: "SIMAP Presensi is an information system designed to streamline digital attendance recording, monitoring, and reporting. It helps reduce manual logging errors and speeds up the generation of attendance summaries.\n\nBuilt with a clean and responsive interface, making it easy for administrators and users to access attendance records quickly.",
      ja: "SIMAP Presensiは、デジタルでの出席記録・監視・集計を効率化するために設計された情報システムです。手作業による記録ミスを減らし、出席レポートの作成を迅速化します。\n\nシンプルでレスポンシブなインターフェースを採用し、管理者・利用者の双方が履歴をすぐに確認できます。",
    },
    tags: ["Next.js", "Tailwind CSS", "PostgreSQL"],
    imageUrl: "/images/projects/simap-presensi.png",
    demoUrl: "",
    repoUrl: "https://github.com/",
  },
];