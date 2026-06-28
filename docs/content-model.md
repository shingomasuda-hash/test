# コンテンツモデル

実装は `types/content.ts` に型定義、`content/` ディレクトリに現状のモックデータ、`lib/cms/` に取得アダプタを置く。将来CMSを接続する際は `lib/cms/*` の実装のみ差し替えれば良い構成にしている。

## WorksEntry

```
title, slug, clientName, industry, objective[], services[],
challenge?, strategy?, actions?, results?, metrics?[{label, value, note}],
period?, scope?, mainImage, gallery?, clientComment?, staffComment?,
publishedAt, updatedAt, seoTitle?, seoDescription?, ogImage?, isFeatured
```

未入力の項目(`?`)はセクション自体を非表示にする。`metrics` は数値そのものではなく `value` を文字列として保持し、「約」「最大」等の表現を保持したまま改変しないようにしている。

## JournalEntry

```
title, slug, category("notice"|"works"|"insight-marketing"|"insight-recruiting"|"insight-store"),
excerpt, body, thumbnail?, publishedAt, updatedAt?, author?,
relatedWorks?[], seoTitle?, seoDescription?, ogImage?
```

## JobPosting

```
jobTitle, employmentType, location, salary?, workingHours?, holidays?,
benefits?, description, requirements?, preferredSkills?, selectionFlow?, isOpen
```

`isOpen: false` の求人は一覧・構造化データ(JobPosting)から除外する。

## StoreInfo

```
storeName, address, openingHours, closingDays?, phone?, mapUrl?,
instagramUrl?, reservationUrl?, status("open"|"temporarily-closed"|"closed"), lastVerifiedAt
```

`lastVerifiedAt` を画面にも小さく表示し、情報の鮮度を利用者が判断できるようにする。

## CompanyInfo(表記統一の単一ソース)

```
legalName, representativeName, founded, address, phone, email,
corporateNumber?, lastVerifiedAt
```

`docs/verification-required.md` で指摘した表記矛盾を解消するため、住所・代表者名・社名表記等は本モデルの値のみを参照する設計とした(`content/company.ts`)。
