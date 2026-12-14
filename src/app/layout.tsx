import type { Metadata } from "next";
import { Chivo_Mono, Schibsted_Grotesk } from "next/font/google";
import { AuthSessionProvider } from "@/components/AuthSessionProvider";
import { CustomerNotificationListener } from "@/components/CustomerNotificationListener";
import { Toaster } from "@/components/ui/sonner";
import "./globals.css";

const schibstedGrotesk = Schibsted_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-schibsted",
});

const chivoMono = Chivo_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-chivo-mono",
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
      className={`dark scroll-smooth ${schibstedGrotesk.variable} ${chivoMono.variable}`}
    >
      <body className="bg-[#050505] text-white font-sans antialiased selection:bg-white selection:text-black">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-white focus:text-black focus:outline-none focus:ring-2 focus:ring-white"
        >
          Lewati ke konten utama
        </a>
        <AuthSessionProvider>
          {children}
          <CustomerNotificationListener />
          <Toaster
            theme="dark"
            position="top-center"
            expand
            offset={20}
            duration={3000}
          />
        </AuthSessionProvider>
      </body>
    </html>
  );
}
