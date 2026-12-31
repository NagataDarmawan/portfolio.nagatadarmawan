"use client";

import Button from "@/components/ui/Button";
import DashedCircles from "@/components/ui/DashedCircles";
import { projectsData } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { about as aboutId } from "@/data/i18n/id/about";
import { about as aboutEn } from "@/data/i18n/en/about";
import { about as aboutJa } from "@/data/i18n/ja/about";

// Isi dengan URL gambar (misal: "https://example.com/foto.jpg")
// atau path lokal di folder public (misal: "/images/profile.jpg")
// Kosongkan ("") jika ingin menampilkan inisial "ND."
const PROFILE_IMAGE_URL = "/images/foto-pribadi/nagata-bg biru.jpeg";

const aboutText = {
  id: aboutId,
  en: aboutEn,
  ja: aboutJa,
};

export default function About() {
  const { lang } = useLanguage();
  const t = aboutText[lang];

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-cream-dark py-20 md:py-28"
    >
      {/* Background Layer: Grid Kotak-Kotak + Lingkaran Putus-Putus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Grid Kotak Tegas (Sama seperti Hero) */}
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

        {/* Lingkaran Putus-Putus Oranye (Posisi Acak Berbeda) */}
        <DashedCircles seed={2} count={6} opacity={0.35} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 md:px-12 lg:px-16">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sisi Kiri: Kartu Profil / Slot Foto */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-sm lg:mx-0">
              {/* Offset Shadow Oranye */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-3 translate-y-3 rounded-xl bg-accent"
              />

              {/* Bingkai Utama */}
              <div className="relative overflow-hidden rounded-xl border border-ink bg-cream">
                {/* Area Foto / Fallback Inisial */}
                <div className="relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden bg-ink text-cream">
                  {PROFILE_IMAGE_URL ? (
                    <img
                      src={PROFILE_IMAGE_URL}
                      alt="Nagata Darmawan"
                      className="h-full w-full object-cover object-top"
                    />
                  ) : (
                    <>
                      <span className="font-mono text-6xl font-extrabold tracking-tighter text-accent sm:text-7xl">
                        ND.
                      </span>
                      <span className="mt-3 font-mono text-xs uppercase tracking-widest text-cream/50">
                        Nagata Darmawan
                      </span>
                    </>
                  )}
                </div>

                {/* Strip Info Bawah Kartu */}
                <div className="grid grid-cols-2 divide-x divide-ink/10 border-t border-ink bg-cream">
                  <div className="p-3.5 sm:p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {t.locationLabel}
                    </p>
                    <p className="mt-0.5 text-xs font-bold text-ink sm:text-sm">
                      {t.locationValue}
                    </p>
                  </div>
                  <div className="p-3.5 sm:p-4">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
                      {t.statusLabel}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-ink sm:text-sm">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-accent" />
                      {t.statusValue}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sisi Kanan: Narasi & Statistik */}
          <div className="lg:col-span-7">
            {/* Eyebrow Badge */}
            <div className="mb-4 inline-flex w-fit -skew-x-12 items-center border border-ink/15 bg-cream px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
              <span className="skew-x-12">{t.eyebrow}</span>
            </div>

            {/* Judul */}
            <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
              {t.titleStart}{" "}
              <span className="text-accent">{t.titleHighlight}</span>
            </h2>

            {/* Paragraf Cerita */}
            <div className="mt-6 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {t.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Statistik Ringkas (Dinamis dari projectsData & D4, Tanpa Card) */}
            <div className="mt-8 grid max-w-md grid-cols-2 gap-6 border-t border-ink/15 pt-6 sm:gap-10">
              {t.stats.map((stat, index) => (
                <div key={stat.label}>
                  <p className="text-2xl font-extrabold tracking-tight text-accent sm:text-3xl">
                    {index === 0 ? `${projectsData.length}+` : stat.value}
                  </p>
                  <p className="mt-1 font-mono text-[10px] font-medium uppercase tracking-wider text-ink-muted sm:text-xs">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Tombol Aksi */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-4">
              <Button
                href="/projects"
                variant="primary"
                className="w-full sm:w-auto"
              >
                {t.ctaProjects}
              </Button>
              <Button
                href="/cv.pdf"
                download="CV-Nagata-Darmawan.pdf"
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                className="w-full sm:w-auto"
              >
                {t.ctaCv}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}