import Link from 'next/link';
import FluxMonogram from '@/components/BrandMark';

export const metadata = {
  title: 'Syarat, Ketentuan & Privasi',
  description:
    'Informasi masa aktif undangan, revisi mandiri, perlindungan data tamu & foto, serta kebijakan penggunaan layanan InviteWithFlux.',
};

const SECTIONS = [
  {
    title: '1. Alur Pemesanan & Pembayaran',
    points: [
      'Seluruh pemesanan dikonfirmasi terlebih dahulu melalui WhatsApp resmi InviteWithFlux untuk memastikan ketersediaan jadwal, pilihan paket, tema, dan total biaya.',
      'Tautan pengisian data (onboarding) dikirim setelah pembayaran terkonfirmasi lunas oleh admin.',
      'Pesanan yang sudah aktif atau diproses tidak dapat dibatalkan sepihak, namun klien dapat mendiskusikan penyesuaian jadwal atau upgrade paket bersama admin.',
    ],
  },
  {
    title: '2. Masa Aktif & Perpanjangan',
    points: [
      'Paket Basic aktif selama 90 hari, Premium 180 hari, dan Exclusive 365 hari sejak undangan dipublikasikan.',
      'Menjelang masa aktif berakhir, klien dapat mengajukan perpanjangan langsung melalui tombol di halaman Magic Edit atau menghubungi admin via WhatsApp.',
      'Setelah masa aktif berakhir, halaman undangan dapat ditutup otomatis hingga diperpanjang.',
    ],
  },
  {
    title: '3. Edit Mandiri (Magic Edit) & Revisi',
    points: [
      'Klien paket Premium dan Exclusive menerima tautan rahasia Magic Edit untuk mengubah teks, jadwal acara, foto, pilihan warna, serta tema sesuai paket aktif secara mandiri.',
      'Harap simpan tautan Magic Edit secara pribadi dan jangan dibagikan kepada pihak yang tidak berkepentingan.',
      'Perubahan konten yang dilakukan klien melalui Magic Edit menjadi tanggung jawab pemilik undangan.',
    ],
  },
  {
    title: '4. Privasi Data Tamu & Media',
    points: [
      'Foto yang diunggah klien disimpan pada layanan penyimpanan media awan dan digunakan semata-mata untuk menampilkan undangan milik klien.',
      'Data buku tamu serta konfirmasi kehadiran (RSVP) hanya dapat diakses oleh pemilik undangan melalui tautan rahasia dan oleh admin untuk dukungan teknis.',
      'Kami tidak menjual atau membagikan data pribadi klien maupun daftar tamu kepada pihak ketiga.',
    ],
  },
  {
    title: '5. Portofolio & Testimoni',
    points: [
      'Undangan klien tidak akan ditampilkan di halaman portofolio utama tanpa persetujuan klien melalui pilihan izin di formulir onboarding atau Magic Edit.',
      'Klien dapat memilih untuk tetap privat, hanya menampilkan kartu portofolio tanpa tautan publik, atau menampilkan kartu beserta tautan undangan.',
      'Klien dapat meminta admin menonaktifkan tampilan portofolio sewaktu-waktu.',
    ],
  },
  {
    title: '6. Etika Penggunaan',
    points: [
      'Layanan InviteWithFlux diperuntukkan bagi acara resmi dan pribadi yang sah.',
      'Admin berhak mengunci atau menghapus tautan maupun kiriman buku tamu yang mengandung unsur penipuan, spam, atau konten yang melanggar hukum.',
    ],
  },
];

export default function KetentuanPage() {
  const waNumber = (process.env.NEXT_PUBLIC_ADMIN_WHATSAPP || '6283168283392').replace(/\D/g, '');
  const waHref = `https://wa.me/${waNumber}?text=${encodeURIComponent(
    'Halo Admin InviteWithFlux, saya ingin bertanya mengenai syarat & ketentuan layanan.'
  )}`;

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#0E0D0B] flex flex-col">
      <header className="sticky top-0 z-30 h-16 px-5 sm:px-8 bg-[#0E0D0B]/95 backdrop-blur-md border-b border-white/10 text-[#FAF6EE]">
        <div className="max-w-4xl mx-auto h-full flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 font-serif text-lg font-semibold whitespace-nowrap">
            <FluxMonogram size={28} dark />
            <span>
              Flux<span className="italic text-[#D4AF37]">Wedding</span>
            </span>
          </Link>
          <Link
            href="/"
            className="text-xs font-semibold text-[#D4AF37] hover:text-[#F2D58A] transition-colors whitespace-nowrap"
          >
            ← Beranda
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <p className="text-[11px] font-bold uppercase tracking-[0.26em] text-[#8A6619] mb-2.5">
          Informasi Layanan
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#0E0D0B] leading-tight mb-4">
          Syarat, Ketentuan &amp; Privasi
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed max-w-2xl mb-10">
          Ringkasan aturan layanan yang transparan agar klien, tamu, dan mitra vendor merasa aman saat menggunakan InviteWithFlux.
        </p>

        <div className="space-y-4">
          {SECTIONS.map((sec) => (
            <section
              key={sec.title}
              className="bg-white border border-slate-200/90 rounded-2xl p-5 sm:p-6 shadow-xs"
            >
              <h2 className="font-serif text-lg font-semibold text-[#0E0D0B] mb-3">
                {sec.title}
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 leading-relaxed list-disc pl-5">
                {sec.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <div className="mt-10 p-6 sm:p-7 rounded-3xl bg-[#0E0D0B] text-[#FAF6EE] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="font-serif text-xl font-semibold">Ada pertanyaan lain?</h2>
            <p className="text-xs sm:text-sm text-[#CFC7B9] mt-1">
              Tim InviteWithFlux siap membantu menjelaskan detail layanan sebelum Anda memesan.
            </p>
          </div>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl bg-[#D4AF37] hover:bg-[#E2C25E] text-[#0E0D0B] text-xs font-bold uppercase tracking-wider text-center whitespace-nowrap transition-colors shrink-0"
          >
            Hubungi WhatsApp
          </a>
        </div>
      </main>

      <footer className="bg-white py-8 px-6 text-center border-t border-slate-200/75 text-xs text-slate-400">
        © {new Date().getFullYear()} InviteWithFlux ·{' '}
        <Link href="/fitur" className="hover:text-[#0E0D0B] underline underline-offset-4">
          Detail Fitur
        </Link>{' '}
        ·{' '}
        <Link href="/" className="hover:text-[#0E0D0B] underline underline-offset-4">
          Beranda
        </Link>
      </footer>
    </div>
  );
}
