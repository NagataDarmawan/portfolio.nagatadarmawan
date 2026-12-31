"use client";

import { useState } from "react";
import RobotMascot from "@/components/chatbot/RobotMascot";
import ChatWindow from "@/components/chatbot/ChatWindow";

export default function FloatingAiButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {isOpen && <ChatWindow onClose={() => setIsOpen(false)} />}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Tutup AI Assistant" : "Buka AI Assistant"}
        aria-expanded={isOpen}
        title="AI Assistant (Tahap Pengembangan)"
        className="group fixed bottom-5 right-5 z-50 cursor-pointer bg-transparent p-0 transition-transform duration-200 hover:-translate-y-1.5 active:translate-y-0"
      >
        <div
          className={`drop-shadow-[3px_3px_0_var(--color-ink)] transition-all duration-200 group-hover:drop-shadow-[5px_5px_0_var(--color-ink)] ${
            isOpen ? "" : "animate-float-slow"
          }`}
        >
          <RobotMascot className="h-16 w-16" isWaving={isOpen} />
        </div>
      </button>
    </>
  );
}