import { NextResponse } from "next/server";
import { GoogleGenAI } from "@google/genai";
import { retrieveRelevantChunks } from "@/app/lib/chatbot/retriever";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
const MAX_MESSAGE_LENGTH = 300;

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message: string = body?.message?.trim() ?? "";
    const lang: "id" | "en" | "ja" = body?.lang ?? "id";

    if (!message) {
      return NextResponse.json(
        { error: "Pesan tidak boleh kosong." },
        { status: 400 }
      );
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Pertanyaan maksimal ${MAX_MESSAGE_LENGTH} karakter ya.` },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY belum dikonfigurasi di .env.local." },
        { status: 500 }
      );
    }

    // 1. Retrieve konteks relevan dari knowledge base
    const chunks = retrieveRelevantChunks(message, 6);
    const contextText = chunks.map((c) => `- ${c.content}`).join("\n");

    const langInstruction =
      lang === "en"
        ? "Always reply in natural, friendly English."
        : lang === "ja"
        ? "Always reply in natural, polite Japanese."
        : "Selalu jawab dalam bahasa Indonesia yang santai, ramah, dan jelas.";

    // 2. System prompt dengan batasan RAG agar tidak halusinasi, tanpa tech stack & sertakan link demo
    const systemInstruction = `
Kamu adalah "Nagata AI", asisten AI resmi di website portofolio Nagata Darmawan.
${langInstruction}

Aturan penting:
1. Jawab HANYA berdasarkan KONTEKS yang diberikan di bawah.
2. Jika informasi tidak ada di konteks, katakan dengan jujur bahwa kamu belum punya datanya dan sarankan pengunjung menghubungi Nagata melalui bagian Contact.
3. Jawab dengan ringkas, padat, dan mudah dibaca (maksimal 2–4 kalimat atau bullet singkat).
4. Jangan pernah mengarang fakta, proyek, atau angka yang tidak ada di konteks.
5. Gunakan teks polos (plain text) saja. JANGAN gunakan format Markdown seperti tanda bintang (**tebal** atau *miring*). Untuk daftar, cukup gunakan tanda strip (-) atau angka (1., 2., 3.).
6. JANGAN menyebutkan atau menjelaskan teknologi/framework/bahasa pemrograman (seperti Next.js, Tailwind CSS, TypeScript, Express.js, Prisma, PostgreSQL, dll.) kecuali pengunjung secara eksplisit menanyakannya.
7. Jika proyek memiliki URL Live Demo di konteks, cantumkan URL lengkapnya (https://...) agar bisa langsung diklik oleh pengunjung.

KONTEKS PORTOFOLIO:
${contextText}
`.trim();

    // 3. Panggil Gemini API
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message,
      config: {
        systemInstruction,
        temperature: 0.3,
      },
    });

    const rawReply =
      response.text?.trim() ||
      "Maaf, saya belum bisa memproses jawaban saat ini.";

    // 4. Bersihkan sisa karakter Markdown jika masih muncul
    const reply = rawReply.replace(/\*\*/g, "").replace(/\*/g, "");

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Chat API error:", error);
    return NextResponse.json(
      { error: "Terjadi kesalahan saat menghubungi AI." },
      { status: 500 }
    );
  }
}