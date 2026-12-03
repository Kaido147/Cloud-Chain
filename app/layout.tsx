import type { Metadata } from "next";
import {
  Archivo_Black,
  Barlow_Condensed,
  JetBrains_Mono,
  Kaushan_Script,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const fontDisplay = Archivo_Black({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-display-loaded",
  display: "swap",
});

const fontCondensed = Barlow_Condensed({
  weight: ["600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-condensed-loaded",
  display: "swap",
});

const fontScript = Kaushan_Script({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-script-loaded",
  display: "swap",
});

const fontSans = Plus_Jakarta_Sans({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-sans-loaded",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  weight: ["500", "700"],
  subsets: ["latin"],
  variable: "--font-mono-loaded",
  display: "swap",
});

export const metadata: Metadata = {
  title: "CloudChain Summit '26 — Interactive Seminar Portfolio | Carl V. Arbolado (SBIT-4F)",
  description:
    "Interactive poster-deck showcase, verified attendance evidence, 4 keynote breakdowns, 10 core takeaways, and IAS security reflection for CloudChain Summit: Blockchain and Web3 in AWS at Quezon City University.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontCondensed.variable} ${fontScript.variable} ${fontSans.variable} ${fontMono.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen flex flex-col bg-[#FAF5EC] text-[#1C1917] selection:bg-[#EA580C] selection:text-[#FAF5EC]">
        {children}
      </body>
    </html>
  );
}
