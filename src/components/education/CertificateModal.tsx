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
      {/* Tombol Tutup × Kotak Putih 3D Oranye di Pojok Kanan Atas */}
      <button
        type="button"
        onClick={onClose}
        aria-label={labels.closeAria}
        className="absolute top-4 right-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center border-2 border-ink bg-white font-mono text-lg font-bold text-ink shadow-[3px_3px_0_0_var(--color-accent)] transition-all duration-200 hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none sm:top-6 sm:right-6 sm:h-10 sm:w-10"
      >
        ×
      </button>

      {/* Foto Sertifikat Saja */}
      {selectedCert.imageUrl ? (
        <img
          src={selectedCert.imageUrl}
          alt={selectedCert.title[lang]}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[85vh] w-auto max-w-full object-contain"
        />
      ) : (
        <span
          onClick={(e) => e.stopPropagation()}
          className="px-6 text-center font-mono text-xs uppercase tracking-widest text-cream/70"
        >
          {labels.emptyModalText}
        </span>
      )}
    </div>
  );
}