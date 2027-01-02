"use client";

import { useEffect } from "react";

interface ProjectLightboxProps {
  title: string;
  images: string[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
  closeLabel: string;
  prevLabel: string;
  nextLabel: string;
}

const getGoogleDriveId = (url: string) => {
  const match = url.match(
    /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([a-zA-Z0-9_-]+)/
  );
  return match ? match[1] : null;
};

const isGoogleDriveUrl = (url: string) => Boolean(getGoogleDriveId(url));

const getGoogleDriveEmbedUrl = (url: string) => {
  const id = getGoogleDriveId(url);
  return id ? `https://drive.google.com/file/d/${id}/preview` : url;
};

const isVideoUrl = (url: string) =>
  /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(url);

export default function ProjectLightbox({
  title,
  images,
  activeIndex,
  onClose,
  onChangeIndex,
  closeLabel,
  prevLabel,
  nextLabel,
}: ProjectLightboxProps) {
  const totalImages = images.length;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft" && totalImages > 1) {
        onChangeIndex((activeIndex - 1 + totalImages) % totalImages);
      } else if (e.key === "ArrowRight" && totalImages > 1) {
        onChangeIndex((activeIndex + 1) % totalImages);
      }
    };

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, totalImages, onClose, onChangeIndex]);

  if (activeIndex === null) return null;

  const handlePrev = () => {
    if (totalImages <= 1) return;
    onChangeIndex((activeIndex - 1 + totalImages) % totalImages);
  };

  const handleNext = () => {
    if (totalImages <= 1) return;
    onChangeIndex((activeIndex + 1) % totalImages);
  };

  const activeUrl = images[activeIndex];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${title} image preview`}
      onClick={onClose}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label={closeLabel}
        className="absolute top-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center border-2 border-ink bg-cream font-mono text-lg font-bold text-ink shadow-[2px_2px_0_0_var(--color-accent)] transition-colors hover:bg-accent hover:text-white sm:top-6 sm:right-6"
      >
        ×
      </button>

      <div className="absolute top-5 left-5 z-10 rounded border border-white/25 bg-black/50 px-3 py-1 font-mono text-xs font-bold text-white sm:top-7 sm:left-7">
        {activeIndex + 1} / {totalImages}
      </div>

      {/* Tombol Kiri (DESKTOP saja) */}
      {totalImages > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handlePrev();
          }}
          aria-label={prevLabel}
          className="absolute left-6 z-10 hidden h-11 w-11 cursor-pointer items-center justify-center border-2 border-ink bg-cream font-mono text-base font-bold text-ink shadow-[2px_2px_0_0_var(--color-accent)] transition-colors hover:bg-accent hover:text-white sm:flex"
        >
          ←
        </button>
      )}

      {/* Gambar, Video Langsung, atau Video Google Drive */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[75vh] max-w-5xl overflow-hidden rounded-xl border-2 border-ink bg-ink shadow-[6px_6px_0_0_var(--color-accent)] sm:max-h-[85vh]"
      >
        {isGoogleDriveUrl(activeUrl) ? (
          <iframe
            src={getGoogleDriveEmbedUrl(activeUrl)}
            allow="autoplay; fullscreen"
            allowFullScreen
            className="aspect-video h-[50vh] w-[85vw] max-w-4xl border-0 sm:h-[70vh]"
          />
        ) : isVideoUrl(activeUrl) ? (
          <video
            src={activeUrl}
            controls
            autoPlay
            playsInline
            className="max-h-[72vh] w-auto max-w-full object-contain sm:max-h-[82vh]"
          />
        ) : (
          <img
            src={activeUrl}
            alt={`${title} preview ${activeIndex + 1}`}
            className="max-h-[72vh] w-auto max-w-full object-contain sm:max-h-[82vh]"
          />
        )}
      </div>

      {/* Tombol Kanan (DESKTOP saja) */}
      {totalImages > 1 && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            handleNext();
          }}
          aria-label={nextLabel}
          className="absolute right-6 z-10 hidden h-11 w-11 cursor-pointer items-center justify-center border-2 border-ink bg-cream font-mono text-base font-bold text-ink shadow-[2px_2px_0_0_var(--color-accent)] transition-colors hover:bg-accent hover:text-white sm:flex"
        >
          →
        </button>
      )}

      {/* Tombol Kiri & Kanan (MOBILE saja: di bawah gambar) */}
      {totalImages > 1 && (
        <div
          onClick={(e) => e.stopPropagation()}
          className="mt-5 flex items-center justify-center gap-6 sm:hidden"
        >
          <button
            type="button"
            onClick={handlePrev}
            aria-label={prevLabel}
            className="flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-ink bg-cream font-mono text-base font-bold text-ink shadow-[2px_2px_0_0_var(--color-accent)] transition-colors hover:bg-accent hover:text-white"
          >
            ←
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label={nextLabel}
            className="flex h-11 w-11 cursor-pointer items-center justify-center border-2 border-ink bg-cream font-mono text-base font-bold text-ink shadow-[2px_2px_0_0_var(--color-accent)] transition-colors hover:bg-accent hover:text-white"
          >
            →
          </button>
        </div>
      )}
    </div>
  );
}