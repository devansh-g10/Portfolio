import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { IntroOrchestrator } from "@/components/intro/IntroOrchestrator";
import { PreloaderOverlay } from "@/components/intro/PreloaderOverlay";
import { Navbar } from "@/components/layout/Navbar";
import { CanvasHost } from "@/components/webgl/CanvasHost";
import { INTRO_SESSION_STORAGE_KEY } from "@/config/intro";
import { SITE_METADATA } from "@/config/site";
import { Providers } from "@/providers/Providers";
import "./globals.css";

const unbounded = localFont({
  src: "./fonts/unbounded-latin-wght-normal.woff2",
  variable: "--font-unbounded",
  weight: "200 900",
  display: "swap",
});

const spaceGrotesk = localFont({
  src: "./fonts/space-grotesk-latin-wght-normal.woff2",
  variable: "--font-space-grotesk",
  weight: "300 700",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: "./fonts/jetbrains-mono-latin-wght-normal.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: SITE_METADATA.title,
  description: SITE_METADATA.description,
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
    { media: "(prefers-color-scheme: light)", color: "#eceae3" },
  ],
};

const INTRO_BOOT_SCRIPT = `(()=>{try{var r=window.matchMedia("(prefers-reduced-motion: reduce)").matches;var s=window.sessionStorage.getItem("${INTRO_SESSION_STORAGE_KEY}")==="1";document.documentElement.dataset.intro=r||s?"done":"pending"}catch(e){document.documentElement.dataset.intro="pending"}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${unbounded.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} antialiased`}
    >
      <body className="min-h-dvh bg-canvas text-ink">
        <script dangerouslySetInnerHTML={{ __html: INTRO_BOOT_SCRIPT }} />
        <Providers>
          <CanvasHost />
          <PreloaderOverlay />
          <IntroOrchestrator />
          <Navbar />
          {children}
        </Providers>
      </body>
    </html>
  );
}
