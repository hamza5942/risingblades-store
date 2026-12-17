import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import MotionEffects from "@/components/MotionEffects";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const playfair = Playfair_Display({ subsets: ["latin"], variable: "--font-playfair", display: "swap" });
export const metadata: Metadata = { title: "Rising Blades | Handcrafted Heirloom Blades", description: "Hand-forged swords, knives, axes and collectible blades, crafted to last." };
export default function RootLayout({ children }: LayoutProps<"/">) {
  return <html lang="en" className={`${inter.variable} ${playfair.variable}`}><body className="min-h-screen"><MotionEffects />{children}</body></html>;
}
