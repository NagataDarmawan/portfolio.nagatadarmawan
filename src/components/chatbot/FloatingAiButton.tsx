"use client";

import { useState } from "react";
import RobotMascot from "@/components/chatbot/RobotMascot";
import ChatWindow from "@/components/chatbot/ChatWindow";

export default function FloatingAiButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {isOpen && <ChatWindow onClose={() => setIsOpen(false)} />}

      {/* Maskot Robot Melayang (Tanpa Bingkai Kotak) */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Tutup asisten AI" : "Buka asisten AI"}
        className="fixed bottom-6 right-6 z-50 cursor-pointer transition-transform duration-300 hover:scale-105"
      >
        <div className={isOpen ? "" : "animate-float-slow"}>
          <RobotMascot className="h-14 w-14" isWaving={isOpen} />
        </div>
      </button>
    </>
  );
}