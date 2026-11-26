import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Noto_Sans_Thai } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const notoSansThai = Noto_Sans_Thai({
  variable: "--font-noto-sans-thai",
  subsets: ["thai", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://natthapong-thaboran.vercel.app"),
  title: "Natthapong Thaboran — Software Developer & UX/UI Designer",
  description:
    "Portfolio of Natthapong Thaboran (Ton) - Software Developer & UX/UI Designer based in Bangkok, Thailand. Crafting clean, usable digital experiences with Next.js, React, Flutter, .NET Core, and Figma.",
  keywords: [
    "Natthapong Thaboran",
    "ณัฐพงษ์ ทาโบราณ",
    "Software Developer",
    "Full-Stack Developer",
    "Frontend Developer",
    "UX/UI Designer",
    "Bangkok Thailand",
    "Next.js Portfolio",
    "Flutter Developer",
    "BAAC Developer",
    "Fastwork Freelance",
  ],
  authors: [{ name: "Natthapong Thaboran", url: "https://github.com/natthapong-t" }],
  openGraph: {
    url: "https://natthapong-thaboran.vercel.app",
    title: "Natthapong Thaboran — Software Developer & UX/UI Designer",
    description:
      "Crafting clean, usable digital experiences with Next.js, React, Flutter, .NET Core, and Figma.",
    type: "website",
    locale: "th_TH",
    images: ["/me.jpg"],
  },
  icons: {
    icon: "/me.jpg",
    shortcut: "/me.jpg",
    apple: "/apple-icon.png",
  },
};

import { LanguageProvider } from "@/context/LanguageContext";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";

const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-QN5T5J1VK7";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} ${notoSansThai.variable} scroll-smooth`}
    >
      <body className="min-h-screen flex flex-col antialiased selection:bg-primary selection:text-white">
        <LanguageProvider>{children}</LanguageProvider>
        <Analytics />
        <SpeedInsights />
        {gaId && <GoogleAnalytics gaId={gaId} />}
      </body>
    </html>
  );
}
