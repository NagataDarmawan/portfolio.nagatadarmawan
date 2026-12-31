"use client";

import { useEffect } from "react";
import type { CertificateItem } from "@/data/education";
import Button from "@/components/ui/Button";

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

          <button
            type="button"
            onClick={onClose}
            aria-label={labels.closeAria}
            className="absolute top-3 right-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-cream/25 bg-ink/85 font-mono text-lg font-bold text-cream transition-colors hover:border-accent hover:bg-accent hover:text-white"
          >
            ×
          </button>

          <Button
            type="button"
            variant="outline"
            onClick={onPrev}
            className="absolute left-3 top-1/2 h-10 w-10 -translate-y-1/2 px-0 py-0 font-mono text-base font-bold sm:px-0"
          >
            <span className="sr-only">{labels.prevAria}</span>
            <span aria-hidden="true">&lt;</span>
          </Button>

          <Button
            type="button"
            variant="outline"
            onClick={onNext}
            className="absolute right-3 top-1/2 h-10 w-10 -translate-y-1/2 px-0 py-0 font-mono text-base font-bold sm:px-0"
          >
            <span className="sr-only">{labels.nextAria}</span>
            <span aria-hidden="true">&gt;</span>
          </Button>
        </div>

        <div className="flex items-center justify-between gap-4 p-5 sm:p-6">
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