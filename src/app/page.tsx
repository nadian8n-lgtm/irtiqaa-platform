import type { Metadata, Viewport } from "next";
import { Noto_Naskh_Arabic, IBM_Plex_Sans_Arabic } from "next/font/google";
import "./globals.css";

const displayFont = Noto_Naskh_Arabic({
  subsets: ["arabic", "latin"],
  variable: "--font-display",
  weight: ["400", "600", "700"],
  display: "swap",
});

const bodyFont = IBM_Plex_Sans_Arabic({
  subsets: ["arabic", "latin"],
  variable: "--font-body",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#3f8d79",
  colorScheme: "light",
};

export const metadata: Metadata = {
  title: "Irtiqaa | ارتقاء",
  description: "A multilingual self-development platform - منصة تطوير ذات متعددة اللغات",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" suppressHydrationWarning className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
