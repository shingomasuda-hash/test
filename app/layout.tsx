import type { Metadata } from "next";
import { Zen_Kaku_Gothic_New, Shippori_Mincho } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";

const zenKaku = Zen_Kaku_Gothic_New({
  variable: "--font-gothic",
  weight: ["400", "500", "700"],
  subsets: ["latin"],
  display: "swap",
});

const shippori = Shippori_Mincho({
  variable: "--font-mincho",
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://any-ware.jp"),
  title: {
    default: "株式会社AnyWare｜現場に入り、常識を編集し、人が動く仕組みをつくる",
    template: "%s｜株式会社AnyWare",
  },
  description:
    "株式会社AnyWareは、採用・集客・SNS・Web・広告・ブランディングと飲食事業を横断する統合型マーケティング・プロデュース会社です。現場に入り、課題を整理し、実行と改善まで担います。",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "ja_JP",
    siteName: "株式会社AnyWare",
    title: "株式会社AnyWare｜現場に入り、常識を編集し、人が動く仕組みをつくる",
    description:
      "採用・集客・SNS・Web・広告・ブランディングと飲食事業を横断する統合型マーケティング・プロデュース会社。",
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  themeColor: "#201D18",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${zenKaku.variable} ${shippori.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          本文へスキップ
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
