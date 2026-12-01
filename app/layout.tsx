import type { Metadata } from "next";
import { hinaMincho } from "./fonts";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import "./globals.css";

export const metadata: Metadata = {
  title: "和太鼓 早春の陣 | 公式サイト -SousyunnoJin-",
  description: "和太鼓 早春の陣 公式ホームページ。悠久太鼓愛好会つるかめ会と輪太鼓衆転太鼓舞（てんてこまい）が中心に開催する和太鼓演奏会です。開催概要やお知らせ、歴史を紹介しています。",
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ja" className={hinaMincho.variable}>
        <body className="antialiased">
          <Header />
          {children}
          <Footer />
        </body>
        <meta name="google-site-verification" content="2jyt-F18jfOVEsY_lvjz5MGUR7LsfwGm8JzqcFk8j2E" />
    </html>
  );
}
