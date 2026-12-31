"use client";

import { useState, useEffect } from "react";
import {
  educationData,
  certificatesData,
  type CertificateItem,
} from "@/data/education";
import WaveDivider from "@/components/ui/WaveDivider";
import DashedCircles from "@/components/ui/DashedCircles";
import { useLanguage } from "@/context/LanguageContext";
import { education as educationId } from "@/data/i18n/id/education";
import { education as educationEn } from "@/data/i18n/en/education";
import { education as educationJa } from "@/data/i18n/ja/education";

const DESKTOP_PAGE_SIZE = 6;

const educationLabels = {
  id: educationId,
  en: educationEn,
  ja: educationJa,
};

export default function Education() {
  const { lang } = useLanguage();
  const t = educationLabels[lang];

  const [mobileCertIndex, setMobileCertIndex] = useState(0);
  const [desktopPage, setDesktopPage] = useState(0);
  const [selectedCertIndex, setSelectedCertIndex] = useState<number | null>(
    null
  );

  const totalCerts = certificatesData.length;
  const totalDesktopPages = Math.ceil(totalCerts / DESKTOP_PAGE_SIZE);
  const startIndex = desktopPage * DESKTOP_PAGE_SIZE;
  const visibleDesktopCerts = certificatesData.slice(
    startIndex,
    startIndex + DESKTOP_PAGE_SIZE
  );

  const activeMobileCert = certificatesData[mobileCertIndex];
  const selectedCert: CertificateItem | null =
    selectedCertIndex !== null ? certificatesData[selectedCertIndex] : null;

  const handleMobilePrev = () => {
    setMobileCertIndex((prev) => (prev - 1 + totalCerts) % totalCerts);
  };

  const handleMobileNext = () => {
    setMobileCertIndex((prev) => (prev + 1) % totalCerts);
  };

  const handleDesktopPrev = () => {
    setDesktopPage(
      (prev) => (prev - 1 + totalDesktopPages) % totalDesktopPages
    );
  };

  const handleDesktopNext = () => {
    setDesktopPage((prev) => (prev + 1) % totalDesktopPages);
  };

  const handleModalPrev = () => {
    setSelectedCertIndex((prev) =>
      prev === null ? null : (prev - 1 + totalCerts) % totalCerts
    );
  };

  const handleModalNext = () => {
    setSelectedCertIndex((prev) =>
      prev === null ? null : (prev + 1) % totalCerts
    );
  };

  useEffect(() => {
    if (selectedCertIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedCertIndex]);

  useEffect(() => {
    if (selectedCertIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCertIndex(null);
      if (e.key === "ArrowLeft") handleModalPrev();
      if (e.key === "ArrowRight") handleModalNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedCertIndex, totalCerts]);

  return (
    <section
      id="education"
      className="relative w-full overflow-hidden bg-ink py-24 text-cream md:py-32"
    >
      {/* Background Layer: Grid Kotak-Kotak + Lingkaran Putus-Putus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Grid Kotak Tegas (Sama seperti Hero, About, Projects & Skills) */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--color-cream, #faf8f5) 1px, transparent 1px), linear-gradient(to bottom, var(--color-cream, #faf8f5) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 90% 80% at 50% 45%, black 60%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 90% 80% at 50% 45%, black 60%, transparent 100%)",
          }}
        />

        {/* Lingkaran Putus-Putus Oranye (Posisi Acak Berbeda) */}
        <DashedCircles seed={5} count={7} opacity={0.3} />
      </div>

      {/* Gerigi Atas: Skills (bg-cream) -> Education (bg-ink) */}
      <div className="absolute inset-x-0 top-0 z-10 bg-cream">
        <WaveDivider fill="var(--color-ink, #111111)" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 md:px-12 lg:px-16">
        {/* Header Section */}
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex w-fit -skew-x-12 items-center border border-cream/15 bg-cream/5 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
            <span className="skew-x-12">{t.eyebrow}</span>
          </div>

          <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-cream sm:text-4xl lg:text-[2.75rem]">
            {t.titleStart}{" "}
            <span className="text-accent">{t.titleHighlight}</span>
          </h2>
        </div>

        {/* 2 Kolom: Pendidikan & Sertifikat */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Kolom Kiri: Timeline Pendidikan */}
          <div className="lg:col-span-4">
            <h3 className="mb-6 flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest text-cream/70">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {t.eduHeading}
            </h3>

            <div className="relative space-y-8 border-l border-cream/15 pl-6">
              {educationData.map((edu) => (
                <div key={edu.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-ink bg-accent"
                  />

                  <span className="inline-flex -skew-x-12 items-center border border-cream/15 bg-cream/5 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-accent">
                    <span className="skew-x-12">{edu.period[lang]}</span>
                  </span>

                  <h4 className="mt-3 text-xl font-extrabold tracking-tight text-cream">
                    {edu.degree[lang]}
                  </h4>

                  <p className="mt-1 font-mono text-xs font-medium text-cream/70">
                    {edu.institution}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-cream/60">
                    {edu.description[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Kolom Kanan: Sertifikat */}
          <div className="lg:col-span-8">
            <h3 className="mb-6 flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-widest text-cream/70">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {t.certHeading}
            </h3>

            {/* Tampilan Mobile: 1 Kartu + Tombol Kiri Kanan */}
            <div className="sm:hidden">
              <button
                type="button"
                onClick={() => setSelectedCertIndex(mobileCertIndex)}
                className="group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-xl border border-cream/15 bg-cream/[0.03] text-left transition-all duration-300 hover:border-accent/70"
              >
                <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-cream/10 bg-[#1a1a1a]">
                  {activeMobileCert.imageUrl ? (
                    <img
                      src={activeMobileCert.imageUrl}
                      alt={activeMobileCert.title[lang]}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center p-4 text-center">
                      <span className="font-mono text-4xl font-extrabold tracking-tighter text-accent/50">
                        {String(mobileCertIndex + 1).padStart(2, "0")}
                      </span>
                      <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-cream/40">
                        {t.placeholderText}
                      </span>
                    </div>
                  )}

                  <span className="absolute top-2.5 right-2.5 inline-flex -skew-x-12 items-center border border-cream/15 bg-ink/85 px-2 py-0.5 font-mono text-[9px] font-semibold text-cream/90 backdrop-blur-sm">
                    <span className="skew-x-12">{activeMobileCert.year}</span>
                  </span>
                </div>

                <div className="p-4">
                  <h4 className="text-sm font-bold leading-snug tracking-tight text-cream">
                    {activeMobileCert.title[lang]}
                  </h4>
                  <p className="mt-1 font-mono text-[11px] text-cream/55">
                    {activeMobileCert.issuer[lang]}
                  </p>
                </div>
              </button>

              {totalCerts > 1 && (
                <div className="mt-5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handleMobilePrev}
                    aria-label={t.prevAria}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-cream/20 bg-cream/10 font-mono text-base font-bold text-cream transition-colors hover:border-accent hover:bg-accent hover:text-white"
                  >
                    &lt;
                  </button>

                  <span className="min-w-[4.5ch] text-center font-mono text-sm font-bold text-cream tabular-nums">
                    {mobileCertIndex + 1} / {totalCerts}
                  </span>

                  <button
                    type="button"
                    onClick={handleMobileNext}
                    aria-label={t.nextAria}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-cream/20 bg-cream/10 font-mono text-base font-bold text-cream transition-colors hover:border-accent hover:bg-accent hover:text-white"
                  >
                    &gt;
                  </button>
                </div>
              )}
            </div>

            {/* Tampilan Tablet & Desktop: Maks 6 per halaman + Tombol jika > 6 */}
            <div className="hidden sm:block">
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {visibleDesktopCerts.map((cert, idx) => {
                  const globalIndex = startIndex + idx;
                  return (
                    <button
                      key={cert.id}
                      type="button"
                      onClick={() => setSelectedCertIndex(globalIndex)}
                      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-cream/15 bg-cream/[0.03] text-left transition-all duration-300 hover:border-accent/70 hover:bg-cream/[0.06]"
                    >
                      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-cream/10 bg-[#1a1a1a]">
                        {cert.imageUrl ? (
                          <img
                            src={cert.imageUrl}
                            alt={cert.title[lang]}
                            className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center p-4 text-center">
                            <span className="font-mono text-3xl font-extrabold tracking-tighter text-accent/40 transition-colors group-hover:text-accent/75">
                              {String(globalIndex + 1).padStart(2, "0")}
                            </span>
                            <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-cream/35">
                              {t.placeholderText}
                            </span>
                          </div>
                        )}

                        <span className="absolute top-2.5 right-2.5 inline-flex -skew-x-12 items-center border border-cream/15 bg-ink/85 px-2 py-0.5 font-mono text-[9px] font-semibold text-cream/90 backdrop-blur-sm">
                          <span className="skew-x-12">{cert.year}</span>
                        </span>
                      </div>

                      <div className="p-3.5">
                        <h4 className="text-sm font-bold leading-snug tracking-tight text-cream">
                          {cert.title[lang]}
                        </h4>
                        <p className="mt-1 font-mono text-[11px] text-cream/55">
                          {cert.issuer[lang]}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {totalDesktopPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handleDesktopPrev}
                    aria-label={t.prevAria}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-cream/20 bg-cream/10 font-mono text-base font-bold text-cream transition-colors hover:border-accent hover:bg-accent hover:text-white"
                  >
                    &lt;
                  </button>

                  <span className="min-w-[4.5ch] text-center font-mono text-sm font-bold text-cream tabular-nums">
                    {desktopPage + 1} / {totalDesktopPages}
                  </span>

                  <button
                    type="button"
                    onClick={handleDesktopNext}
                    aria-label={t.nextAria}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-cream/20 bg-cream/10 font-mono text-base font-bold text-cream transition-colors hover:border-accent hover:bg-accent hover:text-white"
                  >
                    &gt;
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Gerigi Bawah: Education (bg-ink) -> Contact (bg-cream-dark) */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-ink">
        <WaveDivider fill="var(--color-cream-dark, #ebe6dc)" />
      </div>

      {/* Modal Preview Foto Sertifikat */}
      {selectedCert && selectedCertIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm sm:p-6"
          onClick={() => setSelectedCertIndex(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-cream/20 bg-cream text-ink shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative flex aspect-[4/3] w-full items-center justify-center bg-ink">
              {selectedCert.imageUrl ? (
                <img
                  src={selectedCert.imageUrl}
                  alt={selectedCert.title[lang]}
                  className="h-full w-full object-contain"
                />
              ) : (
                <span className="px-14 text-center font-mono text-xs uppercase tracking-widest text-cream/50">
                  {t.emptyModalText}
                </span>
              )}

              <button
                type="button"
                onClick={() => setSelectedCertIndex(null)}
                aria-label={t.closeAria}
                className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-cream/25 bg-ink/85 font-mono text-lg font-bold text-cream transition-colors hover:border-accent hover:bg-accent hover:text-white"
              >
                ×
              </button>

              <button
                type="button"
                onClick={handleModalPrev}
                aria-label={t.prevAria}
                className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-cream/25 bg-ink/85 font-mono text-base font-bold text-cream transition-colors hover:border-accent hover:bg-accent hover:text-white"
              >
                &lt;
              </button>

              <button
                type="button"
                onClick={handleModalNext}
                aria-label={t.nextAria}
                className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-cream/25 bg-ink/85 font-mono text-base font-bold text-cream transition-colors hover:border-accent hover:bg-accent hover:text-white"
              >
                &gt;
              </button>
            </div>

            <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted tabular-nums">
                  {selectedCertIndex + 1} / {totalCerts}
                </p>
                <h4 className="mt-0.5 text-lg font-extrabold tracking-tight text-ink">
                  {selectedCert.title[lang]}
                </h4>
                <p className="mt-0.5 font-mono text-xs text-ink-muted">
                  {selectedCert.issuer[lang]}
                </p>
              </div>
              <span className="inline-flex shrink-0 -skew-x-12 items-center bg-accent px-3 py-1 font-mono text-[10px] font-bold text-white">
                <span className="skew-x-12">{selectedCert.year}</span>
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}