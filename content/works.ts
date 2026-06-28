import type { WorksEntry } from "@/types/content";

/**
 * 数値は /docs/current-site-audit.md に記載の通り、
 * 本セッションでは原資料との最終照合が完了していない。
 * verified:false の実績は「参考データ(要最終照合)」として扱い、
 * 公開前に必ず照合のうえ verified:true に更新すること。
 */
export const works: WorksEntry[] = [
  {
    title: "古民家カフェの再生と、フォロワー15,000人への成長",
    slug: "shizu-cafe",
    clientName: "静カフェ",
    industry: "飲食",
    objective: ["集客", "認知", "売上改善"],
    services: ["SNS運用", "ブランディング"],
    challenge:
      "古民家を活用したカフェでありながら、認知が広がらず、来店数が伸び悩んでいた。",
    strategy:
      "店舗の世界観をSNSで継続的に発信し、リール動画を中心に「行ってみたくなる」きっかけをつくる方針とした。",
    actions: [
      "SNS(Instagram)の運用設計・撮影・投稿",
      "リール動画の企画・制作",
      "店舗の世界観を伝えるブランディング整理",
    ],
    results:
      "フォロワー数・売上ともに大きく伸長し、リール動画も高い再生・保存数を記録した(数値は要最終照合)。",
    metrics: [
      { label: "フォロワー数", value: "700人 → 15,000人", note: "要最終照合" },
      { label: "売上", value: "600%増", note: "要最終照合" },
      { label: "リール総再生数", value: "約1,650,000回", note: "要最終照合" },
      { label: "リール総保存数", value: "22,953回", note: "要最終照合" },
    ],
    period: "支援期間は要確認",
    scope: "SNS運用・動画企画制作・ブランディング",
    mainImagePlaceholderId: "works-shizu-cafe",
    publishedAt: "2026-01-01",
    isFeatured: true,
    verified: false,
  },
  {
    title: "ホテルSNSのフォロワー育成支援",
    slug: "centara-grand-hotel-osaka",
    clientName: "センタラグランドホテル大阪",
    industry: "ホテル",
    objective: ["認知", "集客"],
    services: ["SNS運用"],
    challenge: "ホテルの魅力を伝える発信を強化し、認知とフォロワーの拡大を目指していた。",
    actions: ["SNS運用設計", "コンテンツ企画・制作"],
    results: "フォロワー数が増加した(数値は要最終照合)。",
    metrics: [{ label: "フォロワー数", value: "約3,000人増", note: "要最終照合" }],
    period: "支援期間は要確認",
    scope: "SNS運用",
    mainImagePlaceholderId: "works-centara",
    publishedAt: "2026-01-01",
    isFeatured: true,
    verified: false,
  },
  {
    title: "短期間でのフォロワー・問い合わせ増加",
    slug: "rihga-royal-hotel-kyoto",
    clientName: "リーガロイヤルホテル京都",
    industry: "ホテル",
    objective: ["認知", "集客"],
    services: ["SNS運用"],
    challenge: "短期間での認知拡大と、問い合わせ・メンションの増加が求められていた。",
    actions: ["SNS運用設計", "コンテンツ企画・制作"],
    results: "短期間でフォロワーとメンション・問い合わせが増加した(数値は要最終照合)。",
    metrics: [
      { label: "フォロワー数", value: "約1ヶ月で約150人増", note: "要最終照合" },
      { label: "メンション・問い合わせ数", value: "従来の約20倍", note: "要最終照合" },
    ],
    period: "約1ヶ月",
    scope: "SNS運用",
    mainImagePlaceholderId: "works-rihga",
    publishedAt: "2026-01-01",
    isFeatured: true,
    verified: false,
  },
  {
    title: "動画再生数・エンゲージメントの向上と採用への寄与",
    slug: "papamamacars",
    clientName: "PAPAMAMACARS",
    industry: "自動車",
    objective: ["認知", "採用", "売上改善"],
    services: ["SNS運用", "採用支援"],
    challenge: "SNSでの発信が認知や採用にうまく結びついていなかった。",
    actions: ["SNS運用設計", "動画企画・制作"],
    results:
      "動画再生数・エンゲージメントが向上し、導入から2ヶ月で新卒採用にもつながった(数値は要最終照合)。",
    metrics: [
      { label: "動画平均再生数", value: "約10倍", note: "要最終照合" },
      { label: "エンゲージメント", value: "約75倍", note: "要最終照合" },
      { label: "採用への寄与", value: "導入2ヶ月目で新卒採用につながった", note: "要最終照合" },
    ],
    period: "導入後2ヶ月時点",
    scope: "SNS運用・動画企画制作",
    mainImagePlaceholderId: "works-papamamacars",
    publishedAt: "2026-01-01",
    isFeatured: true,
    verified: false,
  },
  {
    title: "新規開業から2ヶ月での黒字化",
    slug: "sobadokoro-seino-mi",
    clientName: "そば処背乃美",
    industry: "飲食",
    objective: ["新規開業", "売上改善"],
    services: ["店舗プロデュース", "集客コンサルティング"],
    challenge: "新規開業にあたり、開業準備から集客までの一体的な支援が必要だった。",
    actions: ["コンセプト・メニュー設計", "集客設計", "SNS・Web活用支援"],
    results: "オープンから2ヶ月で黒字化した(数値は要最終照合)。",
    metrics: [{ label: "黒字化までの期間", value: "オープンから2ヶ月", note: "要最終照合" }],
    period: "開業後2ヶ月時点",
    scope: "店舗プロデュース・集客設計",
    mainImagePlaceholderId: "works-seinomi",
    publishedAt: "2026-01-01",
    isFeatured: true,
    verified: false,
  },
  {
    title: "製造業の採用・広報支援",
    slug: "nippon-neuron",
    clientName: "日本ニューロン株式会社",
    industry: "製造業",
    objective: ["採用", "認知"],
    services: ["採用コンサルティング", "ブランディング"],
    challenge: "製造業として、採用力と対外的な認知の強化が課題だった。",
    mainImagePlaceholderId: "works-neuron",
    publishedAt: "2026-01-01",
    isFeatured: false,
    verified: false,
  },
];

export function getFeaturedWorks() {
  return works.filter((w) => w.isFeatured);
}

export function getWorkBySlug(slug: string) {
  return works.find((w) => w.slug === slug);
}
