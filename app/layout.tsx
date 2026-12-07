import type { Metadata } from "next";

import { SiteChrome } from "@/components/SiteChrome";
import { siteMeta } from "@/data/siteContent";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://lululiu.cn"),
  title: `${siteMeta.name} | ${siteMeta.title}`,
  description: siteMeta.description,
  openGraph: {
    title: `${siteMeta.name} | ${siteMeta.title}`,
    description: siteMeta.description,
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN">
      <body>
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
