"use client";

import { useId } from "react";

interface WaveDividerProps {
  /** Warna background section di sisi bawah gerigi */
  fill: string;
  /** Balik posisi gerigi jika diperlukan */
  flip?: boolean;
  className?: string;
}

const WIDTH = 1440;
const STEP = 18;
const TOP_Y = 18;
const BOTTOM_Y = 34;
const HEIGHT = 42; // Dilebihkan sedikit ke bawah agar tidak ada celah garis tipis

const ZIGZAG_PATH = (() => {
  const points: string[] = [`M0,${BOTTOM_Y}`];
  const halfStep = STEP / 2;

  for (let x = 0; x < WIDTH; x += STEP) {
    points.push(`L${x + halfStep},${TOP_Y}`);
    points.push(`L${x + STEP},${BOTTOM_Y}`);
  }

  return points.join(" ");
})();

export default function WaveDivider({
  fill,
  flip = false,
  className = "",
}: WaveDividerProps) {
  const gradientId = useId();

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative -mb-px w-full overflow-hidden leading-none ${
        flip ? "scale-x-[-1]" : ""
      } ${className}`}
    >
      <svg
        viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="block h-5 w-full sm:h-6 md:h-7"
      >
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--color-cream, #f5f2eb)" />
            <stop offset="50%" stopColor="var(--color-accent, #ff5500)" />
            <stop offset="100%" stopColor="var(--color-ink, #111111)" />
          </linearGradient>
        </defs>

        {/* Isi area bawah gerigi sampai paling bawah (tanpa celah sub-pixel) */}
        <path
          d={`${ZIGZAG_PATH} L${WIDTH},${HEIGHT + 2} L0,${HEIGHT + 2} Z`}
          fill={fill}
        />

        {/* Garis gerigi tipis dengan gradasi 3 warna tetap ada */}
        <path
          d={ZIGZAG_PATH}
          stroke={`url(#${gradientId})`}
          strokeWidth="2"
          strokeLinejoin="miter"
          strokeLinecap="square"
        />
      </svg>
    </div>
  );
}