import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "PromptVault — 500+ Tested AI Prompts That Save You 10+ Hours Every Week",
  description:
    "The ultimate library of professionally crafted AI prompts for marketing, coding, writing, business, and more. Stop wasting time with mediocre AI outputs.",
  keywords: [
    "AI prompts",
    "ChatGPT prompts",
    "prompt engineering",
    "AI tools",
    "prompt library",
  ],
  openGraph: {
    title: "PromptVault — 500+ Tested AI Prompts",
    description:
      "The ultimate library of professionally crafted AI prompts. Save 10+ hours every week.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="noise">{children}</body>
    </html>
  );
}
