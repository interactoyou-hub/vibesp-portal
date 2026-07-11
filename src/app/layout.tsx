import type { Metadata } from "next";
import { Geist, Bebas_Neue, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  variable: "--font-display",
  weight: "400",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const SITE_URL = "https://thiagovibesp-portal.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Vibesp Creative — Cinema LUTs, Color Grading Presets & Filmmaker Resources",
    template: "%s | Vibesp Creative",
  },
  description:
    "310+ professional cinema LUTs and color grading presets for BMPCC, Sony S-Log, ARRI Alexa, RED, Canon, Panasonic, and DJI drones. Trusted by 2,500+ filmmakers worldwide. Instant download. Commercial license included.",
  keywords: [
    "cinematic LUTs",
    "color grading presets",
    "BMPCC LUTs",
    "Sony S-Log LUTs",
    "ARRI Alexa LUTs",
    "RED Komodo LUTs",
    "Canon Log LUTs",
    "Panasonic V-Log LUTs",
    "DaVinci Resolve LUTs",
    "Premiere Pro LUTs",
    "Final Cut Pro LUTs",
    "filmmaker presets",
    "color grading",
    "cinema LUTs",
    "Thiago Vibesp",
  ],
  authors: [{ name: "Thiago Vibesp" }],
  creator: "Thiago Vibesp",
  publisher: "Vibesp Creative",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title: "Vibesp Creative — Cinema LUTs & Color Grading Presets",
    description:
      "310+ professional cinema LUTs for BMPCC, Sony, ARRI, RED, Canon, Panasonic & DJI. Trusted by 2,500+ filmmakers worldwide.",
    url: SITE_URL,
    siteName: "Vibesp Creative",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vibesp Creative — Cinema LUTs & Color Grading Presets",
    description:
      "310+ professional cinema LUTs for BMPCC, Sony, ARRI, RED, Canon, Panasonic & DJI. Trusted by 2,500+ filmmakers.",
    creator: "@withvibesp",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
  category: "technology",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${geistSans.variable} ${bebas.variable} ${inter.variable} antialiased bg-background text-foreground min-h-screen`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
