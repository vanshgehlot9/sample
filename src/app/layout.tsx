import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans, Lora, Noto_Serif_Devanagari } from "next/font/google";
import { PastelWatercolorCanvas } from "@/components/background/PastelWatercolorCanvas";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const lora = Lora({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-lora",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-dm-sans",
  display: "swap",
});

const devanagari = Noto_Serif_Devanagari({
  subsets: ["devanagari", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-devanagari",
  display: "swap",
});

export const metadata: Metadata = {
  title: "TARA ARANYA — Jawai, Rajasthan | A Sanctuary of Silence",
  description:
    "A sacred space inspired by Arya Tara, where Buddhist practice, compassion, wilderness and the living community come together in Jawai, Rajasthan.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${lora.variable} ${dmSans.variable} ${devanagari.variable}`}>
      <body>
        <PastelWatercolorCanvas />
        <div style={{ position: "relative", zIndex: 1 }}>
          <SiteHeader />
          {children}
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
