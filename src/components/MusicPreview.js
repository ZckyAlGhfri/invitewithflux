'use client';
import { useState, useRef, useEffect } from 'react';

export default function MusicPreview({ url }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  // Jika URL berubah (user memilih lagu lain), hentikan lagu sebelumnya
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.pause();
      setIsPlaying(false);
      audioRef.current.load();
    }
  }, [url]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Jika tidak ada URL atau custom, jangan tampilkan preview
  if (!url || url === 'custom') return null;

  return (
    <div className="flex items-center gap-4 mt-4 p-4 bg-[#FAF4E6] rounded-2xl border border-[#D4AF37]/35 transition-colors">
      <audio ref={audioRef} src={url} onEnded={() => setIsPlaying(false)} />
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Jeda lagu' : 'Putar lagu'}
        className="w-11 h-11 rounded-full bg-[#0E0D0B] text-[#E5C675] flex items-center justify-center shadow-sm hover:bg-[#B5892E] hover:text-white transition-colors shrink-0 cursor-pointer"
      >
        {isPlaying ? (
          <svg className="w-4.5 h-4.5" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
        ) : (
          <svg className="w-4.5 h-4.5 ml-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
        )}
      </button>
      <div>
        <p className="text-[11px] text-[#8A6619] font-semibold tracking-wide mb-0.5">Pratinjau Audio</p>
        <p className="text-sm text-[#0E0D0B] font-medium">
          {isPlaying ? 'Sedang Memutar...' : 'Dengarkan Lagu Pengiring'}
        </p>
      </div>
    </div>
  );
}