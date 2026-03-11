import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "해양·항만 용어사전",
  description: "국립해양조사원 + 항만용어사전(해양수산부) 통합 — 3,055개 해양·해안·항만 전문용어",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className={`${geist.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
