import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Coding Studio | Jasa Pembuatan Website & Sistem Dashboard Profesional",
  description: "Coding Studio menyediakan jasa pembuatan website, landing page, dashboard admin, dan sistem internal kustom untuk UMKM, instansi, sekolah, dan startup. Hubungi kami untuk konsultasi gratis!",
  keywords: "jasa pembuatan website, software house, coding studio, buat dashboard admin, landing page murah, sistem internal umkm, website sekolah",
  openGraph: {
    title: "Coding Studio | Premium Software House & IT Partner",
    description: "Solusi pembuatan website, aplikasi dashboard, dan sistem kustom untuk UMKM, instansi, dan startup dengan desain premium & modern.",
    type: "website",
    locale: "id_ID",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className={`${geistSans.variable} ${geistMono.variable} h-full scroll-smooth`}>
      <body className="min-h-full flex flex-col bg-white text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}
