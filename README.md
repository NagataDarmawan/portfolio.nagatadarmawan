# Nagata Darmawan — Personal Brand & Web Portfolio

Website personal branding, portofolio, dan dokumentasi belajar pribadi milik **Nagata Darmawan** yang mencakup bidang pengembangan web, keuangan, sistem informasi, serta berbagai proyek pilihan. Dilengkapi dengan asisten AI interaktif berbasis RAG (*Retrieval-Augmented Generation*) dan dukungan multibahasa.

**Live Demo:** [portofolionagatadarmawan.vercel.app](https://portofolionagatadarmawan.vercel.app)

---

## ✨ Fitur Utama

- **Multibahasa (ID / EN / JA):** Dukungan penuh tiga bahasa (Indonesia, Inggris, dan Jepang) menggunakan React Context.
- **Tema Terang & Gelap:** Palet warna minimalis kontras tinggi (`cream` / `ink` / `accent`) dengan transisi halus.
- **Asisten AI (Nagata AI) Berbasis RAG:**
  - Terintegrasi dengan **Google Gemini API** (`gemini-3.5-flash-lite`) melalui Next.js API Route (`/api/chat`).
  - Konteks jawaban difilter langsung dari knowledge base lokal menggunakan *retriever* sehingga jawaban akurat, ringkas, dan bebas halusinasi.
  - Maskot robot interaktif (`RobotMascot`) dengan tombol melayang (*floating button*) di pojok kanan bawah.
  - Pembatasan panjang input maksimal **300 karakter** di sisi frontend maupun backend untuk efisiensi token dan keamanan API.
  - Otomatis mengubah URL live demo di dalam pesan balasan AI menjadi tautan yang dapat diklik.
- **Daftar & Detail Proyek Dinamis:**
  - Halaman daftar proyek (`/projects`) dengan filter kategori, *card* bertema gelap lengkap dengan *offset shadow* aksen oranye, dan *thumbnail* `aspect-[16/10]` (`object-contain` + *background blur*) agar tangkapan layar tidak terpotong.
  - Halaman detail proyek berbasis *dynamic routing* (`/projects/[id]`).
- **Bagian Pendidikan Modular:** Data dan komponen pendidikan yang terstruktur serta mendukung terjemahan multibahasa.
- **Responsif & Interaktif:** Dirancang optimal untuk tampilan desktop maupun mobile, dilengkapi animasi *reveal* dan *marquee*.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Bahasa:** TypeScript
- **Styling:** Tailwind CSS v4
- **AI / LLM:** Google Gemini API (`@google/genai`)
- **Deployment:** Vercel

---

## 📁 Struktur Folder Utama

```text
├── public/
│   └── images/projects/        # Aset thumbnail proyek
├── src/
│   ├── app/
│   │   ├── api/chat/           # API Route untuk Nagata AI (RAG + Gemini)
│   │   ├── lib/chatbot/        # Knowledge base & retriever RAG
│   │   ├── projects/           # Halaman daftar & detail proyek ([id])
│   │   └── globals.css         # Variabel tema, utility, & animasi CSS
│   ├── components/
│   │   ├── chatbot/            # ChatWindow & RobotMascot
│   │   ├── education/          # Komponen modular bagian pendidikan
│   │   ├── projects/           # ProjectCard & ProjectGridCard
│   │   ├── sections/           # Section utama beranda
│   │   └── ui/                 # FloatingAiButton & elemen UI lainnya
│   ├── context/                # LanguageContext (ID/EN/JA)
│   └── data/                   # Data proyek, pendidikan, & kamus i18n
├── .env.example                # Template environment variable
└── README.md
```

---

## 🚀 Menjalankan Secara Lokal

1. **Clone repositori**
   ```bash
   git clone [https://github.com/NagataDarmawan/](https://github.com/NagataDarmawan/)<nama-repo-kamu>.git
   cd <nama-repo-kamu>
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Konfigurasi Environment Variable**
   Salin file `.env.example` menjadi `.env.local`, lalu isi dengan API key Gemini milikmu:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   *(File `.env.local` sudah otomatis diabaikan oleh `.gitignore` agar aman dari commit ke GitHub.)*

4. **Jalankan server development**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser.

---

## ☁️ Deployment (Vercel)

1. Push proyek ke GitHub.
2. Hubungkan repositori ke **Vercel**.
3. Tambahkan `GEMINI_API_KEY` di menu **Project Settings → Environment Variables**.
4. Deploy proyek (atau lakukan **Redeploy** jika API key baru ditambahkan setelah build pertama).

---

## 📝 Lisensi

Dibuat oleh **Nagata Darmawan** — © 2026.