import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://invitewithflux.vercel.app";

export const viewport = {
  themeColor: "#0B0A08",
};

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "FluxWedding — Undangan Pernikahan Digital Berkelas",
    template: "%s | FluxWedding",
  },
  description:
    "Platform undangan pernikahan digital dengan 7 tema eksklusif, palet warna lengkap, buku tamu & RSVP real-time, sapa nama tamu personal, dan edit mandiri 24 jam.",
  openGraph: {
    title: "FluxWedding — Undangan Pernikahan Digital Berkelas",
    description:
      "Pilih dari 7 tema undangan pernikahan eksklusif mulai Rp 49.000. Lengkap dengan RSVP real-time, kado digital & QRIS, serta edit mandiri kapan saja.",
    type: "website",
    locale: "id_ID",
    siteName: "FluxWedding",
  },
  twitter: {
    card: "summary_large_image",
    title: "FluxWedding — Undangan Pernikahan Digital Berkelas",
    description:
      "7 tema undangan pernikahan eksklusif mulai Rp 49.000 dengan RSVP real-time dan edit mandiri 24 jam.",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${montserrat.variable} ${playfair.variable} min-h-full flex flex-col font-sans antialiased bg-slate-50`}>
        {children}
      </body>
    </html>
  );
}