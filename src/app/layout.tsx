import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Inter, Syne } from "next/font/google";
import type { ReactNode } from "react";
import { ChatWidget } from "@/components/chat/ChatWidget";
import { ClickRipple } from "@/components/motion/ClickRipple";
import { BackgroundGlow } from "@/components/layout/BackgroundGlow";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { siteConfig } from "@/lib/site";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], variable: "--font-bricolage", display: "swap" });
// Police « signature », réservée au nom
const syne = Syne({ subsets: ["latin"], variable: "--font-syne", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: `%s · ${siteConfig.name}, ${siteConfig.shortJobTitle}`,
  },
  description: siteConfig.description,
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  openGraph: {
    title: siteConfig.title,
    description: siteConfig.description,
    url: "/",
    siteName: siteConfig.name,
    type: "website",
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  // Preuve de propriété du site pour Google Search Console
  verification: {
    google: "L1lJ9FjfYB-m9D9wt8KJt9hIcpGKenwXo2pcGeuRHjc",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0311",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" data-scroll-behavior="smooth" className={`${inter.variable} ${bricolage.variable} ${syne.variable}`}>
      <body className="relative isolate flex min-h-screen flex-col overflow-x-clip font-sans">
        {/* Ancre « tout en haut » des flèches de retour. Elle ne doit pas être sur l'en-tête :
            collé en haut de l'écran, il serait toujours « déjà visible » et la page ne remonterait pas. */}
        <span id="haut" aria-hidden className="absolute top-0" />
        <BackgroundGlow />
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-rose focus:px-4 focus:py-2 focus:text-white"
        >
          Aller au contenu
        </a>
        <Header />
        <main id="contenu" className="flex-1">
          {children}
        </main>
        <Footer />
        <ChatWidget />
        <ClickRipple />
      </body>
    </html>
  );
}
