"use client";

import { useEffect, useRef, useState } from "react";
import { LOCALE_OPTIONS, useLanguage } from "@/context/LanguageContext";

interface LanguageSwitcherProps {
  compact?: boolean;
  isScrolled?: boolean;
  isOpenMenu?: boolean;
}

export default function LanguageSwitcher({
  compact = false,
  isScrolled = false,
  isOpenMenu = false,
}: LanguageSwitcherProps) {
  const { lang, setLanguage } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const active =
    LOCALE_OPTIONS.find((item) => item.code === lang) ?? LOCALE_OPTIONS[0];

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (!containerRef.current?.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const triggerStyle = compact
    ? isScrolled || isOpenMenu
      ? "border-cream/35 bg-cream/15 text-ink backdrop-blur-sm"
      : "border-ink/20 bg-cream-dark text-ink"
    : isScrolled
      ? "border-ink/30 bg-ink/10 text-ink hover:bg-ink hover:text-cream"
      : "border-ink/20 bg-cream-dark text-ink hover:border-ink";

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label="Select language"
        className={`inline-flex -skew-x-12 cursor-pointer items-center gap-1.5 border font-mono font-bold transition-colors ${
          compact ? "px-2.5 py-1 text-[11px]" : "px-3 py-1.5 text-xs"
        } ${triggerStyle}`}
      >
        <span className="inline-flex skew-x-12 items-center gap-1">
          <span>{active.label}</span>
          <span aria-hidden="true" className="text-[9px] opacity-75">
            ▾
          </span>
        </span>
      </button>

      {open && (
        <ul
          role="listbox"
          className="absolute end-0 z-50 mt-2 w-40 overflow-hidden rounded-lg border border-ink bg-cream py-1 text-ink shadow-xl"
        >
          {LOCALE_OPTIONS.map((option) => {
            const selected = option.code === lang;
            return (
              <li key={option.code} role="option" aria-selected={selected}>
                <button
                  type="button"
                  onClick={() => {
                    setLanguage(option.code);
                    setOpen(false);
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-start text-xs transition-colors ${
                    selected
                      ? "bg-accent font-bold text-white"
                      : "hover:bg-cream-dark"
                  }`}
                >
                  <span>{option.nativeName}</span>
                  <span className="font-mono text-[10px] opacity-75">
                    {option.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}