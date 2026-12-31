"use client";

import type { CertificateItem } from "@/data/education";

interface CertificateCardProps {
  cert: CertificateItem;
  index: number;
  lang: "id" | "en" | "ja";
  placeholderText: string;
  onClick: () => void;
  variant?: "mobile" | "desktop";
}

export default function CertificateCard({
  cert,
  index,
  lang,
  placeholderText,
  onClick,
  variant = "desktop",
}: CertificateCardProps) {
  const isMobile = variant === "mobile";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-xl border border-cream/15 bg-cream/[0.03] text-left transition-all duration-300 hover:border-accent/70 ${
        isMobile ? "w-full" : "hover:bg-cream/[0.06]"
      }`}
    >
      <div className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-cream/10 bg-[#1a1a1a]">
        {cert.imageUrl ? (
          <img
            src={cert.imageUrl}
            alt={cert.title[lang]}
            className={`h-full w-full object-cover object-center ${
              isMobile ? "" : "transition-transform duration-500 group-hover:scale-105"
            }`}
          />
        ) : (
          <div className="flex flex-col items-center justify-center p-4 text-center">
            <span
              className={`font-mono font-extrabold tracking-tighter text-accent/40 ${
                isMobile
                  ? "text-4xl text-accent/50"
                  : "text-3xl transition-colors group-hover:text-accent/75"
              }`}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="mt-1 font-mono text-[10px] uppercase tracking-widest text-cream/35">
              {placeholderText}
            </span>
          </div>
        )}

        <span className="absolute top-2.5 right-2.5 inline-flex -skew-x-12 items-center border border-cream/15 bg-ink/85 px-2 py-0.5 font-mono text-[9px] font-semibold text-cream/90 backdrop-blur-sm">
          <span className="skew-x-12">{cert.year}</span>
        </span>
      </div>

      <div className={isMobile ? "p-4" : "p-3.5"}>
        <h4 className="text-sm font-bold leading-snug tracking-tight text-cream">
          {cert.title[lang]}
        </h4>
        <p className="mt-1 font-mono text-[11px] text-cream/55">
          {cert.issuer[lang]}
        </p>
      </div>
    </button>
  );
}