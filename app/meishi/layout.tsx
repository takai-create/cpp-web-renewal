import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "まるなげ名刺管理 | Crowd Power Partners",
  description:
    "たまった名刺を箱に入れて送るだけ。読み取って、連絡先の一覧に登録してお返しします。まずは15分のご相談から。",
  openGraph: {
    title: "まるなげ名刺管理 | Crowd Power Partners",
    description: "名刺は、送るだけ。読み取って、連絡先の一覧に登録してお返しします。",
    url: "https://crowdpower-partners.com/meishi",
  },
  alternates: {
    canonical: "https://crowdpower-partners.com/meishi",
  },
};

export default function MeishiLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
