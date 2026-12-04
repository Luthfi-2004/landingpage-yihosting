import type { Metadata } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YiHosting: Cloud Hosting & VPS NVMe Tanpa Biaya Lisensi",
  description:
    "Cloud Hosting & VPS NVMe Gen4 cepat dan hemat. Setup instan lewat YiPanel tanpa biaya lisensi cPanel.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`dark scroll-smooth ${spaceGrotesk.variable} ${geist.variable} ${geistMono.variable}`}
    >
      <body className="bg-[#050505] text-white font-body antialiased selection:bg-white selection:text-black">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-white focus:text-black focus:outline-none focus:ring-2 focus:ring-white"
        >
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
