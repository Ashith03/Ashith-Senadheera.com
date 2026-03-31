import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import FilmGrain from "@/components/layout/FilmGrain";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ashith Senadeera | Engineer & Tech Educator",
  description: "Personal portfolio of Ashith Senadeera, an Engineer and Content Creator (CeylonICT).",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased dark`}>
      <body className="min-h-full flex flex-col bg-black text-white">
        <FilmGrain />
        <main className="flex-1 relative z-10 w-full flex flex-col items-center">
          {children}
        </main>
      </body>
    </html>
  );
}
