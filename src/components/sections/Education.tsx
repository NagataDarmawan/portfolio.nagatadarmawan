"use client";

import { useState } from "react";
import { educationData, certificatesData } from "@/data/education";
import WaveDivider from "@/components/ui/WaveDivider";
import DashedCircles from "@/components/ui/DashedCircles";
import CertificateCard from "@/components/education/CertificateCard";
import CertificateModal from "@/components/education/CertificateModal";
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

const navButtonClass =
  "flex h-10 w-11 -skew-x-12 cursor-pointer items-center justify-center border-2 border-cream bg-accent font-mono text-base font-bold text-white shadow-[3px_3px_0_0_var(--color-cream)] transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none";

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

  const handleMobilePrev = () =>
    setMobileCertIndex((prev) => (prev - 1 + totalCerts) % totalCerts);
  const handleMobileNext = () =>
    setMobileCertIndex((prev) => (prev + 1) % totalCerts);

  const handleDesktopPrev = () =>
    setDesktopPage(
      (prev) => (prev - 1 + totalDesktopPages) % totalDesktopPages
    );
  const handleDesktopNext = () =>
    setDesktopPage((prev) => (prev + 1) % totalDesktopPages);

  const handleModalPrev = () =>
    setSelectedCertIndex((prev) =>
      prev === null ? null : (prev - 1 + totalCerts) % totalCerts
    );
  const handleModalNext = () =>
    setSelectedCertIndex((prev) =>
      prev === null ? null : (prev + 1) % totalCerts
    );

  return (
    <section
      id="education"
      className="relative w-full overflow-hidden bg-ink py-24 text-cream md:py-32"
    >
      {/* Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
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
        <DashedCircles seed={5} count={7} opacity={0.3} />
      </div>

      {/* Gerigi Atas */}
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

            {/* Mobile: 1 Kartu */}
            <div className="sm:hidden">
              <CertificateCard
                cert={certificatesData[mobileCertIndex]}
                index={mobileCertIndex}
                lang={lang}
                placeholderText={t.placeholderText}
                variant="mobile"
                onClick={() => setSelectedCertIndex(mobileCertIndex)}
              />

              {totalCerts > 1 && (
                <div className="mt-5 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handleMobilePrev}
                    className={navButtonClass}
                  >
                    <span className="sr-only">{t.prevAria}</span>
                    <span aria-hidden="true" className="skew-x-12">
                      &lt;
                    </span>
                  </button>
                  <span className="min-w-[4.5ch] text-center font-mono text-sm font-bold text-cream tabular-nums">
                    {mobileCertIndex + 1} / {totalCerts}
                  </span>
                  <button
                    type="button"
                    onClick={handleMobileNext}
                    className={navButtonClass}
                  >
                    <span className="sr-only">{t.nextAria}</span>
                    <span aria-hidden="true" className="skew-x-12">
                      &gt;
                    </span>
                  </button>
                </div>
              )}
            </div>

            {/* Desktop: Maks 6 per halaman */}
            <div className="hidden sm:block">
              <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
                {visibleDesktopCerts.map((cert, idx) => {
                  const globalIndex = startIndex + idx;
                  return (
                    <CertificateCard
                      key={cert.id}
                      cert={cert}
                      index={globalIndex}
                      lang={lang}
                      placeholderText={t.placeholderText}
                      onClick={() => setSelectedCertIndex(globalIndex)}
                    />
                  );
                })}
              </div>

              {totalDesktopPages > 1 && (
                <div className="mt-6 flex items-center justify-center gap-4">
                  <button
                    type="button"
                    onClick={handleDesktopPrev}
                    className={navButtonClass}
                  >
                    <span className="sr-only">{t.prevAria}</span>
                    <span aria-hidden="true" className="skew-x-12">
                      &lt;
                    </span>
                  </button>
                  <span className="min-w-[4.5ch] text-center font-mono text-sm font-bold text-cream tabular-nums">
                    {desktopPage + 1} / {totalDesktopPages}
                  </span>
                  <button
                    type="button"
                    onClick={handleDesktopNext}
                    className={navButtonClass}
                  >
                    <span className="sr-only">{t.nextAria}</span>
                    <span aria-hidden="true" className="skew-x-12">
                      &gt;
                    </span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Gerigi Bawah */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-ink">
        <WaveDivider fill="var(--color-cream-dark, #ebe6dc)" />
      </div>

      {/* Modal Preview */}
      <CertificateModal
        certificates={certificatesData}
        selectedIndex={selectedCertIndex}
        lang={lang}
        labels={{
          closeAria: t.closeAria,
          prevAria: t.prevAria,
          nextAria: t.nextAria,
          emptyModalText: t.emptyModalText,
        }}
        onClose={() => setSelectedCertIndex(null)}
        onPrev={handleModalPrev}
        onNext={handleModalNext}
      />
    </section>
  );
}