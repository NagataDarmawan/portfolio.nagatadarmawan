"use client";

import { useEffect } from "react";
import type { CertificateItem } from "@/data/education";

interface CertificateModalProps {
  certificates: CertificateItem[];
  selectedIndex: number | null;
  lang: "id" | "en" | "ja";
  labels: {
    closeAria: string;
    prevAria: string;
    nextAria: string;
    emptyModalText: string;
  };
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export default function CertificateModal({
  certificates,
  selectedIndex,
  lang,
  labels,
  onClose,
  onPrev,
  onNext,
}: CertificateModalProps) {
  const totalCerts = certificates.length;
  const selectedCert =
    selectedIndex !== null ? certificates[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectedIndex]);

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, onClose, onPrev, onNext]);

  if (!selectedCert || selectedIndex === null) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-cream/20 bg-cream text-ink shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Area Gambar */}
        <div className="relative flex aspect-[4/3] w-full items-center justify-center bg-ink">
          {selectedCert.imageUrl ? (
            <img
              src={selectedCert.imageUrl}
              alt={selectedCert.title[lang]}
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="px-14 text-center font-mono text-xs uppercase tracking-widest text-cream/50">
              {labels.emptyModalText}
            </span>
          )}

          {/* Tombol Tutup × Miring 3D */}
          <button
            type="button"
            onClick={onClose}
            aria-label={labels.closeAria}
            className="absolute top-3 right-3 flex h-8 w-8 -skew-x-12 cursor-pointer items-center justify-center border-2 border-ink bg-accent font-mono text-base font-bold text-white shadow-[2px_2px_0_0_var(--color-cream)] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none sm:top-4 sm:right-4 sm:h-9 sm:w-9 sm:text-lg"
          >
            <span aria-hidden="true" className="skew-x-12 leading-none">
              ×
            </span>
          </button>
        </div>

        {/* Info Sertifikat */}
        <div className="flex items-start justify-between gap-4 p-5 sm:p-6">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-ink-muted tabular-nums">
              {selectedIndex + 1} / {totalCerts}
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
  );
}