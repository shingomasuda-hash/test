import type { StoreInfo } from "@/types/content";

/**
 * 営業時間・定休日・電話番号は変更される可能性が高いため、
 * 本来はCMSまたは一元管理データから取得する。
 * 本セッションでは実機確認ができなかったため、確認待ちの状態として扱う。
 */
export const ownedStores: StoreInfo[] = [
  {
    storeName: "静カフェ",
    address: "所在地は公開前確認事項(/docs/verification-required.md参照)",
    openingHours: "営業時間は公開前確認事項",
    status: "open",
    lastVerifiedAt: "未確認",
  },
];
