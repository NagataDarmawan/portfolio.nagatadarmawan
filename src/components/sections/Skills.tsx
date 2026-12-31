"use client";

import DashedCircles from "@/components/ui/DashedCircles";
import { skillIcons } from "@/data/skillIcons";
import { useLanguage } from "@/context/LanguageContext";
import { skills as skillsId } from "@/data/i18n/id/skills";
import { skills as skillsEn } from "@/data/i18n/en/skills";
import { skills as skillsJa } from "@/data/i18n/ja/skills";

const skillsText = {
  id: skillsId,
  en: skillsEn,
  ja: skillsJa,
};

export default function Skills() {
  const { lang } = useLanguage();
  const t = skillsText[lang];

  return (
    <section
      id="skills"
      className="relative w-full overflow-hidden bg-cream py-20 md:py-28"
    >
      {/* Background Layer: Grid Kotak-Kotak + Lingkaran Putus-Putus */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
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

        <DashedCircles seed={4} count={6} opacity={0.35} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 md:px-12 lg:px-16">
        {/* Header Section */}
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex w-fit -skew-x-12 items-center border border-ink/15 bg-cream-dark px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
            <span className="skew-x-12">{t.eyebrow}</span>
          </div>

          <h2 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-ink sm:text-4xl lg:text-[2.75rem]">
            {t.titleStart}{" "}
            <span className="text-accent">{t.titleHighlight}</span>
          </h2>

          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            {t.subtitle}
          </p>
        </div>

        {/* Grid Kelompok Keahlian */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:gap-8">
          {t.groups.map((group, index) => (
            <div key={group.title} className="group relative flex">
              {/* Offset Shadow Oranye */}
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-1.5 translate-y-1.5 rounded-xl bg-accent/90 transition-transform duration-300 ease-out group-hover:translate-x-2.5 group-hover:translate-y-2.5"
              />

              {/* Kartu Kelompok */}
              <div className="relative flex w-full flex-col rounded-xl border border-ink bg-cream-dark p-6 transition-transform duration-300 ease-out group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 sm:p-7">
                <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-4">
                  <h3 className="text-lg font-extrabold tracking-tight text-ink sm:text-xl">
                    {group.title}
                  </h3>
                  <span className="font-mono text-xs font-bold text-accent">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Daftar Badge Miring + Logo */}
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {group.items.map((item) => {
                    const iconUrl = skillIcons[item];
                    return (
                      <span
                        key={item}
                        className="inline-flex -skew-x-12 items-center border border-ink/20 bg-cream px-3 py-1.5 font-mono text-xs font-semibold text-ink transition-colors hover:border-accent hover:bg-ink hover:text-cream"
                      >
                        <span className="inline-flex skew-x-12 items-center gap-2">
                          {iconUrl && (
                            <img
                              src={iconUrl}
                              alt={item}
                              className="h-4 w-4 shrink-0 object-contain"
                              loading="lazy"
                            />
                          )}
                          <span>{item}</span>
                        </span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}