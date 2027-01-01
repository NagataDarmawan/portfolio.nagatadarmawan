"use client";

interface RobotMascotProps {
  className?: string;
  isWaving?: boolean;
  showBubble?: boolean;
}

export default function RobotMascot({
  className = "h-14 w-14",
  isWaving = false,
  showBubble = true,
}: RobotMascotProps) {
  return (
    <div className="relative inline-flex items-center">
      {/* Bubble Teks (muncul saat chat belum dibuka) */}
      {showBubble && !isWaving && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-full right-1 mb-1.5 -skew-x-12 whitespace-nowrap border-2 border-ink bg-cream px-2.5 py-1 font-mono text-[9.5px] font-bold text-ink shadow-[2px_2px_0_0_var(--color-accent,#ff5500)] transition-all duration-300 sm:right-2 sm:mb-2 sm:px-3 sm:py-1.5 sm:text-[11px] sm:shadow-[3px_3px_0_0_var(--color-accent,#ff5500)]"
        >
          <span className="inline-block skew-x-12">Hay hay halo!</span>
          {/* Ekor bubble */}
          <span className="absolute -bottom-[6px] right-3 h-2.5 w-2.5 rotate-45 border-b-2 border-r-2 border-ink bg-cream sm:-bottom-[7px] sm:right-4 sm:h-3 sm:w-3" />
        </div>
      )}

      <svg
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 64 64"
        fill="none"
        overflow="visible"
        className={className}
      >
        <defs>
          {/* Gradasi 3D Putih/Cream untuk Kepala & Badan */}
          <radialGradient id="botWhiteGrad" cx="35%" cy="22%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="65%" stopColor="#ece8e1" />
            <stop offset="100%" stopColor="#c4beb5" />
          </radialGradient>

          {/* Gradasi 3D Oranye untuk Aksen, Bahu & Ujung Antena */}
          <linearGradient
            id="botOrangeGrad"
            x1="0%"
            y1="0%"
            x2="100%"
            y2="100%"
          >
            <stop offset="0%" stopColor="#ff7a29" />
            <stop offset="55%" stopColor="#ff5500" />
            <stop offset="100%" stopColor="#c43e00" />
          </linearGradient>

          {/* Gradasi 3D Metalik Gelap untuk Visor, Earcup & Lengan */}
          <linearGradient id="botDarkGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#45484e" />
            <stop offset="50%" stopColor="#232529" />
            <stop offset="100%" stopColor="#121316" />
          </linearGradient>

          {/* Gradasi Layar Wajah Dalam */}
          <radialGradient id="botFaceScreen" cx="50%" cy="40%" r="65%">
            <stop offset="0%" stopColor="#6c727a" />
            <stop offset="70%" stopColor="#3c4047" />
            <stop offset="100%" stopColor="#23262b" />
          </radialGradient>

          {/* Efek Glow Mata Oranye */}
          <filter id="botEyeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="1.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>

          {/* Bayangan Halus */}
          <filter
            id="botSoftShadow"
            x="-20%"
            y="-20%"
            width="140%"
            height="140%"
          >
            <feDropShadow
              dx="0"
              dy="1.5"
              stdDeviation="1.3"
              floodOpacity="0.28"
            />
          </filter>
        </defs>

        {/* Animasi Lengan Bawah Menekuk ke Atas dari Siku (seperti tangan manusia) */}
        <style>{`
          @keyframes botForearmWave {
            0%, 100% { transform: rotate(12deg); }
            50% { transform: rotate(-10deg); }
          }
          .bot-forearm-wave {
            transform-origin: 10px 49px;
            animation: botForearmWave 0.7s ease-in-out infinite;
          }
        `}</style>

        {/* Antena Kiri & Kanan */}
        <g>
          <line
            x1="21"
            y1="14"
            x2="17.5"
            y2="6.5"
            stroke="#2b2d31"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="17.2" cy="6" r="1.9" fill="url(#botOrangeGrad)" />
          <circle cx="16.6" cy="5.4" r="0.6" fill="#ffffff" opacity="0.7" />

          <line
            x1="43"
            y1="14"
            x2="46.5"
            y2="6.5"
            stroke="#2b2d31"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="46.8" cy="6" r="1.9" fill="url(#botOrangeGrad)" />
          <circle cx="46.2" cy="5.4" r="0.6" fill="#ffffff" opacity="0.7" />
        </g>

        {/* Tangan Kanan (Diam di Bawah, dengan 5 Jari) */}
        <g>
          {/* Lengan Atas Kanan */}
          <path
            d="M44.5 41L52.2 45.6C53.2 46.2 52.9 47.8 51.7 48L44.5 49.4Z"
            fill="url(#botOrangeGrad)"
          />
          {/* Siku & Lengan Bawah Kanan */}
          <path
            d="M45 44C49.5 44 53 46 54 49.5L55.2 54"
            stroke="url(#botDarkGrad)"
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          {/* Telapak Tangan Kanan */}
          <circle cx="55.5" cy="54.8" r="2.9" fill="url(#botDarkGrad)" />
          {/* 5 Jari Rileks */}
          <g stroke="#232529" strokeWidth="1.35" strokeLinecap="round">
            <line x1="53.3" y1="54.6" x2="52" y2="56.8" />
            <line x1="54.3" y1="57.2" x2="53.6" y2="59.6" />
            <line x1="55.5" y1="57.5" x2="55.5" y2="60.1" />
            <line x1="56.8" y1="57.2" x2="57.4" y2="59.6" />
            <line x1="57.9" y1="56.2" x2="58.9" y2="58.1" />
          </g>
        </g>

        {/* Badan 3D Putih dengan Aksen Oranye Bawah */}
        <g filter="url(#botSoftShadow)">
          <path
            d="M20 39H44L42.8 54.5C42.6 56.5 40.9 58 38.9 58H25.1C23.1 58 21.4 56.5 21.2 54.5L20 39Z"
            fill="url(#botWhiteGrad)"
          />
          {/* Strip Oranye Bawah Badan */}
          <path
            d="M21 53.5H43L42.8 55.2C42.6 56.8 41.2 58 39.5 58H24.5C22.8 58 21.4 56.8 21.2 55.2L21 53.5Z"
            fill="url(#botOrangeGrad)"
          />
          {/* Detail Kamera / Inti Dada Tengah */}
          <circle cx="32" cy="46.5" r="4.2" fill="url(#botDarkGrad)" />
          <circle cx="32" cy="46.5" r="2.4" fill="#181a1d" />
          <circle cx="31.2" cy="45.7" r="0.8" fill="#ffffff" opacity="0.55" />
          {/* Indikator Kecil Kiri & Kanan */}
          <circle cx="24.5" cy="46.5" r="1.4" fill="url(#botDarkGrad)" />
          <circle cx="39.5" cy="49.5" r="1.1" fill="#2b2d31" />
          <circle cx="36.5" cy="49.5" r="1.1" fill="#2b2d31" />
        </g>

        {/* Earcup / Telinga Headset Kiri & Kanan */}
        <g>
          <rect
            x="10.5"
            y="21"
            width="5.5"
            height="13.5"
            rx="2.6"
            fill="url(#botDarkGrad)"
          />
          <rect
            x="12.2"
            y="23"
            width="1.4"
            height="9.5"
            rx="0.7"
            fill="#ffffff"
            opacity="0.22"
          />

          <rect
            x="48"
            y="21"
            width="5.5"
            height="13.5"
            rx="2.6"
            fill="url(#botDarkGrad)"
          />
          <rect
            x="50.4"
            y="23"
            width="1.4"
            height="9.5"
            rx="0.7"
            fill="#ffffff"
            opacity="0.22"
          />
        </g>

        {/* Kepala Bulat 3D Putih/Cream */}
        <g filter="url(#botSoftShadow)">
          <rect
            x="14"
            y="10.5"
            width="36"
            height="29.5"
            rx="14"
            fill="url(#botWhiteGrad)"
          />
          {/* Kilauan Halus di Atas Kepala */}
          <ellipse
            cx="27"
            cy="14.2"
            rx="8"
            ry="1.8"
            fill="#ffffff"
            opacity="0.75"
          />
        </g>

        {/* Visor / Layar Wajah */}
        <rect
          x="18.5"
          y="17.5"
          width="27"
          height="17"
          rx="7.5"
          fill="url(#botFaceScreen)"
          stroke="#222428"
          strokeWidth="1.3"
        />
        {/* Pantulan Kaca Visor */}
        <path
          d="M23 19.8H41"
          stroke="#ffffff"
          strokeWidth="1.1"
          strokeLinecap="round"
          opacity="0.25"
        />

        {/* Mata Bulat Hitam dengan Glow Oranye */}
        <g>
          {/* Mata Kiri */}
          <circle cx="26" cy="26" r="4.2" fill="#0d0e10" />
          <g filter="url(#botEyeGlow)">
            <ellipse cx="25.2" cy="25.2" rx="1.6" ry="1.2" fill="#ff6a1a" />
            <ellipse cx="25.5" cy="27.2" rx="1.2" ry="0.8" fill="#ff4500" />
          </g>
          <circle cx="24.6" cy="24.6" r="0.65" fill="#ffffff" />

          {/* Mata Kanan */}
          <circle cx="38" cy="26" r="4.2" fill="#0d0e10" />
          <g filter="url(#botEyeGlow)">
            <ellipse cx="37.2" cy="25.2" rx="1.6" ry="1.2" fill="#ff6a1a" />
            <ellipse cx="37.5" cy="27.2" rx="1.2" ry="0.8" fill="#ff4500" />
          </g>
          <circle cx="36.6" cy="24.6" r="0.65" fill="#ffffff" />
        </g>

        {/* Tangan Kiri (Layer Atas — 2 Sendi: Bahu Diam, Siku Menekuk ke Atas saat Melambai) */}
        <g>
          {/* Lengan Atas Kiri (Diam Natural di Samping Badan) */}
          <path
            d="M19.5 41L11.8 45.6C10.8 46.2 11.1 47.8 12.3 48L19.5 49.4Z"
            fill="url(#botOrangeGrad)"
          />
          <path
            d="M19 44C14.8 44 11.5 46 10 49"
            stroke="url(#botDarkGrad)"
            strokeWidth="4.2"
            strokeLinecap="round"
          />

          {isWaving ? (
            /* Saat Melambai: Lengan Bawah Menekuk ke Atas dari Siku (10, 49) */
            <g className="bot-forearm-wave">
              <path
                d="M10 49L4.5 39"
                stroke="url(#botDarkGrad)"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              {/* Telapak Tangan Terbuka Menghadap Depan */}
              <circle cx="3.8" cy="37.2" r="3.1" fill="url(#botDarkGrad)" />
              <circle cx="3" cy="36.3" r="0.8" fill="#ffffff" opacity="0.35" />
              {/* 5 Jari Membuka ke Atas */}
              <g stroke="#232529" strokeWidth="1.45" strokeLinecap="round">
                {/* Jempol (dalam) */}
                <line x1="6.4" y1="36.8" x2="8.8" y2="34.2" />
                {/* Telunjuk */}
                <line x1="5.2" y1="34.6" x2="6.6" y2="30.8" />
                {/* Tengah */}
                <line x1="3.8" y1="34.1" x2="3.8" y2="29.8" />
                {/* Manis */}
                <line x1="2.4" y1="34.6" x2="1.2" y2="30.8" />
                {/* Kelingking */}
                <line x1="1.2" y1="36" x2="-1.2" y2="33.2" />
              </g>
            </g>
          ) : (
            /* Saat Diam: Lengan Bawah Turun Rileks */
            <g>
              <path
                d="M10 49L8.5 54"
                stroke="url(#botDarkGrad)"
                strokeWidth="4.2"
                strokeLinecap="round"
              />
              {/* Telapak Tangan Rileks */}
              <circle cx="8.2" cy="54.8" r="2.9" fill="url(#botDarkGrad)" />
              {/* 5 Jari Rileks */}
              <g stroke="#232529" strokeWidth="1.35" strokeLinecap="round">
                <line x1="10.4" y1="54.6" x2="11.7" y2="56.8" />
                <line x1="9.4" y1="57.2" x2="10.1" y2="59.6" />
                <line x1="8.2" y1="57.5" x2="8.2" y2="60.1" />
                <line x1="6.9" y1="57.2" x2="6.3" y2="59.6" />
                <line x1="5.8" y1="56.2" x2="4.8" y2="58.1" />
              </g>
            </g>
          )}
        </g>
      </svg>
    </div>
  );
}
