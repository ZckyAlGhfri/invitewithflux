'use client';

import { useEffect, useRef, useState } from 'react';
import { getGreetingPreset, getTierConfig } from '@/lib/tierConfig';
import {
  CoupleAvatarVisual,
  isCoupleNoPhoto,
  isGalleryHidden,
  resolvePhotoPolicy,
} from '@/components/NoPhotoVisuals';
import VideoEmbed from '@/components/VideoEmbed';
import GiftBankCarousel from '@/components/GiftBankCarousel';
import GiftQrisExperience from '@/components/GiftQrisExperience';
import { getScenicConfig, resolveScenicHeroAssets } from '../scenic/themeRegistry';
import {
  PAVILION_ASSETS,
  PavilionBotanicalCard,
  PavilionGarlandDivider,
  ScenicStageReveal,
  ScenicTextReveal,
} from './PavilionPrimitives';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

/**
 * Lazy gallery frame that defers image fetch until within 420px of viewport.
 * Uses rectangular botanical herbarium framing (never arch).
 */
function PavilionLazyGalleryPhoto({ item, idx, isWide, variant, palette }) {
  const hostRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (shouldLoad) return undefined;
    const el = hostRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      { rootMargin: '420px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoad]);

  const offsetClass = isWide
    ? 'col-span-2'
    : idx % 3 === 1
    ? 'mt-5 sm:mt-8'
    : '';

  return (
    <ScenicStageReveal
      variant={variant}
      delay={Math.min(idx * 0.06, 0.18)}
      duration={2.2}
      className={offsetClass}
    >
      <div
        ref={hostRef}
        className={`relative ${
          isWide ? 'aspect-[16/10]' : 'aspect-[4/5]'
        } w-full rounded-2xl border-2 p-1.5 ${palette.borderStrong} ${palette.card} shadow-md`}
      >
        <div className="w-full h-full rounded-xl overflow-hidden bg-black/10">
          {shouldLoad ? (
            <img
              src={item.image_url}
              alt={`Galeri ${idx + 1}`}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              draggable="false"
            />
          ) : (
            <div className="w-full h-full opacity-35" aria-hidden="true" />
          )}
        </div>
      </div>
    </ScenicStageReveal>
  );
}

/**
 * Pavilion Couple Section:
 * Asymmetric staggered botanical specimen cards (left-aligned editorial header + diagonal stepped cards).
 */
export function PavilionCoupleSection({ data, colorVariant }) {
  if (!data) return null;
  const p = getScenicConfig('pavilion').getPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const photoPolicy = resolvePhotoPolicy(data);
  const noPhoto = isCoupleNoPhoto(data);
  const avatarStyle = photoPolicy.avatarStyle;

  const wanita = {
    namaPanggilan: data.nama_wanita || 'Mempelai Wanita',
    namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita',
    ayah: data.nama_ayah_wanita || 'Nama Ayah',
    ibu: data.nama_ibu_wanita || 'Nama Ibu',
    rawFoto: data.foto_wanita || '',
  };
  const pria = {
    namaPanggilan: data.nama_pria || 'Mempelai Pria',
    namaLengkap: data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria',
    ayah: data.nama_ayah_pria || 'Nama Ayah',
    ibu: data.nama_ibu_pria || 'Nama Ibu',
    rawFoto: data.foto_pria || '',
  };

  const renderBotanicalPortrait = (person, gender) => {
    const showAvatar = noPhoto || !person.rawFoto;
    return (
      <div
        className={`w-36 h-48 sm:w-44 sm:h-56 shrink-0 rounded-2xl border-2 p-1 shadow-md ${p.borderStrong} ${p.card}`}
      >
        <div className={`w-full h-full rounded-xl overflow-hidden border ${p.bandBorder}`}>
          {showAvatar ? (
            <CoupleAvatarVisual
              gender={gender}
              avatarStyle={avatarStyle}
              coupleMode={photoPolicy.couple}
              personName={person.namaPanggilan}
              theme="pavilion"
              colorVariant={colorVariant}
            />
          ) : (
            <img
              src={person.rawFoto}
              alt={person.namaPanggilan}
              loading="lazy"
              decoding="async"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
              draggable="false"
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <>
      <PavilionGarlandDivider palette={p} />
      <section id="couple" className={`relative w-full py-14 sm:py-24 overflow-hidden ${p.band}`}>
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10">
          {/* Editorial asymmetric section header */}
          <ScenicTextReveal duration={0.68} className="max-w-xl mb-10 sm:mb-14 text-left">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
              <p className={`text-[10px] font-bold uppercase tracking-[0.36em] ${p.bandAccent}`}>
                Mempelai
              </p>
            </div>
            <h2 className={`text-3xl sm:text-5xl font-serif mb-3 ${p.bandInk}`}>{preset.greeting}</h2>
            <p className={`text-xs sm:text-sm leading-relaxed ${p.bandMuted}`}>
              Dengan memohon rahmat dan ridho-Nya, kami bermaksud menyelenggarakan pernikahan putra-putri kami:
            </p>
          </ScenicTextReveal>

          {/* True staggered alternating left / right botanical cards (~85% width) */}
          <div className="space-y-6 sm:space-y-8">
            {/* Bride card — ~85% aligned left */}
            <div className="w-[86%] sm:w-[85%] mr-auto">
              <PavilionBotanicalCard
                palette={p}
                frameVariant="left"
                frameDuration={2.25}
                corners="tl-br"
                cornerSizeClass="w-28 sm:w-36"
                tone="band"
                innerClassName="pt-12 pb-14 px-6 sm:pt-12 sm:pb-14 sm:px-11"
              >
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
                  {renderBotanicalPortrait(wanita, 'wanita')}
                  <ScenicTextReveal duration={0.68} delay={0.04} className="flex-1 sm:pt-2">
                    <p className={`text-[10px] font-bold uppercase tracking-[0.32em] mb-1.5 ${p.bandAccent}`}>
                      Mempelai Wanita
                    </p>
                    <h3 className={`text-3xl sm:text-4xl font-serif mb-1 ${p.bandInk}`}>{wanita.namaPanggilan}</h3>
                    <p className={`text-xs sm:text-sm font-medium mb-3 ${p.bandInk} opacity-90`}>{wanita.namaLengkap}</p>
                    <div className="w-10 h-px mx-auto sm:mx-0 mb-3 opacity-65" style={{ backgroundColor: p.stroke }} />
                    <p className={`text-xs sm:text-sm leading-relaxed ${p.bandMuted}`}>
                      Putri dari Bapak {wanita.ayah} &amp; Ibu {wanita.ibu}
                    </p>
                  </ScenicTextReveal>
                </div>
              </PavilionBotanicalCard>
            </div>

            {/* Subtle ampersand bridge */}
            <div className="flex items-center justify-center gap-4 py-1 select-none" aria-hidden="true">
              <span className="h-px w-12 opacity-45" style={{ backgroundColor: p.stroke }} />
              <span className={`text-4xl sm:text-5xl font-serif italic ${p.bandAccent}`}>&amp;</span>
              <span className="h-px w-12 opacity-45" style={{ backgroundColor: p.stroke }} />
            </div>

            {/* Groom card — ~85% aligned right */}
            <div className="w-[86%] sm:w-[85%] ml-auto">
              <PavilionBotanicalCard
                palette={p}
                frameVariant="right"
                frameDelay={0.08}
                frameDuration={2.25}
                corners="tr-bl"
                cornerSizeClass="w-28 sm:w-36"
                tone="band"
                innerClassName="pt-12 pb-14 px-6 sm:pt-12 sm:pb-14 sm:px-11"
              >
                <div className="flex flex-col sm:flex-row-reverse items-center sm:items-start gap-6 text-center sm:text-right">
                  {renderBotanicalPortrait(pria, 'pria')}
                  <ScenicTextReveal duration={0.68} delay={0.06} className="flex-1 sm:pt-2">
                    <p className={`text-[10px] font-bold uppercase tracking-[0.32em] mb-1.5 ${p.bandAccent}`}>
                      Mempelai Pria
                    </p>
                    <h3 className={`text-3xl sm:text-4xl font-serif mb-1 ${p.bandInk}`}>{pria.namaPanggilan}</h3>
                    <p className={`text-xs sm:text-sm font-medium mb-3 ${p.bandInk} opacity-90`}>{pria.namaLengkap}</p>
                    <div className="w-10 h-px mx-auto sm:ml-auto sm:mr-0 mb-3 opacity-65" style={{ backgroundColor: p.stroke }} />
                    <p className={`text-xs sm:text-sm leading-relaxed ${p.bandMuted}`}>
                      Putra dari Bapak {pria.ayah} &amp; Ibu {pria.ibu}
                    </p>
                  </ScenicTextReveal>
                </div>
              </PavilionBotanicalCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * Pavilion Event Section:
 * Rectangular botanical countdown + staggered asymmetric Akad & Resepsi botanical cards.
 */
export function PavilionEventSection({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const p = getScenicConfig('pavilion').getPalette(colorVariant);
  const tierCfg = getTierConfig(data.tier);

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('id-ID', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
  };

  let parsedRules = [];
  try {
    parsedRules = data.house_rules
      ? typeof data.house_rules === 'string'
        ? JSON.parse(data.house_rules)
        : data.house_rules
      : [];
  } catch {
    parsedRules = [];
  }
  const rules = parsedRules.slice(0, tierCfg.maxHouseRules || 0);

  const generateGCalLink = (title, date, time, location) => {
    if (!date || !time) return '#';
    try {
      const timeMatch = String(time).match(/(\d{1,2})[:.](\d{2})/);
      const timeOnly = timeMatch ? `${timeMatch[1].padStart(2, '0')}:${timeMatch[2]}` : '08:00';
      const dateOnly = String(date).includes('T') ? String(date).split('T')[0] : String(date);
      const startDt = new Date(`${dateOnly}T${timeOnly}:00+07:00`);
      const endDt = new Date(startDt.getTime() + 2 * 60 * 60 * 1000);
      const formatDt = (dt) => dt.toISOString().replace(/-|:|\.\d+/g, '');
      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
        title
      )}&dates=${formatDt(startDt)}/${formatDt(endDt)}&location=${encodeURIComponent(location || '')}`;
    } catch {
      return '#';
    }
  };

  const events = [
    {
      label: 'Prosesi Suci · I',
      title: 'Akad / Pemberkatan',
      date: data.tanggal_akad,
      time: data.waktu_akad,
      loc: data.tempat_akad,
      link: data.map_link_akad,
      align: 'left',
      wrapClass: 'w-[86%] sm:w-[85%] mr-auto',
      corners: 'tr-bl',
      frameVariant: 'left',
      innerClass: 'pt-10 pb-14 pl-7 pr-14 sm:pt-11 sm:pb-16 sm:pl-11 sm:pr-20 flex flex-col text-left',
    },
    {
      label: 'Jamuan Kehormatan · II',
      title: 'Resepsi Pernikahan',
      date: data.tanggal_resepsi,
      time: data.waktu_resepsi,
      loc: data.tempat_resepsi,
      link: data.map_link_resepsi,
      align: 'right',
      wrapClass: 'w-[86%] sm:w-[85%] ml-auto',
      corners: 'tl-br',
      frameVariant: 'right',
      innerClass: 'pt-10 pb-14 pr-7 pl-14 sm:pt-11 sm:pb-16 sm:pr-11 sm:pl-20 flex flex-col text-right',
    },
  ];

  return (
    <>
      <PavilionGarlandDivider palette={p} />
      <section id="event" className={`relative w-full py-14 sm:py-24 overflow-hidden ${p.canvas}`}>
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
            <ScenicTextReveal duration={0.68} className="text-left">
              <div className="flex items-center gap-3 mb-2">
                <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
                <p className={`text-[10px] font-bold uppercase tracking-[0.36em] ${p.accent}`}>
                  Menuju Hari Bahagia
                </p>
              </div>
              <h2 className={`text-3xl sm:text-5xl font-serif ${p.ink}`}>Rangkaian Acara</h2>
            </ScenicTextReveal>

            {timeLeft && (
              <div className="relative w-full md:w-auto md:min-w-[350px] text-center">
                <ScenicStageReveal
                  variant="bloom"
                  duration={2.2}
                  className="pointer-events-none absolute inset-0 grid grid-cols-4 gap-2 sm:gap-3"
                >
                  {['Hari', 'Jam', 'Menit', 'Detik'].map((lbl) => (
                    <div
                      key={lbl}
                      className={`rounded-xl border-2 shadow-sm ${p.borderStrong} ${p.card}`}
                    />
                  ))}
                </ScenicStageReveal>
                <ScenicTextReveal duration={0.66} className="relative z-10 grid grid-cols-4 gap-2 sm:gap-3">
                  {[
                    { label: 'Hari', value: timeLeft.days },
                    { label: 'Jam', value: timeLeft.hours },
                    { label: 'Menit', value: timeLeft.minutes },
                    { label: 'Detik', value: timeLeft.seconds },
                  ].map((item) => (
                    <div key={item.label} className="py-3 px-1.5">
                      <span className={`block text-2xl sm:text-3xl font-serif tabular-nums leading-tight ${p.ink}`}>
                        {String(item.value || 0).padStart(2, '0')}
                      </span>
                      <span className={`block text-[9px] font-semibold uppercase tracking-[0.18em] mt-1 ${p.accent}`}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </ScenicTextReveal>
              </div>
            )}
          </div>

          {/* True alternating left / right ~85% width Event cards */}
          <div className="space-y-8 sm:space-y-10">
            {events.map((ev, idx) => (
              <div key={ev.title} className={ev.wrapClass}>
                <PavilionBotanicalCard
                  palette={p}
                  frameVariant={ev.frameVariant}
                  frameDelay={idx * 0.08}
                  frameDuration={2.25}
                  corners={ev.corners}
                  cornerSizeClass="w-28 sm:w-36"
                  innerClassName={ev.innerClass}
                >
                  <ScenicTextReveal duration={0.68} delay={0.04} className="flex flex-col flex-1">
                    <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-2 ${p.accent}`}>{ev.label}</p>
                    <h3 className={`text-2xl sm:text-3xl font-serif mb-3 ${p.ink}`}>{ev.title}</h3>
                    <p className={`text-xs font-semibold uppercase tracking-[0.18em] mb-1 ${p.accent}`}>
                      {formatDate(ev.date)}
                    </p>
                    <p className={`text-sm mb-4 ${p.ink}`}>Pukul {ev.time || '-'} WIB</p>
                    <div
                      className={`w-12 h-px mb-4 opacity-70 ${ev.align === 'right' ? 'ml-auto' : ''}`}
                      style={{ backgroundColor: p.stroke }}
                    />
                    <p className={`text-xs sm:text-sm leading-relaxed mb-7 ${p.muted}`}>{ev.loc}</p>

                    <div
                      className={`mt-auto flex flex-col sm:flex-row gap-2.5 ${
                        ev.align === 'right' ? 'sm:justify-end' : ''
                      }`}
                    >
                      {ev.link && (
                        <a
                          href={ev.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`sm:min-w-[175px] min-h-[44px] py-3 px-5 rounded-xl flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.2em] transition-colors whitespace-nowrap ${p.btn}`}
                        >
                          Buka Google Maps
                        </a>
                      )}
                      {tierCfg.allowSaveCalendar && (
                        <a
                          href={generateGCalLink(
                            `${ev.title} ${data.nama_wanita} & ${data.nama_pria}`,
                            ev.date,
                            ev.time,
                            ev.loc
                          )}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`sm:min-w-[175px] min-h-[44px] py-3 px-5 rounded-xl border flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.2em] transition-colors whitespace-nowrap ${p.btnOutline}`}
                        >
                          Simpan Kalender
                        </a>
                      )}
                    </div>
                  </ScenicTextReveal>
                </PavilionBotanicalCard>
              </div>
            ))}
          </div>

          {tierCfg.allowHouseRules && rules.length > 0 && (
            <div className={`mt-14 pt-10 border-t ${p.border}`}>
              <ScenicTextReveal duration={0.68} className="text-left mb-7">
                <p className={`text-[10px] font-bold uppercase tracking-[0.34em] mb-1.5 ${p.accent}`}>Adab &amp; Etiket</p>
                <h3 className={`text-2xl sm:text-3xl font-serif ${p.ink}`}>Tata Tertib Acara</h3>
              </ScenicTextReveal>
              <ScenicTextReveal duration={0.72}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
                  {rules.map((rule, idx) => (
                    <div key={idx} className={`p-5 ${p.card} border ${p.borderStrong} rounded-2xl shadow-sm`}>
                      <span className={`block text-[10px] font-bold tracking-[0.25em] mb-1.5 ${p.accent}`}>
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <p className={`text-xs sm:text-sm leading-relaxed ${p.muted}`}>{rule.text}</p>
                    </div>
                  ))}
                </div>
              </ScenicTextReveal>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/**
 * Pavilion Love Story Section:
 * Alternating staggered editorial botanical chapter cards with corner florals.
 */
export function PavilionLoveStorySection({ data, colorVariant }) {
  if (!data || !data.love_story) return null;
  const tierCfg = getTierConfig(data.tier);
  if (!tierCfg.allowLoveStory) return null;

  let parsedStory = [];
  try {
    parsedStory = typeof data.love_story === 'string' ? JSON.parse(data.love_story) : data.love_story;
  } catch {
    parsedStory = [];
  }
  if (!Array.isArray(parsedStory) || parsedStory.length === 0) return null;
  const stories = parsedStory.slice(0, tierCfg.maxLoveStory || 99);
  const p = getScenicConfig('pavilion').getPalette(colorVariant);

  return (
    <>
      <PavilionGarlandDivider palette={p} />
      <section id="lovestory" className={`relative w-full py-14 sm:py-24 overflow-hidden ${p.band}`}>
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10">
          <ScenicTextReveal duration={0.68} className="mb-10 sm:mb-12 text-left">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
              <p className={`text-[10px] font-bold uppercase tracking-[0.36em] ${p.bandAccent}`}>
                Perjalanan Cinta
              </p>
            </div>
            <h2 className={`text-3xl sm:text-5xl font-serif ${p.bandInk}`}>Kisah Kami</h2>
          </ScenicTextReveal>

          <div className="space-y-6 sm:space-y-8">
            {stories.map((story, idx) => {
              const isEven = idx % 2 === 0;
              return (
                <div key={idx} className={`w-[88%] sm:w-[85%] ${isEven ? 'mr-auto' : 'ml-auto'}`}>
                  <PavilionBotanicalCard
                    palette={p}
                    frameVariant={isEven ? 'left' : 'right'}
                    frameDelay={Math.min(idx * 0.06, 0.16)}
                    frameDuration={2.2}
                    corners="none"
                    tone="band"
                    innerClassName="px-6 py-7 sm:px-9 sm:py-8 text-left"
                  >
                    <ScenicTextReveal duration={0.68} delay={0.04}>
                      <div className="flex items-center gap-3 mb-2">
                        <span className={`text-[10px] font-bold uppercase tracking-[0.26em] tabular-nums ${p.bandAccent}`}>
                          {String(idx + 1).padStart(2, '0')} · {story.year}
                        </span>
                        <span className="flex-1 h-px opacity-30" style={{ backgroundColor: p.stroke }} />
                      </div>
                      <h3 className={`text-xl sm:text-2xl font-serif mb-2 ${p.bandInk}`}>{story.title}</h3>
                      <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${p.bandMuted}`}>{story.text}</p>
                    </ScenicTextReveal>
                  </PavilionBotanicalCard>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * Pavilion Gallery Section:
 * Botanical specimen frames + asymmetric gallery grid (lazy IntersectionObserver loading preserved).
 */
export function PavilionGallerySection({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const p = getScenicConfig('pavilion').getPalette(colorVariant);

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <>
      <PavilionGarlandDivider palette={p} />
      <section id="gallery" className={`relative w-full py-14 sm:py-24 overflow-hidden ${p.canvas}`}>
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10">
          <ScenicTextReveal duration={0.68} className="mb-10 sm:mb-12 text-left">
            <div className="flex items-center gap-3 mb-2">
              <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
              <p className={`text-[10px] font-bold uppercase tracking-[0.36em] ${p.accent}`}>
                Dokumentasi
              </p>
            </div>
            <h2 className={`text-3xl sm:text-5xl font-serif ${p.ink}`}>Galeri Momen</h2>
          </ScenicTextReveal>

          {hasVideo && (
            <div className="mb-12 md:mr-10">
              <PavilionBotanicalCard
                palette={p}
                frameVariant="rise"
                frameDuration={2.25}
                corners="tl-br"
                cornerSizeClass="w-28 sm:w-36"
                innerClassName="p-3 sm:p-5"
              >
                <VideoEmbed
                  url={videoUrl}
                  coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
                  variant={p.isDark ? 'dark' : 'light'}
                  frameClass="w-full rounded-xl overflow-hidden"
                />
              </PavilionBotanicalCard>
            </div>
          )}

          {hasPhotos && (
            <div className="grid grid-cols-2 gap-4 sm:gap-7 items-start">
              {sortedGalleries.map((item, idx) => {
                const isWide =
                  idx % 3 === 2 ||
                  (idx === sortedGalleries.length - 1 && idx % 3 === 0);
                const variant = isWide ? 'bloom' : idx % 3 === 0 ? 'left' : 'right';
                return (
                  <PavilionLazyGalleryPhoto
                    key={item.id || idx}
                    item={item}
                    idx={idx}
                    isWide={isWide}
                    variant={variant}
                    palette={p}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/**
 * Pavilion Gift Section:
 * Asymmetric 2-column botanical card layout keeping shared Bank / QRIS / Physical gift logic.
 */
export function PavilionGiftSection({ data, colorVariant }) {
  const [copiedId, setCopiedId] = useState(null);
  const [activeTab, setActiveTab] = useState('bank');
  if (!data) return null;

  const tierCfg = getTierConfig(data.tier);
  if (!tierCfg.allowDigitalGift && !tierCfg.allowPhysicalGift && !tierCfg.allowQris) return null;

  const validBanks = tierCfg.allowDigitalGift
    ? (data.bank_accounts?.filter((b) => b.bank_name?.trim() && b.account_number?.trim()) || []).slice(
        0,
        tierCfg.maxBankAccounts || 1
      )
    : [];
  const hasQris = tierCfg.allowQris && Boolean(data.qris_url && String(data.qris_url).trim());
  const hasPhysicalAddress =
    tierCfg.allowPhysicalGift && Boolean(data.alamat_kado_fisik && data.alamat_kado_fisik.trim());
  const hasPhysicalMap = hasPhysicalAddress && isValidMapUrl(data.map_link_kado_fisik);

  if (validBanks.length === 0 && !hasQris && !hasPhysicalAddress) return null;

  const methods = [
    ...(validBanks.length > 0 ? [{ id: 'bank', label: 'Transfer' }] : []),
    ...(hasQris ? [{ id: 'qris', label: 'QRIS' }] : []),
    ...(hasPhysicalAddress ? [{ id: 'physical', label: 'Kado Fisik' }] : []),
  ];
  const currentTab = methods.some((m) => m.id === activeTab) ? activeTab : methods[0].id;

  const handleCopy = (value, id) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const p = getScenicConfig('pavilion').getPalette(colorVariant);
  const innerCardTone = p.isBandDark ? 'bg-black/20' : 'bg-white';

  return (
    <>
      <PavilionGarlandDivider palette={p} />
      <section id="gift" className={`relative w-full py-14 sm:py-24 overflow-hidden ${p.band}`}>
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 text-left">
              <ScenicTextReveal duration={0.68}>
                <div className="flex items-center gap-3 mb-2">
                  <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
                  <p className={`text-[10px] font-bold uppercase tracking-[0.36em] ${p.bandAccent}`}>
                    Doa &amp; Tanda Kasih
                  </p>
                </div>
                <h2 className={`text-3xl sm:text-5xl font-serif mb-4 ${p.bandInk}`}>Wedding Gift</h2>
                <p className={`text-xs sm:text-sm leading-relaxed mb-6 ${p.bandMuted}`}>
                  Kehadiran dan doa restu Anda merupakan karunia terindah. Apabila berkenan memberikan tanda kasih, dapat disalurkan melalui opsi di samping ini.
                </p>

                {methods.length > 1 && (
                  <div className="flex flex-wrap gap-2">
                    {methods.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setActiveTab(m.id)}
                        className={`min-h-[42px] px-5 py-2 rounded-xl border text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${
                          currentTab === m.id ? `${p.btn} border-transparent` : `${p.card} ${p.borderStrong} ${p.muted}`
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                )}
              </ScenicTextReveal>
            </div>

            <div className="md:col-span-7">
              <PavilionBotanicalCard
                palette={p}
                frameVariant="right"
                frameDuration={2.25}
                corners="tr-bl"
                cornerSizeClass="w-28 sm:w-36"
                tone="band"
                innerClassName="pt-12 pb-14 px-6 sm:px-10 text-center"
              >
                <ScenicTextReveal duration={0.68}>
                  {currentTab === 'bank' && validBanks.length > 0 && (
                    <GiftBankCarousel
                      banks={validBanks}
                      copiedId={copiedId}
                      onCopy={handleCopy}
                      cardClass={`${innerCardTone} border ${p.border} shadow-sm`}
                      accentClass={p.accent}
                      numberClass={p.ink}
                      mutedClass={p.muted}
                      metaClass={p.muted}
                      btnClass={p.btn}
                      arrowClass={p.btnOutline}
                      dotActiveClass={p.dotActive}
                      dotInactiveClass="bg-current opacity-25"
                      roundedCard="rounded-xl"
                      roundedBtn="rounded-xl"
                    />
                  )}

                  {currentTab === 'qris' && hasQris && (
                    <GiftQrisExperience
                      data={data}
                      theme="pavilion"
                      containerClass={`${innerCardTone} border ${p.border} rounded-xl p-6 max-w-md mx-auto shadow-sm`}
                      accentClass={p.accent}
                      mutedClass={p.muted}
                      btnClass={p.btn}
                      btnOutlineClass={p.btnOutline}
                    />
                  )}

                  {currentTab === 'physical' && hasPhysicalAddress && (
                    <div className={`${innerCardTone} border ${p.border} rounded-xl p-6 max-w-md mx-auto shadow-sm text-left space-y-4`}>
                      <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${p.accent}`}>Kirim Kado Fisik</p>
                      <p className={`text-xs sm:text-sm leading-relaxed ${p.muted}`}>{data.alamat_kado_fisik}</p>
                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <button
                          type="button"
                          onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                          className={`flex-1 min-h-[44px] px-5 py-3 rounded-xl text-[10px] font-bold uppercase tracking-[0.2em] cursor-pointer whitespace-nowrap ${p.btn}`}
                        >
                          {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
                        </button>
                        {hasPhysicalMap && (
                          <a
                            href={data.map_link_kado_fisik}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`flex-1 min-h-[44px] px-5 py-3 rounded-xl border text-[10px] font-bold uppercase tracking-[0.2em] flex items-center justify-center whitespace-nowrap ${p.btnOutline}`}
                          >
                            Buka Maps
                          </a>
                        )}
                      </div>
                    </div>
                  )}
                </ScenicTextReveal>
              </PavilionBotanicalCard>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * Pavilion Closing Section:
 * Botanical specimen closing card layered over the existing glasshouse landmark.
 */
export function PavilionClosingSection({ data, colorVariant }) {
  if (!data) return null;
  const cfg = getScenicConfig('pavilion');
  const p = cfg.getPalette(colorVariant);
  const resolvedAssets = resolveScenicHeroAssets('pavilion', p);
  const defaultClosing =
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kami.';
  const message = data.pesan_penutup || data.quote_penutup || defaultClosing;

  return (
    <>
      <PavilionGarlandDivider palette={p} />
      <section
        className={`relative w-full overflow-hidden pt-14 sm:pt-24 pb-44 sm:pb-60 px-5 sm:px-10 ${p.ink}`}
        style={{ background: p.closingGradient }}
      >
        <div className="relative z-10 max-w-4xl mx-auto">
          <div className="w-full max-w-2xl mx-auto">
            <PavilionBotanicalCard
              palette={p}
              frameVariant="rise"
              frameDuration={2.25}
              corners="tr-bl"
              cornerSizeClass="w-24 sm:w-32"
              innerClassName="pt-14 pb-16 px-12 sm:pt-16 sm:pb-20 sm:px-20 text-center"
            >
              <ScenicTextReveal duration={0.68}>
                <div className="flex items-center justify-center gap-3 mb-4">
                  <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
                  <p className={`text-[10px] font-bold uppercase tracking-[0.36em] ${p.accent}`}>
                    Terima Kasih
                  </p>
                  <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
                </div>
                <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${p.muted}`}>
                  {message}
                </p>
              </ScenicTextReveal>
            </PavilionBotanicalCard>
          </div>

          {/* Floral wreath framing couple names in closing */}
          <div className="mt-10 sm:mt-14 flex justify-center">
            <div className="relative w-[280px] sm:w-[348px] max-w-[86vw] flex items-center justify-center">
              <ScenicStageReveal variant="bloom" duration={2.25} className="w-full">
                <img
                  src={PAVILION_ASSETS.wreath}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain"
                  draggable="false"
                />
              </ScenicStageReveal>

              <ScenicTextReveal
                duration={0.68}
                className="absolute inset-0 flex flex-col items-center justify-center px-11 sm:px-14 text-center"
              >
                <div
                  className="pointer-events-none absolute inset-6 rounded-full"
                  style={{
                    background: `radial-gradient(circle, ${p.canvasHex}d8 0%, ${p.canvasHex}88 54%, transparent 80%)`,
                  }}
                  aria-hidden="true"
                />
                <div className="relative z-10 flex flex-col items-center">
                  <p
                    className={`text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.24em] mb-2 ${p.accent}`}
                    style={{ textShadow: p.heroTitleShadow }}
                  >
                    Kami yang berbahagia,
                  </p>
                  <p
                    className={`text-2xl sm:text-4xl font-serif italic leading-[1.1] ${p.ink}`}
                    style={{ textShadow: p.heroTitleShadow }}
                  >
                    <span className="block">{data.nama_wanita}</span>
                    <span className={`block not-italic my-0.5 text-lg sm:text-2xl ${p.accent}`}>
                      &amp;
                    </span>
                    <span className="block">{data.nama_pria}</span>
                  </p>
                </div>
              </ScenicTextReveal>
            </div>
          </div>
        </div>

        {resolvedAssets.horizon && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[4]" aria-hidden="true">
            <img
              src={resolvedAssets.horizon}
              alt=""
              loading="lazy"
              decoding="async"
              className={`w-full h-36 sm:h-48 object-cover object-bottom ${cfg.closingHorizonOpacity}`}
              draggable="false"
            />
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] flex justify-center px-4" aria-hidden="true">
          <img
            src={resolvedAssets.focal}
            alt=""
            loading="lazy"
            decoding="async"
            className={cfg.closingFocalClass}
            draggable="false"
          />
        </div>
      </section>
    </>
  );
}

/**
 * Pavilion Floating Navigation Dock (pure CSS transition, zero motion.nav).
 */
export function PavilionFloatingNavSection({ visible, colorVariant }) {
  const p = getScenicConfig('pavilion').getPalette(colorVariant);
  const navItems = [
    { name: 'Home', link: '#hero' },
    { name: 'Couple', link: '#couple' },
    { name: 'Event', link: '#event' },
    { name: 'Gift', link: '#gift' },
    { name: 'RSVP', link: '#rsvp' },
  ];

  return (
    <nav
      className={`fixed bottom-4 left-1/2 z-[90] -translate-x-1/2 ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-label="Navigasi Undangan"
    >
      <div
        className={`flex items-center gap-0.5 px-3 py-1.5 rounded-2xl border shadow-xl transition-[transform,opacity] duration-300 ease-out ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        } ${p.nav}`}
      >
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.link}
            className="min-h-[38px] px-3 py-2 flex items-center text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors whitespace-nowrap"
          >
            {item.name}
          </a>
        ))}
      </div>
    </nav>
  );
}
