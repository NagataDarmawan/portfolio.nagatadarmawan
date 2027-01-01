"use client";

import { useState, useRef, useEffect, type FormEvent } from "react";
import RobotMascot from "@/components/chatbot/RobotMascot";
import { useLanguage } from "@/context/LanguageContext";

interface ChatWindowProps {
  onClose: () => void;
}

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

const MAX_INPUT_LENGTH = 300;

const uiText = {
  id: {
    greeting:
      "Halo! Saya asisten AI milik Nagata. Kamu bisa bertanya tentang proyek, pendidikan, atau sertifikasi saya di sini.",
    placeholder: "Tulis pertanyaanmu...",
    thinking: "Mengetik...",
    error: "Maaf, terjadi gangguan. Coba lagi sebentar ya.",
    closeAria: "Tutup chat",
    sendAria: "Kirim pesan",
  },
  en: {
    greeting:
      "Hi! I'm Nagata's AI assistant. Feel free to ask about his projects, education, or certifications.",
    placeholder: "Ask something...",
    thinking: "Typing...",
    error: "Sorry, something went wrong. Please try again.",
    closeAria: "Close chat",
    sendAria: "Send message",
  },
  ja: {
    greeting:
      "こんにちは！NagataのAIアシスタントです。プロジェクト、学歴、資格についてお気軽にご質問ください。",
    placeholder: "質問を入力...",
    thinking: "入力中...",
    error: "エラーが発生しました。もう一度お試しください。",
    closeAria: "チャットを閉じる",
    sendAria: "送信",
  },
};

const urlRegex = /(https?:\/\/[^\s)]+)/g;

function renderMessageWithLinks(text: string) {
  const parts = text.split(urlRegex);
  return parts.map((part, index) => {
    if (part.startsWith("http://") || part.startsWith("https://")) {
      return (
        <a
          key={index}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all font-semibold text-accent underline underline-offset-2 hover:opacity-80"
        >
          {part}
        </a>
      );
    }
    return <span key={index}>{part}</span>;
  });
}

export default function ChatWindow({ onClose }: ChatWindowProps) {
  const { lang } = useLanguage();
  const t = uiText[lang];

  const [messages, setMessages] = useState<Message[]>([
    { id: "init", role: "assistant", content: t.greeting },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed || trimmed.length > MAX_INPUT_LENGTH || isLoading) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed, lang }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Request failed");

      setMessages((prev) => [
        ...prev,
        {
          id: `ai-${Date.now()}`,
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "assistant",
          content: t.error,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-label="AI Assistant Chat"
      className="fixed bottom-24 right-6 z-50 flex w-[calc(100vw-3rem)] max-w-sm flex-col overflow-hidden border-2 border-ink bg-cream text-ink shadow-[4px_4px_0_0_var(--color-ink)]"
    >
      {/* Header Oranye */}
      <div className="flex items-center justify-between border-b-2 border-ink bg-accent px-4 py-3 text-white">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border-2 border-ink bg-cream p-0.5 shadow-[2px_2px_0_0_var(--color-ink)]">
            <RobotMascot
              className="h-full w-full"
              isWaving={false}
              showBubble={false}
            />
          </div>
          <div className="leading-tight">
            <p className="text-sm font-bold tracking-tight">Nagata AI</p>
            <p className="font-mono text-[10px] text-white/85">AI Assistant</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeAria}
          className="flex h-7 w-7 cursor-pointer items-center justify-center border-2 border-ink bg-cream font-mono text-sm font-bold text-ink transition-colors hover:bg-ink hover:text-cream"
        >
          ×
        </button>
      </div>

      {/* Area Pesan */}
      <div className="flex h-72 flex-col gap-3 overflow-y-auto p-4 text-sm">
        {messages.map((msg) =>
          msg.role === "assistant" ? (
            <div
              key={msg.id}
              className="relative ml-2 max-w-[85%] self-start whitespace-pre-wrap border border-ink/20 bg-cream-dark px-3.5 py-2.5 leading-relaxed text-ink"
            >
              <span
                aria-hidden="true"
                className="absolute -left-[7px] top-3 h-3 w-3 rotate-45 border-b border-l border-ink/20 bg-cream-dark"
              />
              {renderMessageWithLinks(msg.content)}
            </div>
          ) : (
            <div
              key={msg.id}
              className="max-w-[85%] self-end whitespace-pre-wrap border-2 border-ink bg-accent px-3.5 py-2.5 font-medium leading-relaxed text-white shadow-[2px_2px_0_0_var(--color-ink)]"
            >
              {msg.content}
            </div>
          ),
        )}

        {isLoading && (
          <div className="ml-2 self-start border border-ink/20 bg-cream-dark px-3.5 py-2 font-mono text-xs text-ink-muted">
            {t.thinking}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Form Input Aktif */}
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-1.5 border-t-2 border-ink bg-cream p-3"
      >
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={MAX_INPUT_LENGTH}
            disabled={isLoading}
            placeholder={t.placeholder}
            className="flex-1 border border-ink/30 bg-cream-dark px-3 py-2 font-mono text-xs text-ink placeholder:text-ink-muted/70 focus:border-ink focus:outline-none disabled:opacity-60"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            aria-label={t.sendAria}
            className="flex h-[34px] w-10 cursor-pointer items-center justify-center border-2 border-ink bg-accent font-mono text-xs font-bold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0 disabled:cursor-not-allowed disabled:bg-ink/20 disabled:text-ink/50"
          >
            →
          </button>
        </div>
        <span className="self-end font-mono text-[10px] text-ink-muted">
          {input.length}/{MAX_INPUT_LENGTH}
        </span>
      </form>
    </div>
  );
}
