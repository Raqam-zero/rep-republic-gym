import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

const clashGrotesk = localFont({
  src: [
    { path: "../../public/fonts/clash-grotesk-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/clash-grotesk-700.woff2", weight: "700", style: "normal" },
  ],
  variable: "--font-clash-grotesk",
  display: "swap",
});

const interDisplay = localFont({
  src: [
    { path: "../../public/fonts/inter-display-400.woff2", weight: "400", style: "normal" },
    { path: "../../public/fonts/inter-display-500.woff2", weight: "500", style: "normal" },
    { path: "../../public/fonts/inter-display-600.woff2", weight: "600", style: "normal" },
    { path: "../../public/fonts/inter-display-700.woff2", weight: "700", style: "normal" },
    { path: "../../public/fonts/inter-display-800.woff2", weight: "800", style: "normal" },
    { path: "../../public/fonts/inter-display-900.woff2", weight: "900", style: "normal" },
  ],
  variable: "--font-inter-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rep Republic — High-Performance Gym & Fitness Club",
  description:
    "Built for people who want more than a gym membership. Expert coaching, top-tier facilities in New York & Miami, and a plan that works.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${clashGrotesk.variable} ${interDisplay.variable}`}>
      <body className="min-h-screen bg-[#FFF569] text-[#090909] antialiased selection:bg-[#FF4400] selection:text-[#FFF569]">
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
