import { Playfair_Display, Montserrat, Amiri } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-sans",
  subsets: ["latin"],
});

const amiri = Amiri({
  variable: "--font-arabic",
  weight: ["400", "700"],
  subsets: ["arabic", "latin"],
  display: "swap",
});

const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://invitewithflux.vercel.app";

export const viewport = {
  themeColor: "#0B0A08",
};

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "InviteWithFlux — Undangan Pernikahan Digital Berkelas",
    template: "%s | InviteWithFlux",
  },
  description:
    "Platform undangan pernikahan digital dari Flux Collective dengan tema eksklusif, palet warna lengkap, buku tamu & RSVP real-time, sapa nama tamu personal, dan edit mandiri 24 jam.",
  openGraph: {
    title: "InviteWithFlux — Undangan Pernikahan Digital Berkelas",
    description:
      "Undangan pernikahan digital berkelas mulai Rp 49.000. Lengkap dengan RSVP real-time, kado digital & QRIS, serta edit mandiri kapan saja.",
    type: "website",
    locale: "id_ID",
    siteName: "InviteWithFlux",
    images: [
      {
        url: "/og-invitewithflux.png",
        width: 1200,
        height: 630,
        alt: "InviteWithFlux — FluxWedding by Flux Collective",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "InviteWithFlux — Undangan Pernikahan Digital Berkelas",
    description:
      "Undangan pernikahan digital berkelas mulai Rp 49.000 dengan RSVP real-time dan edit mandiri 24 jam.",
    images: ["/og-invitewithflux.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className={`${montserrat.variable} ${playfair.variable} ${amiri.variable} min-h-full flex flex-col font-sans antialiased bg-slate-50`}>
        {children}
      </body>
    </html>
  );
}