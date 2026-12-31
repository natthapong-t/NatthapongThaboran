import type { Metadata } from "next";
import { Space_Grotesk, Inter, Noto_Sans_Thai } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { GoogleAnalytics } from "@next/third-parties/google";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"] });
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const notoSansThai = Noto_Sans_Thai({ variable: "--font-noto-sans-thai", subsets: ["thai"] });
const gaId = process.env.NEXT_PUBLIC_GA_ID || "G-QN5T5J1VK7";

const title = "Natthapong Thaboran — Software Developer & UX/UI Designer";
const description =
  "I’m Ton, a developer and UX/UI designer in Bangkok. Explore my work on BAAC Astaffs, NaYoo’s home listings and websites for small businesses.";

export const metadata: Metadata = {
  metadataBase: new URL("https://natthapong-thaboran.vercel.app"),
  title: { default: title, template: "%s — Natthapong Thaboran" },
  description,
  authors: [{ name: "Natthapong Thaboran", url: "https://github.com/natthapong-t" }],
  openGraph: {
    title, description, type: "website", locale: "en_US", alternateLocale: "th_TH",
    images: [{ url: "/me.jpg", width: 742, height: 742, alt: "Natthapong Thaboran" }],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${spaceGrotesk.variable} ${inter.variable} ${notoSansThai.variable}`}
    >
      <body id="top">
        <LanguageProvider>
          <Navbar />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer />
        </LanguageProvider>
        <Analytics />
        <SpeedInsights />
        <GoogleAnalytics gaId={gaId} />
      </body>
    </html>
  );
}
