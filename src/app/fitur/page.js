import FiturClient from '@/components/FiturClient';

export const metadata = {
  title: 'Detail Fitur & Perbandingan Paket',
  description:
    'Pelajari cara kerja Dashboard RSVP, Ekspor PDF Resmi, Magic Edit 24/7, Kartu QRIS, dan bandingkan paket Basic, Premium, serta Exclusive InviteWithFlux secara visual.',
  openGraph: {
    title: 'Detail Fitur & Perbandingan Paket | InviteWithFlux',
    description:
      'Simulasi visual interaktif & tabel perbandingan lengkap paket undangan digital InviteWithFlux.',
    type: 'website',
  },
};

export default function FiturPage() {
  return <FiturClient />;
}
