"use client";

import { useState, useEffect } from "react";

interface TypewriterNameProps {
  text: string;
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseTime?: number;
}

export default function TypewriterName({
  text,
  typingSpeed = 120,
  deletingSpeed = 70,
  pauseTime = 1500,
}: TypewriterNameProps) {
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayedText.length < text.length) {
      // Sedang mengetik maju
      timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length + 1));
      }, typingSpeed);
    } else if (!isDeleting && displayedText.length === text.length) {
      // Sudah selesai ngetik "Nagata Darmawan", jeda sebentar lalu mulai hapus
      timeout = setTimeout(() => {
        setIsDeleting(true);
      }, pauseTime);
    } else if (isDeleting && displayedText.length > 0) {
      // Sedang menghapus mundur kembali ke awal
      timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, displayedText.length - 1));
      }, deletingSpeed);
    } else if (isDeleting && displayedText.length === 0) {
      // Kembali kosong, mulai ketik dari "N" lagi
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsDeleting(false);
    }

    return () => clearTimeout(timeout);
  }, [displayedText, isDeleting, text, typingSpeed, deletingSpeed, pauseTime]);

  return (
    <strong className="font-bold text-ink">
      {displayedText}
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-[1em] w-[2px] animate-pulse bg-accent align-middle"
      />
    </strong>
  );
}