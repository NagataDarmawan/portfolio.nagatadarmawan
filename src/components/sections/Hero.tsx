"use client";

import Button from "@/components/ui/Button";
import TypewriterName from "@/components/ui/TypewriterName";
import DashedCircles from "@/components/ui/DashedCircles";
import { runningSkills } from "@/data/skills";
import { projectsData } from "@/data/projects";
import { useLanguage } from "@/context/LanguageContext";
import { hero as heroId } from "@/data/i18n/id/hero";
import { hero as heroEn } from "@/data/i18n/en/hero";
import { hero as heroJa } from "@/data/i18n/ja/hero";

const heroText = {
  id: heroId,
  en: heroEn,
  ja: heroJa,
};

export default function Hero() {
  const { lang } = useLanguage();
  const t = heroText[lang];

  const handleScrollTo = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.history.pushState(null, "", `#${sectionId}`);
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] w-full flex-col justify-between overflow-hidden lg:h-screen lg:min-h-[600px]"
    >
      {/* Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        {/* Grid Kotak Tegas */}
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

        {/* Lingkaran Putus-Putus Oranye (Acak Deterministik) */}
        <DashedCircles seed={1} count={8} opacity={0.45} />
      </div>

      {/* Konten Utama Hero (2 Kolom di Desktop) */}
      <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-10 px-5 pt-24 pb-8 sm:px-6 md:px-12 lg:grid-cols-12 lg:gap-8 lg:px-16 lg:pt-20 lg:pb-6">
        {/* Sisi Kiri: Teks & CTA */}
        <div className="lg:col-span-7">
          {/* Badge Status */}
          <div className="mb-4 inline-flex w-fit -skew-x-12 items-center border border-ink/15 bg-cream-dark px-3.5 py-1 font-mono text-[11px] font-medium text-ink sm:px-4 sm:text-xs">
            <span className="inline-flex skew-x-12 items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
              {t.badge}
            </span>
          </div>

          {/* Headline */}
          <h1 className="max-w-3xl text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl lg:text-[3.25rem] xl:text-6xl">
            Building Digital Solutions Through{" "}
            <span className="text-accent">Technology.</span>
          </h1>

          {/* Deskripsi */}
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base lg:mt-5">
            {t.intro} <TypewriterName text="Nagata Darmawan" />
            {t.description}
          </p>

          {/* Call to Action (CTA) */}
          <div className="mt-7 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-5 lg:mt-8">
            <Button
              variant="primary"
              className="w-full sm:w-auto"
              onClick={() => handleScrollTo("projects")}
            >
              {t.ctaPrimary}
            </Button>
            <Button
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() => handleScrollTo("contact")}
            >
              {t.ctaSecondary}
            </Button>
          </div>
        </div>

        {/* Sisi Kanan: Developer Profile Card (JSON) */}
        <div className="lg:col-span-5">
          <div className="relative mx-auto w-full max-w-md lg:ml-auto lg:mr-0">
            {/* Offset Shadow Oranye */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-2.5 translate-y-2.5 rounded-xl bg-accent"
            />

            {/* Card Hitam */}
            <div className="relative overflow-hidden rounded-xl border border-ink bg-ink text-cream">
              {/* Top Bar ala Editor */}
              <div className="flex items-center justify-between border-b border-cream/10 px-4 py-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-accent" />
                  <span className="h-2.5 w-2.5 rounded-full bg-cream/30" />
                  <span className="h-2.5 w-2.5 rounded-full bg-cream/30" />
                </div>
                <span className="font-mono text-[11px] text-cream/50">
                  developer.json
                </span>
              </div>

              {/* Isi JSON */}
              <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed sm:p-5 sm:text-[13px]">
                <code>
                  <span className="text-cream/50">{"{"}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-accent">&quot;name&quot;</span>
                  <span className="text-cream/50">: </span>
                  <span className="text-cream">
                    &quot;Nagata Darmawan&quot;
                  </span>
                  <span className="text-cream/50">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-accent">&quot;role&quot;</span>
                  <span className="text-cream/50">: </span>
                  <span className="text-cream">
                    &quot;Software Developer&quot;
                  </span>
                  <span className="text-cream/50">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-accent">&quot;education&quot;</span>
                  <span className="text-cream/50">: </span>
                  <span className="text-cream">
                    &quot;D4 Teknik Informatika&quot;
                  </span>
                  <span className="text-cream/50">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-accent">&quot;focus&quot;</span>
                  <span className="text-cream/50">: [</span>
                  {"\n"}
                  {"    "}
                  <span className="text-cream">
                    &quot;Web Development&quot;
                  </span>
                  <span className="text-cream/50">,</span>
                  {"\n"}
                  {"    "}
                  <span className="text-cream">
                    &quot;Business Solutions&quot;
                  </span>
                  {"\n"}
                  {"  "}
                  <span className="text-cream/50">],</span>
                  {"\n"}
                  {"  "}
                  <span className="text-accent">&quot;projects&quot;</span>
                  <span className="text-cream/50">: </span>
                  <span className="text-accent">{projectsData.length}</span>
                  <span className="text-cream/50">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-accent">&quot;status&quot;</span>
                  <span className="text-cream/50">: </span>
                  <span className="text-cream">
                    &quot;Open for Internship&quot;
                  </span>
                  {"\n"}
                  <span className="text-cream/50">{"}"}</span>
                </code>
              </pre>
            </div>
          </div>
        </div>
      </div>

      {/* Running Text Skills (Marquee) */}
      <div className="relative z-10 w-full overflow-hidden bg-accent py-3 text-ink lg:py-3.5">
        <div className="animate-marquee flex items-center whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-widest sm:text-xs md:text-sm">
          {[...runningSkills, ...runningSkills].map((skill, index) => (
            <span
              key={`${skill}-${index}`}
              className="inline-flex items-center pr-6 md:pr-10"
            >
              <span>{skill}</span>
              <span className="ml-6 h-1.5 w-1.5 -skew-x-12 bg-white md:ml-10" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}