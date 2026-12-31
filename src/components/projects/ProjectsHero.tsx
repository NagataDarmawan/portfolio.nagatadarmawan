"use client";

import Link from "next/link";
import DashedCircles from "@/components/ui/DashedCircles";
import WaveDivider from "@/components/ui/WaveDivider";

interface ProjectsHeroProps {
  backHome: string;
  eyebrow: string;
  titleStart: string;
  titleHighlight: string;
  subtitle: string;
  totalProjects: number;
}

export default function ProjectsHero({
  backHome,
  eyebrow,
  titleStart,
  titleHighlight,
  subtitle,
  totalProjects,
}: ProjectsHeroProps) {
  return (
    <section className="relative w-full overflow-hidden bg-ink pt-28 pb-20 text-cream md:pt-36 md:pb-24">
      {/* Background Layer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              "linear-gradient(to right, var(--color-cream, #faf8f5) 1px, transparent 1px), linear-gradient(to bottom, var(--color-cream, #faf8f5) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
          }}
        />
        <DashedCircles seed={6} count={5} opacity={0.3} />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-6 md:px-12 lg:px-16">
        {/* Tombol Kembali */}
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 font-mono text-xs font-semibold text-cream/70 transition-colors hover:text-accent"
        >
          <span aria-hidden="true">←</span>
          <span>{backHome}</span>
        </Link>

        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          {/* Judul & Deskripsi */}
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex w-fit -skew-x-12 items-center border border-cream/20 bg-cream/10 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-accent">
              <span className="skew-x-12">{eyebrow}</span>
            </div>

            <h1 className="text-3xl font-extrabold leading-[1.15] tracking-tight text-cream sm:text-5xl">
              {titleStart}{" "}
              <span className="text-accent">{titleHighlight}</span>
            </h1>

            <p className="mt-4 text-sm leading-relaxed text-cream/75 sm:text-base">
              {subtitle}
            </p>
          </div>

          {/* Statistik Ringkas (Total Proyek) */}
          <div className="shrink-0 border-l-2 border-accent pl-5">
            <p className="font-mono text-4xl font-extrabold tracking-tight text-accent sm:text-5xl tabular-nums">
              {String(totalProjects).padStart(2, "0")}
            </p>
            <p className="mt-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-cream/60">
              Total Projects
            </p>
          </div>
        </div>
      </div>

      {/* Gerigi Bawah menuju section grid (bg-cream) */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-ink">
        <WaveDivider fill="var(--color-cream, #faf8f5)" />
      </div>
    </section>
  );
}