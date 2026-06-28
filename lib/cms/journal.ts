import { journalEntries, journalCategories } from "@/content/journal";

export async function getAllJournalEntries() {
  return journalEntries;
}

export async function getJournalCategories() {
  return journalCategories;
}

export async function getJournalEntryBySlug(slug: string) {
  return journalEntries.find((e) => e.slug === slug);
}
