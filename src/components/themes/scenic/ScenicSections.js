'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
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
import { getScenicConfig } from './themeRegistry';
import {
  ScenicArchCard,
  ScenicCornerFlorals,
  ScenicCrest,
  ScenicDivider,
  ScenicSectionAtmosphere,
  ScenicStageReveal,
  ScenicTextReveal,
} from './ScenicPrimitives';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

/**
 * Gallery photo wrapper that defers image network fetch until within 420px of the viewport.
 */
function LazyGalleryPhoto({ item, idx, isLead, shutterVariant, palette }) {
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

  return (
    <ScenicStageReveal
      variant={shutterVariant}
      delay={Math.min(idx * 0.06, 0.2)}
      duration={2.25}
      className={isLead ? 'col-span-2 sm:col-span-1' : ''}
    >
      <div
        ref={hostRef}
        className={`${
          isLead ? 'aspect-[16/10] sm:aspect-[4/5]' : 'aspect-[4/5]'
        } w-full rounded-t-[4.5rem] rounded-b-xl border-2 p-1 ${palette.borderStrong} ${palette.card} shadow-md`}
      >
        <div className="w-full h-full rounded-t-[4rem] rounded-b-lg overflow-hidden bg-black/15">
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
 * Shared Scenic Couple Section:
 * - Crest & portrait arches animate over 2.15s–2.35s
 * - All couple names, parent names, and greeting copy complete within <= 0.8s
 */
export function ScenicCoupleSection({ themeId = 'mahligai', data, colorVariant }) {
  if (!data) return null;
  const cfg = getScenicConfig(themeId);
  const p = cfg.getPalette(colorVariant);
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

  const renderPerson = (person, gender, frameVariant, delay) => {
    const showAvatar = noPhoto || !person.rawFoto;
    return (
      <div className="text-center flex flex-col items-center">
        <ScenicStageReveal variant={frameVariant} delay={delay} duration={2.3}>
          <div
            className={`w-48 h-60 sm:w-56 sm:h-72 p-1.5 rounded-t-full rounded-b-[4rem] border-2 mb-6 shadow-xl ${p.borderStrong} ${p.bandCard}`}
          >
            <div className={`w-full h-full rounded-t-full rounded-b-[3.6rem] overflow-hidden border ${p.bandBorder}`}>
              {showAvatar ? (
                <CoupleAvatarVisual
                  gender={gender}
                  avatarStyle={avatarStyle}
                  coupleMode={photoPolicy.couple}
                  personName={person.namaPanggilan}
                  theme={themeId}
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
        </ScenicStageReveal>

        <ScenicTextReveal duration={0.68} delay={0.04}>
          <p className={`text-[10px] font-bold uppercase tracking-[0.34em] mb-1.5 ${p.bandAccent}`}>
            {gender === 'wanita' ? 'Mempelai Wanita' : 'Mempelai Pria'}
          </p>
          <h3 className={`text-3xl sm:text-4xl font-serif mb-1 ${p.bandInk}`}>{person.namaPanggilan}</h3>
          <p className={`text-xs sm:text-sm font-medium mb-3 ${p.bandInk} opacity-90`}>{person.namaLengkap}</p>
          <div className="w-10 h-px mx-auto mb-3 opacity-65" style={{ backgroundColor: p.stroke }} />
          <p className={`text-xs sm:text-sm leading-relaxed max-w-xs ${p.bandMuted}`}>
            {gender === 'wanita' ? 'Putri dari' : 'Putra dari'} Bapak {person.ayah} &amp; Ibu {person.ibu}
          </p>
        </ScenicTextReveal>
      </div>
    );
  };

  return (
    <>
      <ScenicDivider themeId={themeId} palette={p} />
      <section id="couple" className={`relative w-full py-14 sm:py-24 overflow-hidden ${p.band}`}>
        <ScenicSectionAtmosphere themeId={themeId} palette={p} variant="band" withHorizon />
        <ScenicCornerFlorals themeId={themeId} showBottom />
        <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-14 text-center">
          <ScenicStageReveal variant="drop" duration={2.15}>
            <ScenicCrest themeId={themeId} stroke={p.stroke} strokeSoft={p.strokeLight} className="w-40 mx-auto mb-3 opacity-90" />
          </ScenicStageReveal>
          <ScenicTextReveal duration={0.68}>
            <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${p.bandAccent}`}>Mempelai</p>
            <h2 className={`text-3xl sm:text-5xl font-serif mb-4 ${p.bandInk}`}>{preset.greeting}</h2>
            <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-10 sm:mb-14 ${p.bandMuted}`}>
              Dengan memohon rahmat dan ridho-Nya, kami bermaksud menyelenggarakan pernikahan putra-putri kami:
            </p>
          </ScenicTextReveal>

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-start gap-12 md:gap-8">
            {renderPerson(wanita, 'wanita', 'left', 0.06)}
            <ScenicStageReveal variant="bloom" delay={0.12} duration={2.35} className="md:pt-24">
              <div className="flex flex-col items-center gap-2">
                <span className="w-px h-8 hidden md:block opacity-50" style={{ backgroundColor: p.stroke }} />
                <span className={`block text-5xl font-serif italic ${p.bandAccent}`}>&amp;</span>
                <span className="w-px h-8 hidden md:block opacity-50" style={{ backgroundColor: p.stroke }} />
              </div>
            </ScenicStageReveal>
            {renderPerson(pria, 'pria', 'right', 0.12)}
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * Shared Scenic Event & Countdown Section:
 * - Architectural crests, countdown arches, and card frames glide over 2.15s–2.35s
 * - Event titles, dates, venues, rules, and map/calendar CTA buttons finish in <= 0.8s
 */
export function ScenicEventSection({ themeId = 'mahligai', data, timeLeft, colorVariant }) {
  if (!data) return null;
  const cfg = getScenicConfig(themeId);
  const p = cfg.getPalette(colorVariant);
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
    { label: 'Prosesi Suci · I', title: 'Akad / Pemberkatan', date: data.tanggal_akad, time: data.waktu_akad, loc: data.tempat_akad, link: data.map_link_akad },
    { label: 'Jamuan Kehormatan · II', title: 'Resepsi Pernikahan', date: data.tanggal_resepsi, time: data.waktu_resepsi, loc: data.tempat_resepsi, link: data.map_link_resepsi },
  ];

  const isMahligai = themeId === 'mahligai';

  return (
    <>
      <ScenicDivider themeId={themeId} palette={p} />
      <section id="event" className={`relative w-full py-14 sm:py-24 overflow-hidden ${p.canvas}`}>
        <ScenicSectionAtmosphere themeId={themeId} palette={p} variant="canvas" withHorizon />
        <ScenicCornerFlorals themeId={themeId} showBottom />
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-14">
          <div className="text-center mb-10">
            <ScenicStageReveal variant="drop" duration={2.15}>
              <ScenicCrest themeId={themeId} stroke={p.stroke} strokeSoft={p.strokeLight} className="w-36 mx-auto mb-3 opacity-85" />
            </ScenicStageReveal>
            <ScenicTextReveal duration={0.68}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${p.accent}`}>
                Menuju Hari Bahagia
              </p>
              <h2 className={`text-3xl sm:text-5xl font-serif ${p.ink}`}>Rangkaian Acara</h2>
            </ScenicTextReveal>
          </div>

          {timeLeft && (
            isMahligai ? (
              <div className="relative max-w-md mx-auto mb-14 text-center">
                <ScenicStageReveal
                  variant="bloom"
                  duration={2.2}
                  className="pointer-events-none absolute inset-0 grid grid-cols-4 gap-2 sm:gap-4"
                >
                  {['Hari', 'Jam', 'Menit', 'Detik'].map((lbl) => (
                    <div
                      key={lbl}
                      className={`rounded-t-[2.2rem] rounded-b-xl border-2 shadow-md ${p.borderStrong} ${p.card}`}
                    />
                  ))}
                </ScenicStageReveal>
                <ScenicTextReveal duration={0.66} className="relative z-10 grid grid-cols-4 gap-2 sm:gap-4">
                  {[
                    { label: 'Hari', value: timeLeft.days },
                    { label: 'Jam', value: timeLeft.hours },
                    { label: 'Menit', value: timeLeft.minutes },
                    { label: 'Detik', value: timeLeft.seconds },
                  ].map((item) => (
                    <div key={item.label} className="py-3.5 sm:py-4 px-1">
                      <span className={`block text-2xl sm:text-3xl font-serif tabular-nums leading-tight ${p.ink}`}>
                        {String(item.value || 0).padStart(2, '0')}
                      </span>
                      <span className={`block text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] mt-1 ${p.accent}`}>
                        {item.label}
                      </span>
                    </div>
                  ))}
                </ScenicTextReveal>
              </div>
            ) : (
              <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto mb-14 text-center">
                {[
                  { label: 'Hari', value: timeLeft.days },
                  { label: 'Jam', value: timeLeft.hours },
                  { label: 'Menit', value: timeLeft.minutes },
                  { label: 'Detik', value: timeLeft.seconds },
                ].map((item, idx) => (
                  <div key={item.label} className="relative py-3.5 sm:py-4 px-1">
                    <ScenicStageReveal
                      variant="bloom"
                      delay={idx * 0.06}
                      duration={2.2}
                      className={`pointer-events-none absolute inset-0 rounded-t-[2.2rem] rounded-b-xl border-2 shadow-md ${p.borderStrong} ${p.card}`}
                    >
                      <span className="sr-only" />
                    </ScenicStageReveal>
                    <ScenicTextReveal duration={0.62} delay={idx * 0.04} className="relative z-10">
                      <span className={`block text-2xl sm:text-3xl font-serif tabular-nums leading-tight ${p.ink}`}>
                        {String(item.value || 0).padStart(2, '0')}
                      </span>
                      <span className={`block text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.2em] mt-1 ${p.accent}`}>
                        {item.label}
                      </span>
                    </ScenicTextReveal>
                  </div>
                ))}
              </div>
            )
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-8">
            {events.map((ev, idx) => (
              <ScenicArchCard
                key={ev.title}
                themeId={themeId}
                palette={p}
                frameVariant={idx % 2 === 0 ? 'left' : 'right'}
                frameDelay={0.06 + idx * 0.08}
                frameDuration={2.3}
                className="h-full"
                innerClassName="h-full flex flex-col text-center"
              >
                <ScenicTextReveal duration={0.68} delay={0.04} className="flex flex-col flex-1">
                  <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-2 ${p.accent}`}>{ev.label}</p>
                  <h3 className={`text-2xl sm:text-3xl font-serif mb-3 ${p.ink}`}>{ev.title}</h3>
                  <p className={`text-xs font-semibold uppercase tracking-[0.2em] mb-1 ${p.accent}`}>
                    {formatDate(ev.date)}
                  </p>
                  <p className={`text-sm mb-5 ${p.ink}`}>Pukul {ev.time || '-'} WIB</p>
                  <div className="w-10 h-px mx-auto mb-5" style={{ backgroundColor: p.stroke }} />
                  <p className={`text-xs sm:text-sm leading-relaxed mb-8 ${p.muted}`}>{ev.loc}</p>

                  <div className="mt-auto flex flex-col gap-2.5">
                    {ev.link && (
                      <a
                        href={ev.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full min-h-[44px] py-3 px-4 rounded-full flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.22em] transition-colors whitespace-nowrap ${p.btn}`}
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
                        className={`w-full min-h-[44px] py-3 px-4 rounded-full border flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.22em] transition-colors whitespace-nowrap ${p.btnOutline}`}
                      >
                        Simpan Kalender
                      </a>
                    )}
                  </div>
                </ScenicTextReveal>
              </ScenicArchCard>
            ))}
          </div>

          {tierCfg.allowHouseRules && rules.length > 0 && (
            <div className={`mt-14 pt-10 border-t ${p.border} text-center`}>
              <ScenicTextReveal duration={0.68}>
                <p className={`text-[10px] font-bold uppercase tracking-[0.36em] mb-2 ${p.accent}`}>Adab &amp; Etiket</p>
                <h3 className={`text-2xl sm:text-3xl font-serif mb-8 ${p.ink}`}>Tata Tertib Acara</h3>
              </ScenicTextReveal>
              {isMahligai ? (
                <ScenicTextReveal duration={0.72}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
                    {rules.map((rule, idx) => (
                      <div key={idx} className={`p-4.5 ${p.card} border ${p.border} rounded-2xl shadow-sm`}>
                        <p className={`text-xs sm:text-sm leading-relaxed ${p.muted}`}>{rule.text}</p>
                      </div>
                    ))}
                  </div>
                </ScenicTextReveal>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
                  {rules.map((rule, idx) => (
                    <div key={idx} className="relative p-4.5">
                      <ScenicStageReveal
                        variant="rise"
                        delay={Math.min(idx * 0.05, 0.2)}
                        duration={2.2}
                        className={`pointer-events-none absolute inset-0 ${p.card} border ${p.border} rounded-2xl shadow-sm`}
                      >
                        <span className="sr-only" />
                      </ScenicStageReveal>
                      <ScenicTextReveal duration={0.66} delay={0.04} className="relative z-10">
                        <p className={`text-xs sm:text-sm leading-relaxed ${p.muted}`}>{rule.text}</p>
                      </ScenicTextReveal>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/**
 * Shared Scenic Love Story Section:
 * - Crest & rail diamonds animate over 2.15s–2.25s
 * - Story titles and narrative copy complete within <= 0.8s
 */
export function ScenicLoveStorySection({ themeId = 'mahligai', data, colorVariant }) {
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
  const cfg = getScenicConfig(themeId);
  const p = cfg.getPalette(colorVariant);

  return (
    <>
      <ScenicDivider themeId={themeId} palette={p} />
      <section id="lovestory" className={`relative w-full py-14 sm:py-24 overflow-hidden ${p.band}`}>
        <ScenicSectionAtmosphere themeId={themeId} palette={p} variant="band" />
        <ScenicCornerFlorals themeId={themeId} showBottom />
        <div className="relative z-10 max-w-3xl mx-auto px-6 sm:px-14">
          <div className="text-center mb-12">
            <ScenicStageReveal variant="drop" duration={2.15}>
              <ScenicCrest themeId={themeId} stroke={p.stroke} strokeSoft={p.strokeLight} className="w-36 mx-auto mb-3 opacity-90" />
            </ScenicStageReveal>
            <ScenicTextReveal duration={0.68}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${p.bandAccent}`}>
                Perjalanan Cinta
              </p>
              <h2 className={`text-3xl sm:text-5xl font-serif ${p.bandInk}`}>Kisah Kami</h2>
            </ScenicTextReveal>
          </div>

          <ol className="relative border-l-2 ml-3 sm:ml-6 space-y-8" style={{ borderColor: p.stroke }}>
            {stories.map((story, idx) => (
              <li key={idx} className="relative pl-7 sm:pl-9">
                {themeId === 'mahligai' ? (
                  <span
                    className="absolute -left-[7px] top-1.5 block w-3 h-3 rotate-45 border"
                    style={{ backgroundColor: p.stroke, borderColor: p.bandHex }}
                    aria-hidden="true"
                  />
                ) : (
                  <ScenicStageReveal
                    variant="bloom"
                    delay={Math.min(idx * 0.06, 0.2)}
                    duration={2.15}
                    className="absolute -left-[7px] top-1.5"
                  >
                    <span
                      className="block w-3 h-3 rotate-45 border"
                      style={{ backgroundColor: p.stroke, borderColor: p.bandHex }}
                      aria-hidden="true"
                    />
                  </ScenicStageReveal>
                )}
                <ScenicTextReveal duration={0.68} delay={Math.min(idx * 0.04, 0.08)}>
                  <p className={`text-[11px] font-bold uppercase tracking-[0.26em] tabular-nums mb-1 ${p.bandAccent}`}>
                    {story.year}
                  </p>
                  <h3 className={`text-xl sm:text-2xl font-serif mb-1.5 ${p.bandInk}`}>{story.title}</h3>
                  <p className={`text-sm leading-relaxed whitespace-pre-line ${p.bandMuted}`}>{story.text}</p>
                </ScenicTextReveal>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}

/**
 * Shared Scenic Gallery Section:
 * - Crest & arch photo frames move slowly (2.15s–2.35s); title finishes in <= 0.8s
 * - Every gallery photo loads strictly on approach (`IntersectionObserver` rootMargin + `loading="lazy"`)
 */
export function ScenicGallerySection({ themeId = 'mahligai', data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const cfg = getScenicConfig(themeId);
  const p = cfg.getPalette(colorVariant);

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <>
      <ScenicDivider themeId={themeId} palette={p} />
      <section id="gallery" className={`relative w-full py-14 sm:py-24 overflow-hidden ${p.canvas}`}>
        <ScenicSectionAtmosphere themeId={themeId} palette={p} variant="canvas" />
        <ScenicCornerFlorals themeId={themeId} showBottom />
        <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-14">
          <div className="text-center mb-12">
            <ScenicStageReveal variant="drop" duration={2.15}>
              <ScenicCrest themeId={themeId} stroke={p.stroke} strokeSoft={p.strokeLight} className="w-36 mx-auto mb-3 opacity-85" />
            </ScenicStageReveal>
            <ScenicTextReveal duration={0.68}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${p.accent}`}>
                Dokumentasi
              </p>
              <h2 className={`text-3xl sm:text-5xl font-serif ${p.ink}`}>Galeri Momen</h2>
            </ScenicTextReveal>
          </div>

          {hasVideo && (
            <ScenicStageReveal
              variant="bloom"
              delay={0.08}
              duration={2.35}
              className={`w-full max-w-3xl mx-auto mb-12 p-1.5 rounded-t-[2.5rem] rounded-b-2xl border-2 ${p.borderStrong} ${p.card} shadow-md`}
            >
              <VideoEmbed
                url={videoUrl}
                coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
                variant={p.isDark ? 'dark' : 'light'}
                frameClass="w-full rounded-t-[2.1rem] rounded-b-xl overflow-hidden"
              />
            </ScenicStageReveal>
          )}

          {hasPhotos && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {sortedGalleries.map((item, idx) => {
                const isLead = idx === 0 && sortedGalleries.length >= 3;
                const shutterVariant = isLead
                  ? 'bloom'
                  : idx % 3 === 0
                  ? 'left'
                  : idx % 3 === 2
                  ? 'right'
                  : 'rise';
                return (
                  <LazyGalleryPhoto
                    key={item.id || idx}
                    item={item}
                    idx={idx}
                    isLead={isLead}
                    shutterVariant={shutterVariant}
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
 * Shared Scenic Gift Section — Architectural card frame & crest move slowly (2.15s–2.3s), text & buttons <= 0.8s
 */
export function ScenicGiftSection({ themeId = 'mahligai', data, colorVariant }) {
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

  const cfg = getScenicConfig(themeId);
  const p = cfg.getPalette(colorVariant);
  const innerCardTone = p.isBandDark ? 'bg-black/20' : 'bg-white';

  return (
    <>
      <ScenicDivider themeId={themeId} palette={p} />
      <section id="gift" className={`relative w-full py-14 sm:py-24 overflow-hidden ${p.band}`}>
        <ScenicSectionAtmosphere themeId={themeId} palette={p} variant="band" />
        <ScenicCornerFlorals themeId={themeId} showBottom />
        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-14 text-center">
          <ScenicArchCard themeId={themeId} palette={p} frameVariant="rise" frameDuration={2.3}>
            <ScenicStageReveal variant="drop" duration={2.15}>
              <ScenicCrest themeId={themeId} stroke={p.stroke} strokeSoft={p.strokeLight} className="w-36 mx-auto mb-3 opacity-85" />
            </ScenicStageReveal>

            <ScenicTextReveal duration={0.68}>
              <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${p.accent}`}>Doa &amp; Tanda Kasih</p>
              <h2 className={`text-3xl sm:text-5xl font-serif mb-3 ${p.ink}`}>Wedding Gift</h2>
              <p className={`text-xs sm:text-sm leading-relaxed max-w-md mx-auto mb-8 ${p.muted}`}>
                Kehadiran dan doa restu Anda merupakan karunia terindah. Apabila berkenan memberikan tanda kasih, dapat disalurkan melalui opsi di bawah ini.
              </p>

              {methods.length > 1 && (
                <div className={`inline-flex rounded-full p-1 border ${p.borderStrong} ${p.isDark ? 'bg-black/25' : 'bg-[#F5EDE0]'} mb-8`}>
                  {methods.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveTab(m.id)}
                      className={`min-h-[40px] px-4 sm:px-5 py-2 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${
                        currentTab === m.id ? p.btn : `${p.muted} hover:opacity-80`
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              )}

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
                  roundedCard="rounded-2xl"
                  roundedBtn="rounded-full"
                />
              )}

              {currentTab === 'qris' && hasQris && (
                <GiftQrisExperience
                  data={data}
                  theme={themeId}
                  containerClass={`${innerCardTone} border ${p.border} rounded-2xl p-6 max-w-md mx-auto shadow-sm`}
                  accentClass={p.accent}
                  mutedClass={p.muted}
                  btnClass={p.btn}
                  btnOutlineClass={p.btnOutline}
                />
              )}

              {currentTab === 'physical' && hasPhysicalAddress && (
                <div className={`${innerCardTone} border ${p.border} rounded-2xl p-6 max-w-md mx-auto shadow-sm text-center space-y-4`}>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${p.accent}`}>Kirim Kado Fisik</p>
                  <p className={`text-xs sm:text-sm leading-relaxed ${p.muted}`}>{data.alamat_kado_fisik}</p>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                      className={`flex-1 min-h-[44px] px-5 py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] cursor-pointer whitespace-nowrap ${p.btn}`}
                    >
                      {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
                    </button>
                    {hasPhysicalMap && (
                      <a
                        href={data.map_link_kado_fisik}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 min-h-[44px] px-5 py-3 rounded-full border text-[10px] font-bold uppercase tracking-[0.2em] flex items-center justify-center whitespace-nowrap ${p.btnOutline}`}
                      >
                        Buka Maps
                      </a>
                    )}
                  </div>
                </div>
              )}
            </ScenicTextReveal>
          </ScenicArchCard>
        </div>
      </section>
    </>
  );
}

/**
 * Floating Navigation Dock — clean opaque surface (zero backdrop-blur GPU drain)
 */
export function ScenicFloatingNavSection({ themeId = 'mahligai', visible, colorVariant }) {
  const cfg = getScenicConfig(themeId);
  const p = cfg.getPalette(colorVariant);
  const navItems = [
    { name: 'Home', link: '#hero' },
    { name: 'Couple', link: '#couple' },
    { name: 'Event', link: '#event' },
    { name: 'Gift', link: '#gift' },
    { name: 'RSVP', link: '#rsvp' },
  ];

  if (themeId === 'mahligai') {
    return (
      <nav
        className={`fixed bottom-4 left-1/2 z-[90] -translate-x-1/2 ${
          visible ? 'pointer-events-auto' : 'pointer-events-none'
        }`}
        aria-label="Navigasi Undangan"
      >
        <div
          className={`flex items-center gap-0.5 px-3 py-1.5 rounded-full border shadow-xl transition-[transform,opacity] duration-300 ease-out ${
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

  return (
    <motion.nav
      initial={{ opacity: 0, y: 80 }}
      animate={visible ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{ duration: 0.45 }}
      className="fixed bottom-4 left-1/2 z-[90] -translate-x-1/2 pointer-events-auto"
      aria-label="Navigasi Undangan"
    >
      <div className={`flex items-center gap-0.5 px-3 py-1.5 rounded-full border shadow-xl ${p.nav}`}>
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
    </motion.nav>
  );
}
