"use client";

import RobotMascot from "@/components/chatbot/RobotMascot";

interface ChatWindowProps {
  onClose: () => void;
}

export default function ChatWindow({ onClose }: ChatWindowProps) {
  return (
    <div
      role="dialog"
      aria-label="AI Assistant Chat"
      className="fixed bottom-24 right-6 z-50 flex w-[calc(100vw-3rem)] max-w-sm flex-col overflow-hidden border-2 border-ink bg-cream text-ink shadow-[4px_4px_0_0_var(--color-ink)]"
    >
      {/* Header Oranye */}
      <div className="flex items-center justify-between border-b-2 border-ink bg-accent px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <RobotMascot className="h-9 w-9 shrink-0" />
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight">Nagata AI</p>
            <p className="font-mono text-[10px] text-white/85">AI Assistant</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup chat"
          className="flex h-7 w-7 cursor-pointer items-center justify-center border-2 border-ink bg-cream font-mono text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
        >
          ×
        </button>
      </div>

      {/* Alert Tahap Pengembangan */}
      <div className="flex items-start gap-2.5 border-b border-ink/15 bg-accent/15 px-4 py-2.5 text-xs text-ink">
        <span
          aria-hidden="true"
          className="mt-0.5 shrink-0 font-bold text-accent"
        >
          !
        </span>
        <p className="leading-relaxed">
          <span className="font-bold">Tahap Pengembangan:</span> Fitur chatbot
          ini belum berjalan dan masih dalam proses pengerjaan.
        </p>
      </div>

      {/* Area Pesan */}
      <div className="flex h-60 flex-col gap-3 overflow-y-auto p-4 text-sm">
        {/* Bubble Pesan AI dengan ekor menunjuk ke kiri */}
        <div className="relative ml-2 max-w-[85%] self-start border border-ink/20 bg-cream-dark px-3.5 py-2.5 leading-relaxed text-ink">
          {/* Ekor bubble (border luar + isi dalam) */}
          <span
            aria-hidden="true"
            className="absolute -left-[7px] top-3 h-3 w-3 rotate-45 border-b border-l border-ink/20 bg-cream-dark"
          />
          Halo! Saya asisten AI milik Nagata. Nantinya kamu bisa bertanya
          tentang proyek, skill, atau pengalaman saya di sini.
        </div>
      </div>

      {/* Input (Sementara Dinonaktifkan) */}
      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex items-center gap-2 border-t-2 border-ink bg-cream p-3"
      >
        <input
          type="text"
          disabled
          placeholder="Segera hadir..."
          className="flex-1 cursor-not-allowed border border-ink/25 bg-cream-dark px-3 py-2 font-mono text-xs text-ink-muted placeholder:text-ink-muted/70"
        />
        <button
          type="button"
          disabled
          aria-label="Kirim pesan"
          className="flex h-[34px] w-10 cursor-not-allowed items-center justify-center border-2 border-ink/30 bg-ink/20 font-mono text-xs font-bold text-ink/50"
        >
          →
        </button>
      </form>
    </div>
  );
}