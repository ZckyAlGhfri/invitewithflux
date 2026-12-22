'use client';
import { useState } from 'react';

export function parsePreweddingVideo(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return null;
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  let parsed;
  try {
    parsed = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
  } catch {
    return null;
  }

  const host = parsed.hostname.toLowerCase().replace(/^www\./, '').replace(/^m\./, '');
  const path = parsed.pathname;

  // YouTube Shorts
  if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const shortsMatch = path.match(/^\/shorts\/([A-Za-z0-9_-]{11})/);
    if (shortsMatch) {
      return {
        platform: 'youtube-shorts',
        id: shortsMatch[1],
        isVertical: true,
        url: `https://www.youtube.com/shorts/${shortsMatch[1]}`,
        thumbnail: `https://i.ytimg.com/vi/${shortsMatch[1]}/hqdefault.jpg`,
      };
    }

    const embedMatch = path.match(/^\/embed\/([A-Za-z0-9_-]{11})/);
    if (embedMatch) {
      return {
        platform: 'youtube',
        id: embedMatch[1],
        isVertical: false,
        url: `https://www.youtube.com/watch?v=${embedMatch[1]}`,
        thumbnail: `https://i.ytimg.com/vi/${embedMatch[1]}/hqdefault.jpg`,
      };
    }

    const vParam = parsed.searchParams.get('v');
    if (vParam && /^[A-Za-z0-9_-]{11}$/.test(vParam)) {
      return {
        platform: 'youtube',
        id: vParam,
        isVertical: false,
        url: `https://www.youtube.com/watch?v=${vParam}`,
        thumbnail: `https://i.ytimg.com/vi/${vParam}/hqdefault.jpg`,
      };
    }
  }

  // youtu.be short URL
  if (host === 'youtu.be') {
    const id = path.replace('/', '').slice(0, 11);
    if (/^[A-Za-z0-9_-]{11}$/.test(id)) {
      return {
        platform: 'youtube',
        id,
        isVertical: false,
        url: `https://www.youtube.com/watch?v=${id}`,
        thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      };
    }
  }

  // TikTok
  if (host === 'tiktok.com' || host === 'vm.tiktok.com' || host === 'vt.tiktok.com') {
    return {
      platform: 'tiktok',
      id: null,
      isVertical: true,
      url: parsed.toString(),
      thumbnail: null,
    };
  }

  // Instagram Reels / Post / TV
  if (host === 'instagram.com' && /^\/(reel|reels|p|tv)\//.test(path)) {
    return {
      platform: 'instagram',
      id: null,
      isVertical: true,
      url: parsed.toString(),
      thumbnail: null,
    };
  }

  return null;
}

export default function VideoEmbed({
  url,
  coverImage = '',
  variant = 'dark',
  frameClass = '',
  title = 'Video Pre-Wedding',
}) {
  const [playing, setPlaying] = useState(false);
  const [thumbError, setThumbError] = useState(false);

  const info = parsePreweddingVideo(url);
  if (!info) return null;

  const isDark = variant === 'dark';

  // YouTube & YouTube Shorts: Lite Facade -> Full Iframe (avoids Chromium transform/hitbox bug & speeds up page load)
  if (info.platform === 'youtube' || info.platform === 'youtube-shorts') {
    const containerClass = info.isVertical
      ? 'relative w-full max-w-[290px] mx-auto aspect-[9/16] rounded-xl overflow-hidden bg-black'
      : 'relative w-full aspect-video rounded-xl overflow-hidden bg-black';

    return (
      <div className={frameClass || (isDark ? 'p-2 rounded-2xl border border-white/10 bg-white/[0.03]' : 'p-2 rounded-2xl border border-stone-200 bg-white shadow-sm')}>
        <div className={containerClass}>
          {playing ? (
            <iframe
              className="block w-full h-full border-0"
              style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
              src={`https://www.youtube-nocookie.com/embed/${info.id}?autoplay=1&rel=0&playsinline=1`}
              title={title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={`Putar ${title}`}
              className="group relative block w-full h-full cursor-pointer text-left"
            >
              {!thumbError && info.thumbnail ? (
                <img
                  src={info.thumbnail}
                  alt={title}
                  onError={() => setThumbError(true)}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : coverImage ? (
                <img
                  src={coverImage}
                  alt={title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-neutral-800 via-neutral-900 to-black" />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/20 transition-opacity group-hover:from-black/65" />

              {/* Play button */}
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-white/95 text-[#0E0D0B] shadow-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110 pl-1">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M8 5.14v14l11-7-11-7Z" />
                  </svg>
                </span>
              </span>

              {/* Subtle bottom label */}
              <span className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between gap-2 text-white/90 text-[11px] font-medium">
                <span className="truncate">{title}</span>
                <span className="shrink-0 uppercase tracking-[0.16em] text-[10px] text-white/75">
                  {info.isVertical ? 'Shorts' : 'YouTube'}
                </span>
              </span>
            </button>
          )}
        </div>
      </div>
    );
  }

  // TikTok & Instagram Reels: Elegant Poster Card opening native app (no broken in-app iframe / login wall)
  const isInstagram = info.platform === 'instagram';
  const platformName = isInstagram ? 'Instagram Reels' : 'TikTok';
  const accentGrad = isInstagram
    ? 'from-[#F58529] via-[#DD2A7B] to-[#8134AF]'
    : 'from-[#00F2EA] via-[#111111] to-[#FF0050]';

  return (
    <div className={frameClass || (isDark ? 'p-2 rounded-2xl border border-white/10 bg-white/[0.03]' : 'p-2 rounded-2xl border border-stone-200 bg-white shadow-sm')}>
      <a
        href={info.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`group relative block w-full max-w-[300px] mx-auto aspect-[9/16] max-h-[420px] rounded-xl overflow-hidden ${
          isDark ? 'bg-[#141210]' : 'bg-[#1A1816]'
        }`}
      >
        {coverImage ? (
          <img
            src={coverImage}
            alt={title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-75"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${accentGrad} opacity-35`} />
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/35" />

        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white">
          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${accentGrad} p-[1.5px] shadow-xl mb-4 transition-transform duration-300 group-hover:scale-105`}>
            <div className="w-full h-full rounded-[14px] bg-[#0E0D0B]/90 flex items-center justify-center">
              {isInstagram ? (
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              ) : (
                <svg className="w-6 h-6 text-white" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
                </svg>
              )}
            </div>
          </div>

          <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-white/75 mb-1.5">
            {platformName}
          </p>
          <p className="font-serif text-lg text-white leading-snug mb-5">
            {title}
          </p>
          <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-[#0E0D0B] text-[10px] font-bold uppercase tracking-[0.18em] shadow-lg transition-transform duration-300 group-hover:scale-105">
            Tonton di {isInstagram ? 'Instagram' : 'TikTok'}
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M7 17 17 7M7 7h10v10" />
            </svg>
          </span>
        </div>
      </a>
    </div>
  );
}
