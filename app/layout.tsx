import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "天机 - AI算命",
    template: "%s | 天机",
  },
  description: "天机不可泄漏，融合周易八卦、八字命理的AI算命解惑平台",
  keywords: ["算命", "八字", "周易", "八卦", "AI", "命理", "风水"],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <head>
        {/* 霞鹜文楷 - 国风楷体 */}
        <link
          href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css"
          rel="stylesheet"
        />
        {/* 霞鹜文楷 Mono - 等宽版本，用于数字 */}
        <link
          href="https://cdn.jsdelivr.net/npm/lxgw-wenkai-webfont@1.7.0/style.css"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-dvh min-h-[100svh] bg-black text-gray-100 antialiased overflow-x-hidden font-wenkai">
        {children}
      </body>
    </html>
  );
}
