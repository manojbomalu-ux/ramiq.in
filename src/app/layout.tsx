import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RAMIQ AI | AI-Powered Growth Marketing Platform",
  description:
    "Simple, affordable, and accessible AI marketing designed for local businesses, startups, agencies, consultants, and growing brands in India.",
  metadataBase: new URL("https://ramiq.in"),
  keywords: [
    "RAMIQ AI",
    "AI marketing platform India",
    "AI growth marketing",
    "Social media automation",
    "Competitor intelligence",
    "Content generation AI",
    "Sales productivity extension",
    "B2B prospecting",
  ],
  openGraph: {
    title: "RAMIQ AI | AI-Powered Growth Marketing Platform",
    description:
      "Simple, affordable, and accessible AI marketing designed for local businesses, startups, agencies, consultants, and growing brands in India.",
    url: "https://ramiq.in",
    siteName: "RAMIQ AI",
    locale: "en_IN",
    type: "website",
  },
  alternates: {
    canonical: "https://ramiq.in",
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
