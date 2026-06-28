import type { JobPosting } from "@/types/content";

/**
 * 募集要項は変更頻度が高いため、本来はCMSで一元管理する。
 * 本セッションでは現行サイトの募集要項を実機確認できなかったため、
 * 構成のみを用意し、内容は最新情報の確認が必要な状態として扱う。
 * /docs/verification-required.md にも公開前確認事項として記載している。
 */
export const jobPostings: JobPosting[] = [];

export const recruitNotice =
  "募集職種・給与・勤務地・雇用形態・休日・福利厚生は、現行の募集要項との照合が完了していないため、本セッションでは確定情報として掲載していません。公開前に最新の募集要項をCMSへ登録してください。現時点で応募を希望される方は、お問い合わせフォームよりご連絡ください。";
