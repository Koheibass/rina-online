import type { Metadata } from "next";
import { Zen_Maru_Gothic, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const zenMaru = Zen_Maru_Gothic({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-zen-maru",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  title: {
    default: "おといのちオンライン公式ホームページ",
    template: "%s | おといのちオンライン",
  },
  description: "楽しいよ♫",
  openGraph: {
    url: "https://oto-inochi.com/",
    type: "website",
    title: "おといのちオンライン公式ホームページ",
    description: "楽しいよ♫",
    siteName: "公式",
    images: [{ url: "https://oto-inochi.com/images/Top1.webp" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ja"
      className={`${zenMaru.variable} ${cormorant.variable}`}
    >
      <body className="font-sans">
        <div className="flex flex-col relative min-h-screen">{children}</div>
      </body>
    </html>
  );
}
