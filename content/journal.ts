import type { JournalEntry } from "@/types/content";

/**
 * NEWSが空の状態を想定し、無理に記事を作成していない。
 * カテゴリ運用の型のみ用意し、CMS連携後に実データへ置き換える。
 */
export const journalEntries: JournalEntry[] = [];

export const journalCategories: { id: JournalEntry["category"]; label: string }[] = [
  { id: "notice", label: "お知らせ" },
  { id: "works", label: "支援実績" },
  { id: "insight-marketing", label: "マーケティングの知見" },
  { id: "insight-recruiting", label: "採用の知見" },
  { id: "insight-store", label: "飲食店経営の知見" },
];
