import type { ProjectItem } from "@/data/projects";

export const projects = {
  eyebrow: "制作実績",
  titleStart: "これまでに",
  titleHighlight: "開発したプロジェクト。",
  clickHint: "中央のカードをクリックすると詳細が表示されます。",
  viewAllLabel: "他のプロジェクトを見る",
  pageEyebrow: "プロジェクト一覧",
  pageTitleStart: "すべての",
  pageTitleHighlight: "制作プロジェクト。",
  pageSubtitle:
    "これまでに開発したソフトウェア、データ & AI、情報システムの全プロジェクト一覧です。",
  backHome: "ホームに戻る",
  filterAll: "すべて",
  emptyText: "このカテゴリのプロジェクトはまだありません。",
  categories: {
    software: "ソフトウェア",
    data: "データ & AI",
    system: "システム",
  } as Record<ProjectItem["category"], string>,
  demoLabel: "ライブデモ",
  repoLabel: "ソースコード",
  closeAria: "プロジェクトの詳細を閉じる",
  prevAria: "前のプロジェクト",
  nextAria: "次のプロジェクト",
  techLabel: "使用技術",
};