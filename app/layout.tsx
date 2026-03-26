import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://sac-corp.jp"),
  title: {
    default: "SAC | 流通・再販・AI業務効率化支援",
    template: "%s | SAC",
  },
  description:
    "SACは、再流通事業、再販支援、AI業務効率化を通じて、事業の収益性と実行力を高める会社です。",
  keywords: ["再販支援", "再流通", "AI業務効率化", "ビジネス支援", "SAC"],
  openGraph: {
    type: "website",
    locale: "ja_JP",
    url: "https://sac-corp.jp",
    siteName: "SAC",
    title: "SAC | 流通・再販・AI業務効率化支援",
    description:
      "SACは、再流通事業、再販支援、AI業務効率化を通じて、事業の収益性と実行力を高める会社です。",
    images: [
      {
        url: "/images/ogp.jpg",
        width: 1200,
        height: 630,
        alt: "SAC Corporate",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SAC | 流通・再販・AI業務効率化支援",
    description:
      "SACは、再流通事業、再販支援、AI業務効率化を通じて、事業の収益性と実行力を高める会社です。",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@300;400;500;700&family=Noto+Serif+JP:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg text-primary antialiased">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
