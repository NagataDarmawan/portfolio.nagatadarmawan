"use client";

import { useMemo } from "react";

interface DashedCirclesProps {
  /** Angka unik per section agar posisi, ukuran, dan kecepatan tiap section berbeda */
  seed?: number;
  /** Jumlah lingkaran per section */
  count?: number;
  /** Transparansi dasar lingkaran (misal 0.35 atau 0.5) */
  opacity?: number;
  className?: string;
}

// Pseudo-random deterministik supaya aman di SSR Next.js (tidak hydration error)
function createRng(seed: number) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function DashedCircles({
  seed = 1,
  count = 7,
  opacity = 0.4,
  className = "",
}: DashedCirclesProps) {
  const circles = useMemo(() => {
    const rand = createRng(seed * 9973);

    return Array.from({ length: count }, (_, i) => {
      // Campuran ukuran kecil (48–90px), sedang (110–190px), besar (240–360px)
      const sizeBucket = i % 3;
      const size =
        sizeBucket === 0
          ? Math.round(52 + rand() * 44)
          : sizeBucket === 1
            ? Math.round(120 + rand() * 75)
            : Math.round(240 + rand() * 120);

      const top = Math.round(rand() * 92 - 8); // -8% s/d 84%
      const left = Math.round(rand() * 94 - 6); // -6% s/d 88%
      const duration = Math.round(16 + rand() * 34); // 16s s/d 50s
      const reverse = rand() > 0.5;
      const borderWidth = rand() > 0.5 ? 2 : 1;

      return {
        id: i,
        size,
        top: `${top}%`,
        left: `${left}%`,
        duration: `${duration}s`,
        direction: reverse ? "reverse" : "normal",
        borderWidth,
      };
    });
  }, [seed, count]);

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      {circles.map((c) => (
        <div
          key={c.id}
          className="animate-spin-slow absolute rounded-full border-dashed border-accent"
          style={{
            width: c.size,
            height: c.size,
            top: c.top,
            left: c.left,
            borderWidth: c.borderWidth,
            opacity,
            animationDuration: c.duration,
            animationDirection: c.direction,
          }}
        />
      ))}
    </div>
  );
}