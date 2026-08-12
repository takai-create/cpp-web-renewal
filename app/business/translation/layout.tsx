import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "翻訳・通訳サービス | Crowd Power Partners",
  description:
    "IT・広告・マーケティング翻訳なら、専属チームが納期と品質に確実に応えます。3,000人超の登録翻訳者からの厳選とWチェック標準対応で、短納期と高品質を両立。当社が運営する翻訳サービス「あなたの翻訳チーム」をご紹介します。",
  openGraph: {
    title: "翻訳・通訳サービス | Crowd Power Partners",
    description:
      "IT・広告・マーケティング翻訳なら、専属チームが納期と品質に確実に応えます。3,000人超から厳選、Wチェック標準対応。",
    url: "https://crowdpower-partners.com/business/translation",
  },
  alternates: {
    canonical: "https://crowdpower-partners.com/business/translation",
  },
};

export default function TranslationLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
