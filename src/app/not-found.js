import Link from 'next/link';
import FluxMonogram from '@/components/BrandMark';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0B0A08] text-[#FAF6EE] flex flex-col items-center justify-center px-6 py-16 text-center relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] max-w-2xl h-[400px] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.14)_0%,transparent_70%)] blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-md mx-auto flex flex-col items-center">
        <FluxMonogram size={52} dark className="mb-7" />
        <p className="text-xs font-medium tracking-[0.28em] uppercase text-[#D4AF37] mb-3">
          Halaman 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-serif mb-4 [text-wrap:balance]">
          Undangan Tidak Ditemukan
        </h1>
        <p className="text-sm text-[#B5AD9E] leading-relaxed mb-8">
          Tautan yang Anda buka mungkin salah ketik, sudah berubah, atau undangan telah berakhir masa aktifnya.
        </p>
        <Link
          href="/"
          className="px-7 py-3.5 rounded-xl bg-[#D4AF37] text-[#0E0D0B] text-xs font-semibold tracking-[0.14em] uppercase hover:bg-[#E2C25E] transition-colors whitespace-nowrap"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
