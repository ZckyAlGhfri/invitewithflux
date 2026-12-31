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
  NABAWI_ASSETS,
  NABAWI_CHAMFER_SM,
  NabawiDawnGlow,
  NabawiGeometricCard,
  NabawiGeometricDivider,
  NabawiOctagonFrame,
  NabawiSectionHeader,
  ScenicStageReveal,
  ScenicTextReveal,
  getNabawiSurface,
} from './NabawiPrimitives';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

/**
 * Lazy gallery frame that defers image fetch until within 420px of viewport.
 * Lead photo sits inside the sculpted gold octagon frame; rest use clean chamfered tiles.
 */
function NabawiLazyGalleryPhoto({ item, idx, surface, featured = false }) {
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
        <NabawiOctagonFrame
          src={shouldLoad ? item.image_url : ''}
          alt={`Galeri ${idx + 1}`}
          sizeClass="w-[228px] sm:w-[280px]"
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
        className={`relative aspect-[4/5] w-full p-1 ${surface.card} border ${surface.border} shadow-sm`}
        style={{ clipPath: NABAWI_CHAMFER_SM }}
      >
        <div
          className="w-full h-full overflow-hidden bg-black/10"
          style={{ clipPath: NABAWI_CHAMFER_SM }}
        >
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
    </ScenicStageReveal>
  );
}

/**
 * MEMPELAI (soft surface, ornate): Vertically stacked bride & groom inside `octagon-frame.webp`
 * with alternating slide entrances and diamond `&` bridge.
 */
export function NabawiCoupleSection({ data, colorVariant }) {
  if (!data) return null;
  const p = getScenicConfig('nabawi').getPalette(colorVariant);
  const s = getNabawiSurface(p, 'soft');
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
      <div className="flex flex-col items-center text-center">
        <NabawiOctagonFrame
          src={!showAvatar ? person.rawFoto : ''}
          alt={person.namaPanggilan}
          sizeClass="w-[214px] sm:w-[258px]"
          frameVariant={person.frameVariant}
          frameDuration={2.25}
          className="mb-6"
          avatarFallback={
            showAvatar ? (
              <CoupleAvatarVisual
                gender={person.gender}
                avatarStyle={avatarStyle}
                coupleMode={photoPolicy.couple}
                personName={person.namaPanggilan}
                theme="nabawi"
                colorVariant={colorVariant}
              />
            ) : null
          }
        />

        <ScenicTextReveal duration={0.68} delay={0.05} className="max-w-md mx-auto">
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
            <span className="w-1.5 h-1.5 rotate-45 opacity-80" style={{ backgroundColor: s.stroke }} aria-hidden="true" />
            <span className="w-8 h-px opacity-55" style={{ backgroundColor: s.stroke }} />
          </div>
          <p className={`text-xs sm:text-sm leading-relaxed ${s.muted}`}>
            {person.lineagePrefix} Bapak {person.ayah} &amp; Ibu {person.ibu}
          </p>
        </ScenicTextReveal>
      </div>
    );
  };

  return (
    <>
      <NabawiGeometricDivider palette={p} tone="soft" />
      <section id="couple" className={`relative w-full py-16 sm:py-24 overflow-hidden ${s.canvas}`}>
        <NabawiDawnGlow palette={p} tone="soft" />
        <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8">
          <NabawiSectionHeader
            kicker="Mempelai"
            title={preset.greeting}
            subtitle="Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami:"
            palette={p}
            tone="soft"
            className="mb-12 sm:mb-14 text-center"
          />

          <div className="flex flex-col items-center">
            {renderPartner(wanita)}

            <ScenicTextReveal duration={0.62} className="my-10 sm:my-12 w-full max-w-[220px]">
              <div className="flex items-center justify-center gap-4">
                <span className="flex-1 h-px opacity-55" style={{ backgroundColor: s.stroke }} />
                <span className={`font-serif italic text-3xl sm:text-4xl font-light ${s.accent}`}>
                  &amp;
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
 * RANGKAIAN ACARA (deep dark surface, ornate): Chamfered 4-tile countdown + ornate geometric event cards
 * + clean Tata Tertib Acara grid supporting Exclusive clients.
 */
export function NabawiEventSection({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const p = getScenicConfig('nabawi').getPalette(colorVariant);
  const s = getNabawiSurface(p, 'deep');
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
      kicker: 'Walimatul Ursy',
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
      <NabawiGeometricDivider palette={p} tone="deep" />
      <section id="event" className={`relative w-full py-16 sm:py-24 overflow-hidden ${s.canvas}`}>
        <NabawiDawnGlow palette={p} tone="deep" />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10">
          <NabawiSectionHeader
            kicker="Menuju Hari Bahagia"
            title="Rangkaian Acara"
            palette={p}
            tone="deep"
          />

          {/* 4-Tile Chamfered Geometric Countdown */}
          {timeLeft && (
            <div className="max-w-md mx-auto mb-12 sm:mb-14 grid grid-cols-4 gap-2.5 sm:gap-3.5 text-center">
              {countdownItems.map((item, idx) => (
                <div key={item.label} className="relative">
                  <ScenicStageReveal
                    variant="bloom"
                    delay={idx * 0.06}
                    duration={2.0}
                    className={`pointer-events-none absolute inset-0 border ${s.borderStrong} ${s.card} shadow-md`}
                  >
                    <div
                      className="w-full h-full border opacity-45"
                      style={{ borderColor: s.strokeLight, clipPath: NABAWI_CHAMFER_SM }}
                    />
                  </ScenicStageReveal>
                  <ScenicTextReveal duration={0.62} delay={idx * 0.05} className="relative z-10 py-4 px-1.5">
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

          {/* Ornate Geometric Event Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {events.map((ev, idx) => (
              <NabawiGeometricCard
                key={ev.title}
                palette={p}
                tone="deep"
                ornate
                frameVariant={idx === 0 ? 'left' : 'right'}
                frameDelay={idx * 0.08}
                frameDuration={2.2}
                innerClassName="px-7 py-10 sm:px-11 sm:py-12 flex flex-col text-center h-full"
              >
                <ScenicTextReveal duration={0.68} delay={0.04} className="flex flex-col flex-1 items-center">
                  <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-2 ${s.accent}`}>
                    {ev.kicker}
                  </p>
                  <h3 className={`text-2xl sm:text-3xl font-serif mb-4 ${s.ink}`}>{ev.title}</h3>
                  <img
                    src={NABAWI_ASSETS.divider}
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
                  <div className="w-10 h-px mb-4 opacity-60" style={{ backgroundColor: s.stroke }} />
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
              </NabawiGeometricCard>
            ))}
          </div>

          {/* Tata Tertib Acara — cleanly arranged for Exclusive clients on this Premium theme */}
          {tierCfg.allowHouseRules && rules.length > 0 && (
            <div className={`mt-14 pt-10 border-t ${s.border}`}>
              <NabawiSectionHeader
                kicker="Adab & Etiket"
                title="Tata Tertib Acara"
                palette={p}
                tone="deep"
                className="mb-8 text-center"
              />
              <ScenicTextReveal duration={0.7}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 text-center">
                  {rules.map((rule, idx) => (
                    <div
                      key={idx}
                      className={`p-5 ${s.card} border ${s.border} rounded-sm`}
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
 * KISAH KAMI (light surface, calm): Zig-zag diamond timeline scaling effortlessly
 * for unlimited Love Story chapters without boxed card clutter.
 */
export function NabawiLoveStorySection({ data, colorVariant }) {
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
  const p = getScenicConfig('nabawi').getPalette(colorVariant);
  const s = getNabawiSurface(p, 'light');

  return (
    <>
      <NabawiGeometricDivider palette={p} tone="light" compact />
      <section id="lovestory" className={`relative w-full py-16 sm:py-22 overflow-hidden ${s.canvas}`}>
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10">
          <NabawiSectionHeader
            kicker="Perjalanan Cinta"
            title="Kisah Kami"
            palette={p}
            tone="light"
          />

          <div className="relative">
            {/* Calm vertical hairline axis */}
            <div
              className="pointer-events-none absolute left-[18px] md:left-1/2 md:-translate-x-px top-2 bottom-2 w-px opacity-45"
              style={{ backgroundColor: s.stroke }}
              aria-hidden="true"
            />

            <div className="space-y-9 sm:space-y-11">
              {stories.map((story, idx) => {
                const isLeftDesktop = idx % 2 === 0;
                return (
                  <div
                    key={idx}
                    className="relative grid grid-cols-1 md:grid-cols-2 md:gap-12 items-start"
                  >
                    {/* Minimalist diamond timeline marker */}
                    <ScenicStageReveal
                      variant="bloom"
                      delay={Math.min(idx * 0.05, 0.15)}
                      duration={1.9}
                      className={`absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-1.5 z-10 w-3.5 h-3.5 rotate-45 border ${s.borderStrong} ${s.card}`}
                    />

                    <ScenicStageReveal
                      variant={isLeftDesktop ? 'left' : 'right'}
                      delay={Math.min(idx * 0.05, 0.15)}
                      duration={2.05}
                      className={`pl-11 md:pl-0 ${
                        isLeftDesktop
                          ? 'md:col-start-1 md:text-right md:pr-6'
                          : 'md:col-start-2 md:text-left md:pl-6'
                      }`}
                    >
                      <ScenicTextReveal duration={0.66} delay={0.04}>
                        <div className={`pb-5 border-b ${s.border}`}>
                          <span className={`inline-block text-[10px] font-bold uppercase tracking-[0.26em] tabular-nums mb-1.5 ${s.accent}`}>
                            {story.year}
                          </span>
                          <h3 className={`text-xl sm:text-2xl font-serif mb-2 ${s.ink}`}>
                            {story.title}
                          </h3>
                          <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line ${s.muted}`}>
                            {story.text}
                          </p>
                        </div>
                      </ScenicTextReveal>
                    </ScenicStageReveal>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * GALERI MOMEN (soft surface, calm): Dedicated Video slot (works even in No-Photo Mode
 * or without photos!) + octagon-framed lead photo + chamfered 2/3-col grid supporting up to 12 photos.
 */
export function NabawiGallerySection({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const p = getScenicConfig('nabawi').getPalette(colorVariant);
  const s = getNabawiSurface(p, 'soft');

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];
  const leadPhoto = sortedGalleries[0];
  const restPhotos = sortedGalleries.slice(1);

  return (
    <>
      <NabawiGeometricDivider palette={p} tone="soft" compact />
      <section id="gallery" className={`relative w-full py-16 sm:py-22 overflow-hidden ${s.canvas}`}>
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10">
          <NabawiSectionHeader
            kicker="Dokumentasi"
            title="Galeri Momen"
            palette={p}
            tone="soft"
          />

          {/* Dedicated Pre-wedding Video slot */}
          {hasVideo && (
            <div className="max-w-2xl mx-auto mb-10 sm:mb-12">
              <div className={`p-2.5 sm:p-4 border ${s.borderStrong} ${s.card} rounded-sm shadow-sm`}>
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
              <NabawiLazyGalleryPhoto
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
              className={`grid gap-3.5 sm:gap-5 ${
                restPhotos.length === 1
                  ? 'grid-cols-1 max-w-xs mx-auto'
                  : 'grid-cols-2 sm:grid-cols-3'
              }`}
            >
              {restPhotos.map((item, idx) => (
                <NabawiLazyGalleryPhoto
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
 * WEDDING GIFT (deep dark surface, calm): Single centered geometric card supporting
 * Transfer (up to 10 bank accounts via carousel), QRIS, and Physical Gift cleanly.
 */
export function NabawiGiftSection({ data, colorVariant }) {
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

  const p = getScenicConfig('nabawi').getPalette(colorVariant);
  const s = getNabawiSurface(p, 'deep');

  return (
    <>
      <NabawiGeometricDivider palette={p} tone="deep" compact />
      <section id="gift" className={`relative w-full py-16 sm:py-22 overflow-hidden ${s.canvas}`}>
        <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8">
          <NabawiSectionHeader
            kicker="Doa & Tanda Kasih"
            title="Wedding Gift"
            subtitle="Kehadiran dan doa restu Anda merupakan karunia terindah. Apabila berkenan memberikan tanda kasih, dapat disampaikan melalui opsi berikut."
            palette={p}
            tone="deep"
            className="mb-8 sm:mb-10 text-center"
          />

          <NabawiGeometricCard
            palette={p}
            tone="deep"
            ornate={false}
            frameVariant="rise"
            frameDuration={2.15}
            innerClassName="px-6 py-9 sm:px-12 sm:py-12 text-center"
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
                  theme="nabawi"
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
          </NabawiGeometricCard>
        </div>
      </section>
    </>
  );
}

/**
 * CLOSING (deep dark closingGradient, calm): Centered Terima Kasih statement with generous space
 * above the grounded mosque-dome + colonnade horizon silhouette flush at bottom-0.
 */
export function NabawiClosingSection({ data, colorVariant }) {
  if (!data) return null;
  const cfg = getScenicConfig('nabawi');
  const p = cfg.getPalette(colorVariant);
  const s = getNabawiSurface(p, 'deep');
  const resolvedAssets = resolveScenicHeroAssets('nabawi', p);
  const defaultClosing =
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai.';
  const message = data.pesan_penutup || data.quote_penutup || defaultClosing;

  return (
    <section
      className={`relative w-full overflow-hidden pt-16 sm:pt-24 pb-0 ${s.ink}`}
      style={{ background: p.closingGradient }}
    >
      <NabawiDawnGlow palette={p} tone="deep" />

      <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8">
        <NabawiGeometricCard
          palette={p}
          tone="deep"
          ornate={false}
          frameVariant="rise"
          frameDuration={2.2}
          innerClassName="px-7 py-11 sm:px-14 sm:py-14 text-center"
        >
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
              src={NABAWI_ASSETS.divider}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-36 sm:w-44 h-auto object-contain mx-auto mb-6 opacity-85"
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
        </NabawiGeometricCard>
      </div>

      {/* Grounded mosque dome + colonnade horizon flush at bottom-0 */}
      <div className="relative w-full mt-12 sm:mt-16 pt-2 overflow-hidden leading-none">
        {resolvedAssets.horizon && (
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[1]" aria-hidden="true">
            <img
              src={resolvedAssets.horizon}
              alt=""
              loading="lazy"
              decoding="async"
              className="w-full h-24 sm:h-36 object-cover object-bottom opacity-45"
              draggable="false"
            />
          </div>
        )}

        <div className="relative z-[2] flex justify-center">
          <img
            src={resolvedAssets.focal}
            alt=""
            loading="lazy"
            decoding="async"
            className="w-[96%] max-w-[460px] sm:max-w-[640px] lg:max-w-[780px] h-auto object-contain object-bottom block opacity-95"
            draggable="false"
          />
        </div>
      </div>
    </section>
  );
}

/**
 * Compact unified dark translucent navigation dock matching Chateau readability across all variants.
 */
export function NabawiFloatingNavSection({ visible, colorVariant }) {
  const p = getScenicConfig('nabawi').getPalette(colorVariant);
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
