import type { Metadata } from "next";
import { Vazirmatn } from "next/font/google";
import "./globals.css";

const vazirmatn = Vazirmatn({
  subsets: ["arabic"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-vazirmatn",
  display: "swap",
});

export const metadata: Metadata = {
  title: "دنتال استودیو هامین | کلینیک تخصصی دندان‌پزشکی زیبایی و ایمپلنت",
  description:
    "طراحی لبخند دیجیتال، کامپوزیت ونیر، لمینت سرامیکی و ایمپلنت در محیطی لوکس و آرامش‌بخش با بهره‌گیری از جدیدترین تکنولوژی‌های روز دندان‌پزشکی.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fa" dir="rtl" className="scroll-smooth">
      <body
        className={`${vazirmatn.variable} font-sans bg-[#F6F9FC] text-[#0B2545] antialiased selection:bg-[#1652B8] selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}