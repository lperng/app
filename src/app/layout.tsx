import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "藥物交互作用檢查系統",
  description: "專業的藥物交互作用分析系統，幫助醫療人員識別潛在的用藥風險，提升患者用藥安全。支援多科別處方分析與智能用藥建議。",
  keywords: ["藥物交互作用", "用藥安全", "處方分析", "醫療系統", "藥物檢查"],
  authors: [{ name: "Drug Interaction System" }],
  viewport: "width=device-width, initial-scale=1",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-TW">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
