import type { Metadata } from "next";
import { Geist, Geist_Mono, Syne, Bangers } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const syne = Syne({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const bangers = Bangers({
  variable: "--font-manga",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "MUSIQMANGA | Digital Vinyl Universe",
  description: "Experience music as collectible artifacts. Anime-inspired culture meets vinyl nostalgia. Own the sound, live the story.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${syne.variable} ${bangers.variable} antialiased selection:bg-brand-pink selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
