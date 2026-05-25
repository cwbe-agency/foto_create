import type { Metadata } from "next";
import { Cormorant_Garamond, Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FOTO CREATE STUDIO — Wedding Photography & Cinematography | Siliguri",
  description:
    "Capturing Moments, Creating Memories. Cinematic Indian wedding photography & films by FOTO CREATE STUDIO — based in Debidanga Bazar, Champasari, Siliguri. Pre-wedding, weddings, kids portraits, 4K cinematography.",
  keywords: [
    "FOTO CREATE STUDIO",
    "wedding photographer Siliguri",
    "wedding cinematography India",
    "pre wedding shoot Siliguri",
    "candid wedding photography",
    "Amit Paul photography",
    "4K wedding films",
  ],
  authors: [{ name: "FOTO CREATE STUDIO" }],
  openGraph: {
    title: "FOTO CREATE STUDIO — Wedding Photography & Films",
    description:
      "Capturing Moments, Creating Memories. Premium cinematic wedding photography & films based in Siliguri.",
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "FOTO CREATE STUDIO",
    description: "Capturing Moments, Creating Memories",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorant.variable} ${outfit.variable}`}>
      <body className="bg-ivory text-ink antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
