import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/contexts/LanguageContext";
import { defaultLocale, languageBootstrap } from "@/data/i18n";
import { weddingInfo } from "@/data/wedding";
import "./globals.css";

const siteUrl = "https://wedding-site-rose-gamma.vercel.app";
const ogImageUrl = `${siteUrl}/gallery/OG_image.png`;
const title = `${weddingInfo.couple.groom} & ${weddingInfo.couple.bride} Wedding`;
const description = `Wedding Invitation — ${weddingInfo.englishDate}`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: siteUrl,
  },
  openGraph: {
    title,
    description,
    url: siteUrl,
    siteName: title,
    images: [
      {
        url: ogImageUrl,
        width: 1200,
        height: 630,
        alt: title,
        type: "image/png",
      },
    ],
    locale: "zh_TW",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [ogImageUrl],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang={defaultLocale}
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head><script dangerouslySetInnerHTML={{ __html: languageBootstrap }} /></head>
      <body className="flex min-h-full flex-col"><LanguageProvider>{children}</LanguageProvider></body>
    </html>
  );
}
