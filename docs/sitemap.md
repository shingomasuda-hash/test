# サイトマップ・ページ目的・導線

## サイトマップ

```
/                               トップページ
/about/                         AnyWareについて
/business/                      事業一覧(課題から探す/支援内容から探す)
/business/integrated-marketing/ 統合マーケティング事業
/business/branding-pr/          ブランディング・PR
/business/recruiting/           採用支援
/business/customer-acquisition/ 集客支援
/business/web/                  Webサイト・LP・システム開発
/business/sns/                  SNS活用・SNS運用
/business/advertising/          Web広告
/business/offline/              オフラインプロモーション
/business/training/             企業研修
/business/food-operation/       フードオペレーション事業
/restaurant-consulting/         飲食店コンサルティング(既存URL維持・SEO資産)
/food-business/                 自社飲食事業
/works/                         支援実績一覧
/works/[slug]/                  支援実績詳細
/journal/                       記事・お知らせ一覧
/journal/[slug]/                記事詳細
/recruit/                       採用情報
/contact/                       お問い合わせ
/privacy-policy/                プライバシーポリシー
/404                             404ページ
```

本セッションでは `/business/` 配下の個別事業ページのうち `integrated-marketing` と `food-operation` を優先実装し、他のサービス別ページ(`branding-pr` 等)は同一テンプレートで内容を差し替えられる構造として用意した上で、トップページ完成を最優先とする方針(ユーザー確認済)に基づき簡易実装とする。

## ページごとの目的(主要ページ)

| ページ | 目的 | 主要CTA |
|---|---|---|
| トップ | 5秒で「何をする会社か」を理解させ、相談への心理的ハードルを下げる | 課題を整理する相談をする |
| About | 思想・代表メッセージ・会社概要で信頼を補強する | AnyWareについて知る→相談する |
| Business | 課題からも支援内容からも自分に必要なサービスを見つけられる | 各事業詳細へ |
| Works | 実績で支援範囲と成果の説得力を示す | 支援内容を聞いてみる |
| Recruit | 働く面白さ・裁量を伝える | 応募する |
| Contact | 相談の心理的負担を下げて送信完了させる | 送信する |

## ユーザー導線(主要フロー)

1. 検索流入(飲食店コンサル) → `/restaurant-consulting/` → 事例 → `/contact/`(飲食店経営について相談する)
2. 検索流入(採用課題) → `/` or `/business/recruiting/` → `/works/` → `/contact/`(採用について相談する)
3. 採用候補者 → `/recruit/` → 募集職種 → 応募フォーム
4. 既存顧客/メディア → `/about/` → `/works/`
