"use client";

import { useState, useRef } from "react";

interface ProjectGalleryProps {
  title: string;
  images: string[];
  onSelect: (index: number) => void;
}

const getGoogleDriveId = (url: string) => {
  const match = url.match(
    /drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?id=)([a-zA-Z0-9_-]+)/
  );
  return match ? match[1] : null;
};

const isGoogleDriveUrl = (url: string) => Boolean(getGoogleDriveId(url));

const isVideoUrl = (url: string) =>
  /\.(mp4|webm|mov|ogg)(\?.*)?$/i.test(url);

export default function ProjectGallery({
  title,
  images,
  onSelect,
}: ProjectGalleryProps) {
  const [imgErrors, setImgErrors] = useState<Record<number, boolean>>({});
  const thumbsRef = useRef<HTMLDivElement | null>(null);

  if (images.length === 0) return null;

  return (
    <div className="mt-8">
      <div
        ref={thumbsRef}
        className="flex gap-4 overflow-x-auto scroll-smooth py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((mediaUrl, idx) => {
          const isDrive = isGoogleDriveUrl(mediaUrl);
          const isVideo = isVideoUrl(mediaUrl);

          return (
            <button
              key={`${mediaUrl}-${idx}`}
              type="button"
              onClick={() => onSelect(idx)}
              aria-label={`${title} ${isDrive || isVideo ? "video" : "preview"} ${idx + 1}`}
              className="group relative aspect-[16/10] w-[78vw] max-w-[360px] shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 border-ink/25 bg-ink transition-all hover:border-accent hover:shadow-[3px_3px_0_0_var(--color-ink)] sm:w-80 md:w-96"
            >
              {isDrive ? (
                <span className="flex h-full w-full flex-col items-center justify-center gap-2 bg-ink text-white">
                  <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-accent pl-0.5 text-lg text-white shadow-[2px_2px_0_0_var(--color-cream)] transition-transform duration-300 group-hover:scale-110">
                    ▶
                  </span>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-cream/80">
                    Video Preview
                  </span>
                </span>
              ) : !imgErrors[idx] ? (
                isVideo ? (
                  <>
                    <video
                      src={mediaUrl}
                      muted
                      playsInline
                      preload="metadata"
                      onError={() =>
                        setImgErrors((prev) => ({ ...prev, [idx]: true }))
                      }
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/25 transition-colors group-hover:bg-black/40">
                      <span className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-ink bg-accent pl-0.5 text-lg text-white shadow-[2px_2px_0_0_var(--color-ink)]">
                        ▶
                      </span>
                    </span>
                  </>
                ) : (
                  <img
                    src={mediaUrl}
                    alt={`${title} screenshot ${idx + 1}`}
                    onError={() =>
                      setImgErrors((prev) => ({ ...prev, [idx]: true }))
                    }
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                  />
                )
              ) : (
                <span className="flex h-full w-full items-center justify-center font-mono text-xs font-bold text-cream">
                  #{idx + 1}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}