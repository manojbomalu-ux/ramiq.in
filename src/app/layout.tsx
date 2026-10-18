import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RAMIQ | AI B2B Prospecting Chrome Extension with 3s Review Queue",
  description:
    "100% LinkedIn ToS-Compliant prospecting powered by Google Gemini 2.5 Flash and OpenAI GPT-4o-mini. Review, edit, and send hyper-personalized outreach in 3 seconds.",
  keywords: [
    "B2B prospecting",
    "LinkedIn Chrome Extension",
    "Human in the loop",
    "LinkedIn outreach automation",
    "Cold messaging",
    "ICP scoring",
    "RAMIQ",
  ],
  openGraph: {
    title: "RAMIQ — Supersonic AI Prospecting with Human-in-the-Loop Safety",
    description:
      "Prospect 10x faster without getting banned. 3-second rapid review queue keeps your LinkedIn account 100% compliant.",
    url: "https://ramiq.in",
    siteName: "RAMIQ",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className="min-h-screen bg-[#090d16] text-slate-100 antialiased selection:bg-brand-500 selection:text-white">
        {children}
      </body>
    </html>
  );
}
