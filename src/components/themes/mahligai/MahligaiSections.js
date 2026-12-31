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
  MAHLIGAI_ASSETS,
  MahligaiCanopyPanel,
  MahligaiCornerCard,
  MahligaiGoldFrame,
  MahligaiSectionHeader,
  MahligaiSongketBannerCard,
  MahligaiSongketDivider,
  MahligaiWarmGlow,
  ScenicStageReveal,
  ScenicTextReveal,
  getMahligaiSurface,
  resolveMahligaiPelaminan,
} from './MahligaiPrimitives';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

/**
 * Lazy gallery frame deferring image fetch until within 420px of viewport.
 */
function MahligaiLazyGalleryPhoto({ item, idx, surface, featured = false }) {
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

  if (featured) {
    return (
      <div ref={hostRef} className="flex justify-center">
        <MahligaiGoldFrame
          src={shouldLoad ? item.image_url : ''}
          alt={`Galeri ${idx + 1}`}
          sizeClass="w-[240px] sm:w-[292px]"
          frameVariant="rise"
          frameDuration={2.2}
        />
      </div>
    );
  }

  return (
    <ScenicStageReveal
      variant="rise"
      delay={Math.min((idx % 3) * 0.06, 0.16)}
      duration={2.0}
    >
      <div
        ref={hostRef}
        className={`relative aspect-[4/5] w-full rounded-sm border p-1.5 ${surface.borderStrong} ${surface.card} shadow-md`}
      >
        <div
          className="w-full h-full border p-0.5 overflow-hidden"
          style={{ borderColor: surface.strokeLight }}
        >
          <div className="w-full h-full overflow-hidden bg-black/10">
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
              <div className="w-full h-full opacity-25" aria-hidden="true" />
            )}
          </div>
        </div>
      </div>
    </ScenicStageReveal>
  );
}

/**
 * MEMPELAI (soft surface): Stacked top-to-bottom inside neutral carved royal canopy panels
 * (distinct from Chateau's plain portraits & Nabawi's octagon).
 */
export function MahligaiCoupleSection({ data, colorVariant }) {
  if (!data) return null;
  const p = getScenicConfig('mahligai').getPalette(colorVariant);
  const s = getMahligaiSurface(p, 'soft');
  const preset = getGreetingPreset(data.salam_pembuka);
  const photoPolicy = resolvePhotoPolicy(data);
  const noPhoto = isCoupleNoPhoto(data);
  const avatarStyle = photoPolicy.avatarStyle;

  const wanita = {
    role: 'Mempelai Wanita',
    namaPanggilan: data.nama_wanita || 'Mempelai Wanita',
    namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita',
    ayah: data.nama_ayah_wanita || 'Nama Ayah',
    ibu: data.nama_ibu_wanita || 'Nama Ibu',
    rawFoto: data.foto_wanita || '',
    lineagePrefix: 'Putri dari',
    gender: 'wanita',
    frameVariant: 'left',
  };
  const pria = {
    role: 'Mempelai Pria',
    namaPanggilan: data.nama_pria || 'Mempelai Pria',
    namaLengkap: data.nama_lengkap_pria || 'Nama Lengkap Mempelai Pria',
    ayah: data.nama_ayah_pria || 'Nama Ayah',
    ibu: data.nama_ibu_pria || 'Nama Ibu',
    rawFoto: data.foto_pria || '',
    lineagePrefix: 'Putra dari',
    gender: 'pria',
    frameVariant: 'right',
  };

  const renderPartner = (person) => {
    const showAvatar = noPhoto || !person.rawFoto;
    return (
      <MahligaiCanopyPanel palette={p} tone="soft" frameVariant={person.frameVariant}>
        <div className="flex flex-col items-center text-center">
          <MahligaiGoldFrame
            src={!showAvatar ? person.rawFoto : ''}
            alt={person.namaPanggilan}
            sizeClass="w-[216px] sm:w-[258px]"
            animate={false}
            className="mb-6"
            avatarFallback={
              showAvatar ? (
                <CoupleAvatarVisual
                  gender={person.gender}
                  avatarStyle={avatarStyle}
                  coupleMode={photoPolicy.couple}
                  personName={person.namaPanggilan}
                  theme="mahligai"
                  colorVariant={colorVariant}
                />
              ) : null
            }
          />

          <ScenicTextReveal duration={0.68} delay={0.04} className="max-w-md mx-auto">
            <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-2 ${s.accent}`}>
              {person.role}
            </p>
            <h3 className={`text-3xl sm:text-5xl font-serif leading-tight mb-2 ${s.ink}`}>
              {person.namaPanggilan}
            </h3>
            <p className={`text-xs sm:text-sm font-medium mb-4 ${s.ink} opacity-90`}>
              {person.namaLengkap}
            </p>
            <div className="flex items-center justify-center gap-2.5 mb-3.5">
              <span className="w-8 h-px opacity-55" style={{ backgroundColor: s.stroke }} />
              <span className="w-1.5 h-1.5 rotate-45 opacity-85" style={{ backgroundColor: s.stroke }} aria-hidden="true" />
              <span className="w-8 h-px opacity-55" style={{ backgroundColor: s.stroke }} />
            </div>
            <p className={`text-xs sm:text-sm leading-relaxed ${s.muted}`}>
              {person.lineagePrefix} Bapak {person.ayah} &amp; Ibu {person.ibu}
            </p>
          </ScenicTextReveal>
        </div>
      </MahligaiCanopyPanel>
    );
  };

  return (
    <>
      <MahligaiSongketDivider palette={p} tone="soft" />
      <section id="couple" className={`relative w-full py-16 sm:py-24 overflow-hidden ${s.canvas}`}>
        <MahligaiWarmGlow palette={p} tone="soft" />
        <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8">
          <MahligaiSectionHeader
            kicker="Mempelai"
            title={preset.greeting}
            subtitle="Dengan memohon rahmat dan ridho-Nya, kami bermaksud menyelenggarakan pernikahan putra-putri kami:"
            palette={p}
            tone="soft"
            className="mb-12 sm:mb-14 text-center"
          />

          <div className="flex flex-col items-center">
            {renderPartner(wanita)}

            <ScenicTextReveal duration={0.62} className="my-10 sm:my-12 w-full max-w-[230px]">
              <div className="flex items-center justify-center gap-4">
                <span className="flex-1 h-px opacity-55" style={{ backgroundColor: s.stroke }} />
                <span
                  className="w-11 h-11 rotate-45 border flex items-center justify-center"
                  style={{ borderColor: s.stroke, backgroundColor: s.isDark ? '#302014' : '#FFFDF8' }}
                >
                  <span className={`-rotate-45 font-serif italic text-2xl font-light ${s.accent}`}>
                    &amp;
                  </span>
                </span>
                <span className="flex-1 h-px opacity-55" style={{ backgroundColor: s.stroke }} />
              </div>
            </ScenicTextReveal>

            {renderPartner(pria)}
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * RANGKAIAN ACARA (deep maroon/dark surface, corner filigree): 4-pillar countdown + Akad & Resepsi
 * official cards + clean Tata Tertib Acara grid supporting Exclusive clients.
 */
export function MahligaiEventSection({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const p = getScenicConfig('mahligai').getPalette(colorVariant);
  const s = getMahligaiSurface(p, 'deep');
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
      kicker: 'Prosesi Suci',
      title: 'Akad / Pemberkatan',
      date: data.tanggal_akad,
      time: data.waktu_akad,
      loc: data.tempat_akad,
      link: data.map_link_akad,
    },
    {
      kicker: 'Jamuan Adat',
      title: 'Resepsi Pernikahan',
      date: data.tanggal_resepsi,
      time: data.waktu_resepsi,
      loc: data.tempat_resepsi,
      link: data.map_link_resepsi,
    },
  ];

  const countdownItems = timeLeft
    ? [
        { label: 'Hari', value: timeLeft.days },
        { label: 'Jam', value: timeLeft.hours },
        { label: 'Menit', value: timeLeft.minutes },
        { label: 'Detik', value: timeLeft.seconds },
      ]
    : [];

  return (
    <>
      <MahligaiSongketDivider palette={p} tone="deep" />
      <section id="event" className={`relative w-full py-16 sm:py-24 overflow-hidden ${s.canvas}`}>
        <MahligaiWarmGlow palette={p} tone="deep" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10">
          <MahligaiSectionHeader
            kicker="Menuju Hari Bahagia"
            title="Rangkaian Acara"
            palette={p}
            tone="deep"
          />

          {/* 4-pillar staggered royal countdown strip */}
          {timeLeft && (
            <div className="max-w-md mx-auto mb-12 sm:mb-16 grid grid-cols-4 gap-2.5 sm:gap-3.5 text-center">
              {countdownItems.map((item, idx) => (
                <div key={item.label} className="relative rounded-sm">
                  <ScenicStageReveal
                    variant="bloom"
                    delay={idx * 0.06}
                    duration={2.05}
                    className={`pointer-events-none absolute inset-0 rounded-sm border-y-2 border-x ${s.borderStrong} ${s.card} shadow-lg`}
                  >
                    <div
                      className="w-full h-full border-x mx-auto opacity-40"
                      style={{ borderColor: s.strokeLight }}
                    />
                  </ScenicStageReveal>
                  <ScenicTextReveal duration={0.64} delay={idx * 0.05} className="relative z-10 py-4 px-1.5">
                    <span className={`block text-2xl sm:text-3xl font-serif tabular-nums leading-tight ${s.ink}`}>
                      {String(item.value || 0).padStart(2, '0')}
                    </span>
                    <span className={`block text-[9px] font-bold uppercase tracking-[0.2em] mt-1 ${s.accent}`}>
                      {item.label}
                    </span>
                  </ScenicTextReveal>
                </div>
              ))}
            </div>
          )}

          {/* Event cards with gold corner ornaments */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-9">
            {events.map((ev, idx) => (
              <MahligaiCornerCard
                key={ev.title}
                palette={p}
                tone="deep"
                cornerSizeClass="w-11 h-11 sm:w-14 sm:h-14"
                frameVariant={idx === 0 ? 'left' : 'right'}
                frameDelay={idx * 0.08}
                frameDuration={2.2}
                innerClassName="px-9 py-12 sm:px-13 sm:py-15 flex flex-col text-center h-full"
              >
                <ScenicTextReveal duration={0.68} delay={0.04} className="flex flex-col flex-1 items-center">
                  <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-2 ${s.accent}`}>
                    {ev.kicker}
                  </p>
                  <h3 className={`text-2xl sm:text-3xl font-serif mb-4 ${s.ink}`}>{ev.title}</h3>
                  <img
                    src={MAHLIGAI_ASSETS.songketDivider}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-32 sm:w-36 h-auto object-contain mb-4 opacity-90"
                    draggable="false"
                  />
                  <p className={`text-xs font-semibold uppercase tracking-[0.2em] mb-1 ${s.accent}`}>
                    {formatDate(ev.date)}
                  </p>
                  <p className={`text-sm font-medium mb-4 ${s.ink}`}>Pukul {ev.time || '-'} WIB</p>
                  <div className="w-12 h-px mb-4 opacity-60" style={{ backgroundColor: s.stroke }} />
                  <p className={`text-xs sm:text-sm leading-relaxed mb-7 max-w-xs break-words ${s.muted}`}>
                    {ev.loc}
                  </p>

                  <div className="mt-auto w-full flex flex-col gap-2.5">
                    {ev.link && (
                      <a
                        href={ev.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full min-h-[44px] py-3 px-5 rounded-sm flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.22em] transition-colors whitespace-nowrap ${s.btn}`}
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
                        className={`w-full min-h-[44px] py-3 px-5 rounded-sm border flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.22em] transition-colors whitespace-nowrap ${s.btnOutline}`}
                      >
                        Simpan Kalender
                      </a>
                    )}
                  </div>
                </ScenicTextReveal>
              </MahligaiCornerCard>
            ))}
          </div>

          {tierCfg.allowHouseRules && rules.length > 0 && (
            <div className={`mt-14 pt-10 border-t ${s.border}`}>
              <MahligaiSectionHeader
                kicker="Adab & Etiket"
                title="Tata Tertib Acara"
                palette={p}
                tone="deep"
                className="mb-8 text-center"
              />
              <ScenicTextReveal duration={0.7}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-center">
                  {rules.map((rule, idx) => (
                    <div
                      key={idx}
                      className={`p-5 ${s.card} border ${s.border} rounded-sm shadow-sm`}
                    >
                      <span
                        className="inline-flex w-6 h-6 rotate-45 items-center justify-center border mb-3"
                        style={{ borderColor: s.stroke }}
                      >
                        <span className={`-rotate-45 text-[9px] font-bold tabular-nums ${s.accent}`}>
                          {idx + 1}
                        </span>
                      </span>
                      <p className={`text-xs sm:text-sm leading-relaxed ${s.muted}`}>{rule.text}</p>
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
 * KISAH KAMI (light surface): Alternating woven songket cloth banners (NOT a timeline spine).
 * Scales effortlessly for unlimited chapters.
 */
export function MahligaiLoveStorySection({ data, colorVariant }) {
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
  const p = getScenicConfig('mahligai').getPalette(colorVariant);
  const s = getMahligaiSurface(p, 'light');

  return (
    <>
      <MahligaiSongketDivider palette={p} tone="light" />
      <section id="lovestory" className={`relative w-full py-16 sm:py-24 overflow-hidden ${s.canvas}`}>
        <MahligaiWarmGlow palette={p} tone="light" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10">
          <MahligaiSectionHeader
            kicker="Perjalanan Cinta"
            title="Kisah Kami"
            palette={p}
            tone="light"
          />

          <div className="space-y-7 sm:space-y-9">
            {stories.map((story, idx) => {
              const alignRight = idx % 2 === 1;
              return (
                <MahligaiSongketBannerCard
                  key={idx}
                  palette={p}
                  tone="light"
                  index={idx}
                  alignRight={alignRight}
                >
                  <ScenicTextReveal duration={0.68} delay={0.04}>
                    <div
                      className={`flex items-center justify-center gap-2.5 mb-2.5 ${
                        alignRight ? 'md:justify-end' : 'md:justify-start'
                      }`}
                    >
                      <span
                        className="w-2 h-2 rotate-45"
                        style={{ backgroundColor: s.stroke }}
                        aria-hidden="true"
                      />
                      <span className={`text-[10px] font-bold uppercase tracking-[0.26em] tabular-nums ${s.accent}`}>
                        Bab {String(idx + 1).padStart(2, '0')} · {story.year}
                      </span>
                    </div>
                    <h3 className={`text-xl sm:text-2xl font-serif mb-2.5 ${s.ink}`}>
                      {story.title}
                    </h3>
                    <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${s.muted}`}>
                      {story.text}
                    </p>
                  </ScenicTextReveal>
                </MahligaiSongketBannerCard>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * GALERI MOMEN (soft surface): Dedicated Video slot (works even in No-Photo Mode!)
 * + lead photo in `gold-frame.webp` + clean 2/3-col grid supporting up to 12 photos.
 */
export function MahligaiGallerySection({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const p = getScenicConfig('mahligai').getPalette(colorVariant);
  const s = getMahligaiSurface(p, 'soft');

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];
  const leadPhoto = sortedGalleries[0];
  const restPhotos = sortedGalleries.slice(1);

  return (
    <>
      <MahligaiSongketDivider palette={p} tone="soft" />
      <section id="gallery" className={`relative w-full py-16 sm:py-24 overflow-hidden ${s.canvas}`}>
        <MahligaiWarmGlow palette={p} tone="soft" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10">
          <MahligaiSectionHeader
            kicker="Dokumentasi"
            title="Galeri Momen"
            palette={p}
            tone="soft"
          />

          {hasVideo && (
            <div className="max-w-2xl mx-auto mb-10 sm:mb-12">
              <div className={`p-3 sm:p-4 border ${s.borderStrong} ${s.card} rounded-sm shadow-md`}>
                <VideoEmbed
                  url={videoUrl}
                  coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
                  variant={s.isDark ? 'dark' : 'light'}
                  frameClass="w-full rounded-sm overflow-hidden"
                />
              </div>
            </div>
          )}

          {leadPhoto && (
            <div className="mb-8 sm:mb-10">
              <MahligaiLazyGalleryPhoto
                key={leadPhoto.id || 0}
                item={leadPhoto}
                idx={0}
                surface={s}
                featured
              />
            </div>
          )}

          {restPhotos.length > 0 && (
            <div
              className={`grid gap-4 sm:gap-5 ${
                restPhotos.length === 1
                  ? 'grid-cols-1 max-w-xs mx-auto'
                  : 'grid-cols-2 sm:grid-cols-3'
              }`}
            >
              {restPhotos.map((item, idx) => (
                <MahligaiLazyGalleryPhoto
                  key={item.id || idx + 1}
                  item={item}
                  idx={idx + 1}
                  surface={s}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

/**
 * WEDDING GIFT (deep maroon/dark surface, corner filigree): Single centered royal coffer
 * with single-row 3-column tabs (Transfer / QRIS / Kado Fisik) and up to 10-bank carousel.
 */
export function MahligaiGiftSection({ data, colorVariant }) {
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

  const p = getScenicConfig('mahligai').getPalette(colorVariant);
  const s = getMahligaiSurface(p, 'deep');

  return (
    <>
      <MahligaiSongketDivider palette={p} tone="deep" />
      <section id="gift" className={`relative w-full py-16 sm:py-24 overflow-hidden ${s.canvas}`}>
        <MahligaiWarmGlow palette={p} tone="deep" />
        <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8">
          <MahligaiSectionHeader
            kicker="Doa & Tanda Kasih"
            title="Wedding Gift"
            subtitle="Kehadiran dan doa restu Anda merupakan karunia terindah. Apabila berkenan memberikan tanda kasih, dapat disampaikan melalui opsi berikut."
            palette={p}
            tone="deep"
            className="mb-8 sm:mb-10 text-center"
          />

          <MahligaiCornerCard
            palette={p}
            tone="deep"
            cornerSizeClass="w-11 h-11 sm:w-14 sm:h-14"
            innerClassName="px-7 py-12 sm:px-14 sm:py-16 text-center"
          >
            <ScenicTextReveal duration={0.68}>
              {methods.length > 1 && (
                <div
                  className={`grid gap-1.5 sm:gap-2 mb-7 ${
                    methods.length === 3 ? 'grid-cols-3' : 'grid-cols-2'
                  }`}
                >
                  {methods.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveTab(m.id)}
                      className={`min-h-[40px] px-1.5 sm:px-4 py-2 rounded-sm border text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.1em] sm:tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap text-center ${
                        currentTab === m.id ? `${s.btn} border-transparent` : `${s.innerCard} ${s.borderStrong} ${s.muted}`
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
                  cardClass={`${s.innerCard} border ${s.border} shadow-sm`}
                  accentClass={s.accent}
                  numberClass={s.ink}
                  mutedClass={s.muted}
                  metaClass={s.muted}
                  btnClass={s.btn}
                  arrowClass={s.btnOutline}
                  dotActiveClass={s.dotActive}
                  dotInactiveClass="bg-current opacity-25"
                  roundedCard="rounded-sm"
                  roundedBtn="rounded-sm"
                />
              )}

              {currentTab === 'qris' && hasQris && (
                <GiftQrisExperience
                  data={data}
                  theme="mahligai"
                  containerClass={`${s.innerCard} border ${s.border} rounded-sm p-6 max-w-md mx-auto shadow-sm`}
                  accentClass={s.accent}
                  mutedClass={s.muted}
                  btnClass={s.btn}
                  btnOutlineClass={s.btnOutline}
                />
              )}

              {currentTab === 'physical' && hasPhysicalAddress && (
                <div className={`${s.innerCard} border ${s.border} rounded-sm p-6 max-w-md mx-auto shadow-sm text-center space-y-4`}>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.26em] ${s.accent}`}>
                    Kirim Kado Fisik
                  </p>
                  <p className={`text-xs sm:text-sm leading-relaxed ${s.muted}`}>
                    {data.alamat_kado_fisik}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                      className={`flex-1 min-h-[44px] px-5 py-3 rounded-sm text-[10px] font-bold uppercase tracking-[0.2em] cursor-pointer whitespace-nowrap ${s.btn}`}
                    >
                      {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
                    </button>
                    {hasPhysicalMap && (
                      <a
                        href={data.map_link_kado_fisik}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 min-h-[44px] px-5 py-3 rounded-sm border text-[10px] font-bold uppercase tracking-[0.2em] flex items-center justify-center whitespace-nowrap ${s.btnOutline}`}
                      >
                        Buka Maps
                      </a>
                    )}
                  </div>
                </div>
              )}
            </ScenicTextReveal>
          </MahligaiCornerCard>
        </div>
      </section>
    </>
  );
}

/**
 * PENUTUP (deep closingGradient, calm — zero corner filigree):
 * Centered Terima Kasih statement + generous space + Pelaminan Nusantara flush at bottom-0.
 */
export function MahligaiClosingSection({ data, colorVariant }) {
  if (!data) return null;
  const cfg = getScenicConfig('mahligai');
  const p = cfg.getPalette(colorVariant);
  const s = getMahligaiSurface(p, 'deep');
  const resolvedAssets = resolveScenicHeroAssets('mahligai', p);
  const pelaminanSrc = resolveMahligaiPelaminan(p);
  const defaultClosing =
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kami.';
  const message = data.pesan_penutup || data.quote_penutup || defaultClosing;

  return (
    <section
      className={`relative w-full overflow-hidden pt-16 sm:pt-24 pb-0 ${s.ink}`}
      style={{ background: p.closingGradient }}
    >
      <MahligaiWarmGlow palette={p} tone="deep" />

      <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8">
        <ScenicStageReveal
          variant="rise"
          duration={2.2}
          className={`relative rounded-sm border ${s.borderStrong} ${s.card} shadow-[0_16px_42px_rgba(8,4,2,0.34)]`}
        >
          <div className="m-1.5 border px-6 py-11 sm:px-14 sm:py-14 text-center" style={{ borderColor: s.strokeLight }}>
            <ScenicTextReveal duration={0.68}>
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="w-7 h-px opacity-65" style={{ backgroundColor: s.stroke }} />
                <p className={`text-[10px] font-bold uppercase tracking-[0.34em] ${s.accent}`}>
                  Terima Kasih
                </p>
                <span className="w-7 h-px opacity-65" style={{ backgroundColor: s.stroke }} />
              </div>

              <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line mb-6 ${s.muted}`}>
                {message}
              </p>

              <img
                src={MAHLIGAI_ASSETS.songketDivider}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-36 sm:w-44 h-auto object-contain mx-auto mb-6 opacity-90"
                draggable="false"
              />

              <p className={`text-[10px] font-bold uppercase tracking-[0.26em] mb-2 ${s.accent}`}>
                Kami yang berbahagia,
              </p>
              <p className={`text-2xl sm:text-4xl font-serif italic ${s.ink}`}>
                {data.nama_wanita}{' '}
                <span className={`not-italic font-light mx-1 ${s.accent}`}>&amp;</span>{' '}
                {data.nama_pria}
              </p>
            </ScenicTextReveal>
          </div>
        </ScenicStageReveal>
      </div>

      {/* Grounded Pelaminan Nusantara flush at bottom-0 */}
      <div className="relative w-full mt-12 sm:mt-16 pt-2 overflow-hidden leading-none">
        {resolvedAssets.horizon && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1]" aria-hidden="true">
            <img
              src={resolvedAssets.horizon}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-24 sm:h-36 object-cover object-bottom opacity-40"
              draggable="false"
            />
          </div>
        )}

        <div className="relative z-[2] flex justify-center px-1 sm:px-4">
          <img
            src={pelaminanSrc}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-[100%] max-w-[540px] sm:max-w-[740px] lg:max-w-[880px] h-auto object-contain object-bottom block opacity-95"
            draggable="false"
          />
        </div>
      </div>
    </section>
  );
}

/**
 * Compact unified dark translucent navigation dock across all 4 Mahligai variants.
 */
export function MahligaiFloatingNavSection({ visible, colorVariant }) {
  const p = getScenicConfig('mahligai').getPalette(colorVariant);
  const navItems = [
    { name: 'Home', link: '#hero' },
    { name: 'Couple', link: '#couple' },
    { name: 'Event', link: '#event' },
    { name: 'Gift', link: '#gift' },
    { name: 'RSVP', link: '#rsvp' },
  ];

  return (
    <nav
      className={`fixed bottom-3.5 left-1/2 z-[90] -translate-x-1/2 ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
      aria-label="Navigasi Undangan"
    >
      <div
        className={`flex items-center gap-0.5 px-2 py-1 rounded-sm border transition-[transform,opacity] duration-300 ease-out ${
          visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
        } ${p.nav}`}
      >
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.link}
            className="min-h-[34px] px-2.5 sm:px-3 py-1.5 flex items-center text-[9px] font-semibold uppercase tracking-[0.18em] transition-opacity hover:opacity-75 whitespace-nowrap"
          >
            {item.name}
          </a>
        ))}
      </div>
    </nav>
  );
}
