import type { CompanyInfo } from "@/types/content";

/**
 * 会社の基礎情報は本ファイルのみを正(単一ソース)とし、
 * 他のページ・コンポーネントはここから参照する。
 *
 * 値は現時点で確認できる情報の暫定値であり、
 * 詳細は /docs/verification-required.md を参照すること。
 * 代表者名・設立・所在地は表記矛盾の指摘があるため、
 * 公開前に必ず正式情報での確認を行うこと。
 */
export const companyInfo: CompanyInfo = {
  legalName: "株式会社AnyWare",
  representativeName: "増田 伸吾",
  founded: "設立年月は公開前確認事項(/docs/verification-required.md #3)",
  address: "奈良県(詳細所在地は公開前確認事項 #4)",
  phone: "お問い合わせはフォームより承っております(電話番号は公開前確認事項 #4)",
  email: "info@any-ware.jp",
  lastVerifiedAt: "未確認(本セッションでは公式情報源にアクセスできなかったため、確認済み日付なし)",
};
