import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YiHosting: Cloud Hosting & VPS NVMe Ngebut Harga Mahasiswa",
  description:
    "Layanan Cloud Hosting dan VPS NVMe Gen4 berperforma tinggi untuk mahasiswa, developer, dan UMKM. Mulai Rp 50rb/bln atau promo Rp 100rb/3 bln dengan opsi jasa bantu deploy.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`dark scroll-smooth ${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-[#09090B] text-white font-body antialiased selection:bg-[#2563EB]/30 selection:text-white">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-[#2563EB] focus:text-white focus:outline-none focus:ring-2 focus:ring-[#38BDF8]"
        >
          Lewati ke konten utama
        </a>
        {children}
      </body>
    </html>
  );
}
