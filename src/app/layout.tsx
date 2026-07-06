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
  title: "PromptVault — Expert AI Prompts That Save You 10+ Hours Every Week",
  description:
    "Copy-paste prompts tested on ChatGPT, Claude & Gemini. 12 categories: Marketing, SEO, Coding, Sales, Writing, Business, Customer Service, Data Analytics & more. Pay once, access forever.",
  keywords: [
    "AI prompts",
    "ChatGPT prompts",
    "prompt engineering",
    "Claude prompts",
    "prompt library",
  ],
  openGraph: {
    title: "PromptVault — Expert AI Prompts",
    description:
      "Copy-paste prompts tested on ChatGPT, Claude & Gemini. Marketing, SEO, coding, sales, writing, and more.",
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
