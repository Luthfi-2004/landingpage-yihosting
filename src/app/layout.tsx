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
  preload: false,
});

const SITE_TITLE = "YiHosting | Affordable Web Hosting for Developers & Businesses";
const SITE_DESCRIPTION =
  "Temukan layanan web hosting terjangkau untuk mahasiswa, developer, dan bisnis. Kelola website dengan mudah, nikmati SSL gratis otomatis, email hosting, dan backup mingguan.";

export const metadata: Metadata = {
  title: {
    default: SITE_TITLE,
    template: "%s | YiHosting",
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "YiHosting",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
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
