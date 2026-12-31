import { knowledgeBase, type KnowledgeChunk } from "./knowledge";

export function retrieveRelevantChunks(
  query: string,
  topK: number = 5
): KnowledgeChunk[] {
  const normalized = query.toLowerCase();
  const tokens = normalized
    .replace(/[^\w\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 1);

  const scored = knowledgeBase.map((chunk) => {
    let score = 0;

    // 1. Cocokkan dengan keywords
    for (const kw of chunk.keywords) {
      if (normalized.includes(kw)) score += 3;
      for (const token of tokens) {
        if (kw.includes(token)) score += 1;
      }
    }

    // 2. Cocokkan langsung dengan isi konten
    const contentLower = chunk.content.toLowerCase();
    for (const token of tokens) {
      if (contentLower.includes(token)) score += 1.5;
    }

    return { chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);

  const matched = scored.filter((item) => item.score > 0).slice(0, topK);

  // Jika tidak ada yang cocok, kembalikan ringkasan profil & proyek sebagai fallback
  if (matched.length === 0) {
    return knowledgeBase.filter(
      (c) => c.id === "profile-main" || c.id === "projects-summary" || c.id === "skills-main"
    );
  }

  return matched.map((item) => item.chunk);
}