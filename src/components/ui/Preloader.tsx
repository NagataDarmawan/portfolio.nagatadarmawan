"use client";

import { useState, useEffect } from "react";

const FIRST_NAME = "Nagata";
const LAST_NAME = "Darmawan.";
const FULL_NAME = `${FIRST_NAME} ${LAST_NAME}`;

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [typedText, setTypedText] = useState("");
  const [isLeaving, setIsLeaving] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    // Kunci scroll selama preloader aktif
    document.body.style.overflow = "hidden";

    // Durasi total loading sekitar 2 detik
    const duration = 2000;
    const intervalTime = 20;
    const step = 100 / (duration / intervalTime);

    let current = 0;
    const timer = setInterval(() => {
      current = Math.min(current + step, 100);
      const rounded = Math.round(current);
      setProgress(rounded);

      // Sinkronkan jumlah huruf yang diketik dengan progres 0 -> 100
      const charCount = Math.floor((rounded / 100) * FULL_NAME.length);
      setTypedText(FULL_NAME.slice(0, charCount));

      if (rounded >= 100) {
        clearInterval(timer);
        setTypedText(FULL_NAME);

        // Jeda singkat saat angka 100 sebelum preloader memudar keluar
        setTimeout(() => {
          setIsLeaving(true);
          document.body.style.overflow = "";
        }, 350);

        // Hapus komponen dari DOM setelah animasi transisi selesai
        setTimeout(() => {
          setIsDone(true);
        }, 850);
      }
    }, intervalTime);

    return () => {
      clearInterval(timer);
      document.body.style.overflow = "";
    };
  }, []);

  if (isDone) return null;

  // Pisahkan baris 1 (Nagata) dan baris 2 (Darmawan.) agar di mobile bisa bertumpuk
  const typedFirst = typedText.slice(0, FIRST_NAME.length);
  const isTypingSecond = typedText.length > FIRST_NAME.length + 1;
  const typedSecond = isTypingSecond
    ? typedText.slice(FIRST_NAME.length + 1)
    : "";

  const cursor = (
    <span
      aria-hidden="true"
      className="ml-1 inline-block h-[0.82em] w-[4px] animate-pulse bg-accent align-middle sm:w-[4px] md:w-[6px]"
    />
  );

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-cream px-4 py-8 transition-all duration-500 ease-in-out sm:px-8 sm:py-10 md:px-12 ${
        isLeaving ? "pointer-events-none -translate-y-4 opacity-0" : "opacity-100"
      }`}
    >
      {/* Spacer atas agar teks nama tepat di tengah */}
      <div />

      {/* Tengah: Mobile 2 baris besar, Desktop 1 baris full layar */}
      <div className="flex w-full items-center justify-center">
        <h2 className="flex flex-col items-center justify-center whitespace-nowrap text-center text-[17vw] font-extrabold leading-[0.95] tracking-tighter text-accent sm:flex-row sm:gap-[0.25em] sm:text-[9.8vw] sm:leading-none lg:text-[10vw]">
          <span>
            {typedFirst}
            {!isTypingSecond && cursor}
          </span>
          {typedSecond && (
            <span>
              {typedSecond}
              {cursor}
            </span>
          )}
        </h2>
      </div>

      {/* Bawah: Garis Loading & Angka Besar 0 - 100 di Samping Kanan */}
      <div className="flex w-full items-center gap-4 sm:gap-6">
        {/* Garis Loading */}
        <div className="h-[3px] flex-1 overflow-hidden bg-ink/10 sm:h-1">
          <div
            className="h-full bg-accent transition-all duration-75 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Angka 0 - 100 (lebih besar dari garis loading) */}
        <span className="min-w-[3.2ch] text-right font-mono text-3xl font-bold leading-none text-accent tabular-nums sm:text-5xl">
          {progress}
        </span>
      </div>
    </div>
  );
}