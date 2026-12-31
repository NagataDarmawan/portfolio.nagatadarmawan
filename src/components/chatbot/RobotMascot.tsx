interface RobotMascotProps {
  className?: string;
}

export default function RobotMascot({
  className = "h-14 w-14",
}: RobotMascotProps) {
  return (
    <svg
      aria-hidden="true"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
    >
      {/* Antena */}
      <line
        x1="32"
        y1="6"
        x2="32"
        y2="13"
        stroke="var(--color-ink, #111111)"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <circle
        cx="32"
        cy="6"
        r="3.5"
        fill="var(--color-accent, #ff5500)"
        stroke="var(--color-ink, #111111)"
        strokeWidth="2.5"
      />

      {/* Telinga Kiri & Kanan */}
      <rect
        x="11"
        y="20"
        width="5"
        height="9"
        rx="2"
        fill="var(--color-accent, #ff5500)"
        stroke="var(--color-ink, #111111)"
        strokeWidth="2.5"
      />
      <rect
        x="48"
        y="20"
        width="5"
        height="9"
        rx="2"
        fill="var(--color-accent, #ff5500)"
        stroke="var(--color-ink, #111111)"
        strokeWidth="2.5"
      />

      {/* Kepala */}
      <rect
        x="16"
        y="13"
        width="32"
        height="21"
        rx="6"
        fill="var(--color-cream, #faf8f5)"
        stroke="var(--color-ink, #111111)"
        strokeWidth="3"
      />

      {/* Visor / Layar Wajah */}
      <rect
        x="21"
        y="18"
        width="22"
        height="11"
        rx="3"
        fill="var(--color-ink, #111111)"
      />
      {/* Mata Menyala */}
      <circle cx="27.5" cy="23.5" r="2.2" fill="var(--color-accent, #ff5500)" />
      <circle cx="36.5" cy="23.5" r="2.2" fill="var(--color-accent, #ff5500)" />

      {/* Leher */}
      <rect
        x="28"
        y="34"
        width="8"
        height="4"
        fill="var(--color-ink, #111111)"
      />

      {/* Tangan Kiri */}
      <path
        d="M19 41H13C11.3431 41 10 42.3431 10 44V49"
        stroke="var(--color-ink, #111111)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="10"
        cy="50"
        r="3"
        fill="var(--color-accent, #ff5500)"
        stroke="var(--color-ink, #111111)"
        strokeWidth="2.2"
      />

      {/* Tangan Kanan (Melambai / Sedikit Naik) */}
      <path
        d="M45 41H51C52.6569 41 54 39.6569 54 38V34"
        stroke="var(--color-ink, #111111)"
        strokeWidth="4.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle
        cx="54"
        cy="33"
        r="3"
        fill="var(--color-accent, #ff5500)"
        stroke="var(--color-ink, #111111)"
        strokeWidth="2.2"
      />

      {/* Badan */}
      <rect
        x="19"
        y="38"
        width="26"
        height="16"
        rx="4"
        fill="var(--color-accent, #ff5500)"
        stroke="var(--color-ink, #111111)"
        strokeWidth="3"
      />
      {/* Panel Dada */}
      <rect
        x="25"
        y="43"
        width="14"
        height="6"
        rx="2"
        fill="var(--color-cream, #faf8f5)"
        stroke="var(--color-ink, #111111)"
        strokeWidth="2"
      />
      <circle cx="29" cy="46" r="1.3" fill="var(--color-ink, #111111)" />
      <circle cx="35" cy="46" r="1.3" fill="var(--color-accent, #ff5500)" />

      {/* Kaki Kiri & Kanan */}
      <rect
        x="23"
        y="54"
        width="6"
        height="6"
        rx="2"
        fill="var(--color-cream, #faf8f5)"
        stroke="var(--color-ink, #111111)"
        strokeWidth="2.5"
      />
      <rect
        x="35"
        y="54"
        width="6"
        height="6"
        rx="2"
        fill="var(--color-cream, #faf8f5)"
        stroke="var(--color-ink, #111111)"
        strokeWidth="2.5"
      />
    </svg>
  );
}