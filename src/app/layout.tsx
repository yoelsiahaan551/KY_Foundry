import type { Metadata, Viewport } from "next";
import {
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import { siteConfig } from "@/config/site";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${siteConfig.brandName} — Jasa Pembuatan Map Roblox & Website Modern`,
  description: siteConfig.description,
  keywords: [
    "jasa buat map roblox",
    "jasa pembuatan map roblox murah",
    "jasa roblox studio indonesia",
    "jasa pembuatan website next.js",
    "jasa landing page",
    "YokaLoop",
  ],
  openGraph: {
    title: `${siteConfig.brandName} — Jasa Map Roblox & Website Studio`,
    description: siteConfig.description,
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: "#0c0d10",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${plusJakarta.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark`}
    >
      <head>
        <link
          rel="preload"
          href="/models/avatar-yoel.glb?v=3"
          as="fetch"
          crossOrigin="anonymous"
        />
      </head>
      <body className="min-h-screen bg-[#0c0d10] text-[#f4f2ee] antialiased">
        {children}
      </body>
    </html>
  );
}
