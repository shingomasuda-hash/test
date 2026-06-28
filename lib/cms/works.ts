import { works } from "@/content/works";
import type { WorksEntry } from "@/types/content";

/**
 * 現状はローカルのモックデータを返す。
 * WordPressをCMSとして採用する場合は、ここを
 * `fetch('${process.env.WORDPRESS_API_URL}/wp-json/wp/v2/works')` 等に
 * 差し替えるだけで、呼び出し側のコンポーネントは変更不要(/docs/cms-decision.md参照)。
 */
export async function getAllWorks(): Promise<WorksEntry[]> {
  return works;
}

export async function getFeaturedWorks(): Promise<WorksEntry[]> {
  return works.filter((w) => w.isFeatured);
}

export async function getWorkBySlug(slug: string): Promise<WorksEntry | undefined> {
  return works.find((w) => w.slug === slug);
}
