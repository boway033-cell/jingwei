import type { Metadata } from "next";
import { Noto_Sans_SC, Noto_Serif_SC } from "next/font/google";
import { Suspense } from "react";
import "./globals.css";
import { CorpusProvider } from "@/components/corpus-provider";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const sans = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  display: "swap",
  variable: "--font-noto-sans",
  preload: false,
  fallback: ["WenQuanYi Micro Hei", "Droid Sans Fallback", "PingFang SC", "Microsoft YaHei"],
});

const serif = Noto_Serif_SC({
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
  variable: "--font-noto-serif",
  preload: false,
  fallback: ["WenQuanYi Micro Hei", "Droid Sans Fallback", "Songti SC", "SimSun"],
});

export const metadata: Metadata = {
  title: {
    default: "经纬 · 社会学研习",
    template: "%s · 经纬",
  },
  description:
    "面向社会学学习者和研究者的中文研习文库：研究方法、人物观点与理论条目互相参照。可不接模型阅读和检索，也可连接你自己的 OpenAI 兼容接口。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="zh-CN" className={`${sans.variable} ${serif.variable} h-full antialiased`}>
      <body className={`${sans.className} min-h-full flex flex-col`}>
        <CorpusProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-card focus:px-3 focus:py-2"
          >
            跳到正文
          </a>
          <Suspense fallback={<div className="h-28 border-b border-border bg-background" />}>
            <SiteHeader />
          </Suspense>
          <main id="content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
        </CorpusProvider>
      </body>
    </html>
  );
}
