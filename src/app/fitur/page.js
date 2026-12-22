import FiturClient from '@/components/FiturClient';

export const metadata = {
  title: 'Detail Fitur & Perbandingan Paket | FluxWedding',
  description:
    'Pelajari cara kerja Dashboard RSVP, Ekspor PDF Resmi, Magic Edit 24/7, Kartu QRIS, dan bandingkan paket Basic, Premium, serta Exclusive FluxWedding secara visual.',
  openGraph: {
    title: 'Detail Fitur & Perbandingan Paket | FluxWedding',
    description:
      'Simulasi visual interaktif & tabel perbandingan lengkap paket undangan digital FluxWedding.',
    type: 'website',
  },
};

export default function FiturPage() {
  return <FiturClient />;
}
