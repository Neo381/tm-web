import type { Metadata, Viewport } from "next";
import { Noto_Sans_JP, Plus_Jakarta_Sans } from "next/font/google";
import { Providers } from "@/components/Providers";
import "./globals.css";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-noto-sans-jp",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "合同会社ティーエム | 秋田の総合イベント制作・音響・照明・会場設営",
  description:
    "秋田県秋田市を拠点に、イベント総合企画・式典・神事から音響・映像照明オペレーション、会場設営・備品レンタル、看板・印刷物製作まで一貫対応する総合イベントパートナー。",
  openGraph: {
    title: "合同会社ティーエム | 秋田の総合イベント制作",
    description:
      "企画立案から音響・照明・会場設営・看板製作まで、秋田県内全域の催事をワンストップで支えます。",
    locale: "ja_JP",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b1f3a",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={`${notoSansJP.variable} ${plusJakarta.variable}`}>
      <body>
        <a href="#main-content" className="skip-link">
          メインコンテンツへ移動
        </a>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
