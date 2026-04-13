import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Multi-Adapter Chat",
  description: "Test AI Gateway migration with multiple AI SDK adapters",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geist.variable} h-full`}>
      <body className="h-full bg-[#343541] text-white font-[family-name:var(--font-geist)]">
        {children}
      </body>
    </html>
  );
}
