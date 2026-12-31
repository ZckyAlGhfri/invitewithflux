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
  ChateauCandlelightGlow,
  ChateauDivider,
  ChateauLetterpressCard,
  ChateauMonogramCrest,
  ChateauSectionHeader,
  ScenicStageReveal,
  ScenicTextReveal,
  resolveChateauBandOrnaments,
  resolveChateauOrnaments,
  toRomanNumeral,
} from './ChateauPrimitives';

function isValidMapUrl(raw) {
  if (!raw || typeof raw !== 'string') return false;
  return /^https?:\/\/.+/i.test(raw.trim());
}

/**
 * Lazy gallery frame that defers image fetch until within 420px of viewport.
 * Uses double-ruled classical letterpress framing.
 */
function ChateauLazyGalleryPhoto({ item, idx, palette }) {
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
      variant="rise"
      delay={Math.min(idx * 0.06, 0.18)}
      duration={2.2}
    >
      <div
        ref={hostRef}
        className={`relative aspect-[4/5] w-full rounded-sm border p-1.5 ${palette.borderStrong} ${palette.card} shadow-md`}
      >
        <div
          className="w-full h-full border p-1 overflow-hidden"
          style={{ borderColor: palette.strokeLight }}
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
              <div className="w-full h-full opacity-30" aria-hidden="true" />
            )}
          </div>
        </div>
      </div>
    </ScenicStageReveal>
  );
}

/**
 * II · MEMPELAI: Formal framed couple portraits inside double gold hairline borders.
 */
export function ChateauCoupleSection({ data, colorVariant }) {
  if (!data) return null;
  const p = getScenicConfig('chateau').getPalette(colorVariant);
  const preset = getGreetingPreset(data.salam_pembuka);
  const photoPolicy = resolvePhotoPolicy(data);
  const noPhoto = isCoupleNoPhoto(data);
  const avatarStyle = photoPolicy.avatarStyle;
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;

  const wanita = {
    role: 'Mempelai Wanita',
    namaPanggilan: data.nama_wanita || 'Mempelai Wanita',
    namaLengkap: data.nama_lengkap_wanita || 'Nama Lengkap Mempelai Wanita',
    ayah: data.nama_ayah_wanita || 'Nama Ayah',
    ibu: data.nama_ibu_wanita || 'Nama Ibu',
    rawFoto: data.foto_wanita || '',
    lineagePrefix: 'Putri dari',
    gender: 'wanita',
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
  };

  return (
    <>
      <ChateauDivider palette={p} tone="band" />
      <section id="couple" className={`relative w-full py-16 sm:py-24 overflow-hidden ${p.band}`}>
        <ChateauCandlelightGlow palette={p} />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10">
          <div className="flex justify-center mb-4">
            <ChateauMonogramCrest initials={initials} palette={p} tone="band" sizeClass="w-20 sm:w-24" />
          </div>

          <ChateauSectionHeader
            roman="II"
            kicker="Mempelai"
            title={preset.greeting}
            subtitle="Dengan memohon rahmat dan ridho-Nya, kami bermaksud menyelenggarakan pernikahan putra-putri kami:"
            palette={p}
            tone="band"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-9">
            {[wanita, pria].map((person, idx) => {
              const showAvatar = noPhoto || !person.rawFoto;
              return (
                <ChateauLetterpressCard
                  key={person.role}
                  palette={p}
                  tone="band"
                  frameVariant={idx === 0 ? 'left' : 'right'}
                  frameDelay={idx * 0.08}
                  frameDuration={2.25}
                  innerClassName="px-6 py-10 sm:px-8 sm:py-12 text-center"
                >
                  {/* Formal Framed Classical Portrait */}
                  <div
                    className={`w-40 h-52 sm:w-44 sm:h-56 mx-auto mb-6 p-1.5 border ${p.borderStrong} ${p.bandCard} shadow-md`}
                  >
                    <div className="w-full h-full border p-1" style={{ borderColor: p.strokeLight }}>
                      <div className="w-full h-full overflow-hidden">
                        {showAvatar ? (
                          <CoupleAvatarVisual
                            gender={person.gender}
                            avatarStyle={avatarStyle}
                            coupleMode={photoPolicy.couple}
                            personName={person.namaPanggilan}
                            theme="chateau"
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
                  </div>

                  <ScenicTextReveal duration={0.68} delay={0.04}>
                    <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-2 ${p.bandAccent}`}>
                      {toRomanNumeral(idx + 1)} · {person.role}
                    </p>
                    <h3 className={`text-3xl sm:text-4xl font-serif mb-1.5 ${p.bandInk}`}>
                      {person.namaPanggilan}
                    </h3>
                    <p className={`text-xs sm:text-sm font-medium mb-4 ${p.bandInk} opacity-90`}>
                      {person.namaLengkap}
                    </p>
                    <div
                      className="w-14 h-px mx-auto mb-4 opacity-70"
                      style={{ backgroundColor: p.stroke }}
                    />
                    <p className={`text-xs sm:text-sm leading-relaxed ${p.bandMuted}`}>
                      {person.lineagePrefix} Bapak {person.ayah} &amp; Ibu {person.ibu}
                    </p>
                  </ScenicTextReveal>
                </ChateauLetterpressCard>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * III · RANGKAIAN ACARA: Formal printed invitation cards & Roman numeral headings.
 */
export function ChateauEventSection({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const p = getScenicConfig('chateau').getPalette(colorVariant);
  const ornaments = resolveChateauOrnaments(p);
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
      roman: 'I',
      kicker: 'Prosesi Suci',
      title: 'Akad / Pemberkatan',
      date: data.tanggal_akad,
      time: data.waktu_akad,
      loc: data.tempat_akad,
      link: data.map_link_akad,
    },
    {
      roman: 'II',
      kicker: 'Jamuan Kehormatan',
      title: 'Resepsi Pernikahan',
      date: data.tanggal_resepsi,
      time: data.waktu_resepsi,
      loc: data.tempat_resepsi,
      link: data.map_link_resepsi,
    },
  ];

  return (
    <>
      <ChateauDivider palette={p} />
      <section id="event" className={`relative w-full py-16 sm:py-24 overflow-hidden ${p.canvas}`}>
        <ChateauCandlelightGlow palette={p} />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10">
          <ChateauSectionHeader
            roman="III"
            kicker="Menuju Hari Bahagia"
            title="Rangkaian Acara"
            palette={p}
          />

          {/* Formal letterpress countdown strip */}
          {timeLeft && (
            <div className="relative max-w-md mx-auto mb-10 sm:mb-14 text-center">
              <ScenicStageReveal
                variant="bloom"
                duration={2.2}
                className="pointer-events-none absolute inset-0 grid grid-cols-4 gap-2.5 sm:gap-3"
              >
                {['Hari', 'Jam', 'Menit', 'Detik'].map((lbl) => (
                  <div
                    key={lbl}
                    className={`rounded-sm border p-1 ${p.borderStrong} ${p.card} shadow-sm`}
                  >
                    <div className="w-full h-full border" style={{ borderColor: p.strokeLight }} />
                  </div>
                ))}
              </ScenicStageReveal>
              <ScenicTextReveal duration={0.66} className="relative z-10 grid grid-cols-4 gap-2.5 sm:gap-3">
                {[
                  { label: 'Hari', value: timeLeft.days },
                  { label: 'Jam', value: timeLeft.hours },
                  { label: 'Menit', value: timeLeft.minutes },
                  { label: 'Detik', value: timeLeft.seconds },
                ].map((item) => (
                  <div key={item.label} className="py-3.5 px-1.5">
                    <span className={`block text-2xl sm:text-3xl font-serif tabular-nums leading-tight ${p.ink}`}>
                      {String(item.value || 0).padStart(2, '0')}
                    </span>
                    <span className={`block text-[9px] font-bold uppercase tracking-[0.2em] mt-1 ${p.accent}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </ScenicTextReveal>
            </div>
          )}

          {/* Formal Printed Invitation Event Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 sm:gap-9">
            {events.map((ev, idx) => (
              <ChateauLetterpressCard
                key={ev.title}
                palette={p}
                frameVariant={idx === 0 ? 'left' : 'right'}
                frameDelay={idx * 0.08}
                frameDuration={2.25}
                innerClassName="px-6 py-10 sm:px-9 sm:py-12 flex flex-col text-center h-full"
              >
                <ScenicTextReveal duration={0.68} delay={0.04} className="flex flex-col flex-1 items-center">
                  <p className={`text-[10px] font-bold uppercase tracking-[0.32em] mb-2 ${p.accent}`}>
                    {ev.roman} · {ev.kicker}
                  </p>
                  <h3 className={`text-2xl sm:text-3xl font-serif mb-4 ${p.ink}`}>{ev.title}</h3>
                  <img
                    src={ornaments.divider}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="w-36 h-auto object-contain mb-4 opacity-85"
                    draggable="false"
                  />
                  <p className={`text-xs font-semibold uppercase tracking-[0.2em] mb-1 ${p.accent}`}>
                    {formatDate(ev.date)}
                  </p>
                  <p className={`text-sm font-medium mb-4 ${p.ink}`}>Pukul {ev.time || '-'} WIB</p>
                  <div className="w-12 h-px mb-4 opacity-65" style={{ backgroundColor: p.stroke }} />
                  <p className={`text-xs sm:text-sm leading-relaxed mb-7 max-w-xs ${p.muted}`}>{ev.loc}</p>

                  <div className="mt-auto w-full flex flex-col gap-2.5">
                    {ev.link && (
                      <a
                        href={ev.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full min-h-[44px] py-3 px-5 rounded-sm flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.22em] transition-colors whitespace-nowrap ${p.btn}`}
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
                        className={`w-full min-h-[44px] py-3 px-5 rounded-sm border flex items-center justify-center text-[10px] font-bold uppercase tracking-[0.22em] transition-colors whitespace-nowrap ${p.btnOutline}`}
                      >
                        Simpan Kalender
                      </a>
                    )}
                  </div>
                </ScenicTextReveal>
              </ChateauLetterpressCard>
            ))}
          </div>

          {tierCfg.allowHouseRules && rules.length > 0 && (
            <div className={`mt-14 pt-10 border-t ${p.border}`}>
              <ChateauSectionHeader
                kicker="Adab & Etiket"
                title="Tata Tertib Acara"
                palette={p}
                className="mb-8 text-center"
              />
              <ScenicTextReveal duration={0.72}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-center">
                  {rules.map((rule, idx) => (
                    <div
                      key={idx}
                      className={`p-5 ${p.card} border ${p.borderStrong} rounded-sm shadow-sm`}
                    >
                      <span className={`block text-[10px] font-bold tracking-[0.26em] mb-2 ${p.accent}`}>
                        {toRomanNumeral(idx + 1)}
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
 * IV · KISAH KAMI: Roman-numeral letterpress chronicle cards.
 */
export function ChateauLoveStorySection({ data, colorVariant }) {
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
  const p = getScenicConfig('chateau').getPalette(colorVariant);

  return (
    <>
      <ChateauDivider palette={p} tone="band" />
      <section id="lovestory" className={`relative w-full py-16 sm:py-24 overflow-hidden ${p.band}`}>
        <ChateauCandlelightGlow palette={p} />
        <div className="relative z-10 max-w-3xl mx-auto px-5 sm:px-10">
          <ChateauSectionHeader
            roman="IV"
            kicker="Perjalanan Cinta"
            title="Kisah Kami"
            palette={p}
            tone="band"
          />

          <div className="space-y-6 sm:space-y-7">
            {stories.map((story, idx) => (
              <ChateauLetterpressCard
                key={idx}
                palette={p}
                tone="band"
                frameVariant="rise"
                frameDelay={Math.min(idx * 0.06, 0.16)}
                frameDuration={2.2}
                innerClassName="px-6 py-8 sm:px-10 sm:py-10 text-center"
              >
                <ScenicTextReveal duration={0.68} delay={0.04}>
                  <div className="flex items-center justify-center gap-3 mb-2.5">
                    <span className="w-6 h-px opacity-60" style={{ backgroundColor: p.stroke }} />
                    <span className={`text-[10px] font-bold uppercase tracking-[0.28em] tabular-nums ${p.bandAccent}`}>
                      {toRomanNumeral(idx + 1)} · {story.year}
                    </span>
                    <span className="w-6 h-px opacity-60" style={{ backgroundColor: p.stroke }} />
                  </div>
                  <h3 className={`text-xl sm:text-2xl font-serif mb-2.5 ${p.bandInk}`}>{story.title}</h3>
                  <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line max-w-xl mx-auto ${p.bandMuted}`}>
                    {story.text}
                  </p>
                </ScenicTextReveal>
              </ChateauLetterpressCard>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

/**
 * V · GALERI MOMEN: Framed double-ruled gallery grid (lazy IntersectionObserver loading).
 */
export function ChateauGallerySection({ data, colorVariant }) {
  const tierCfg = getTierConfig(data?.tier);
  const noPhoto = isGalleryHidden(data);
  const hasPhotos = !noPhoto && tierCfg.maxGallery > 0 && data?.galleries && data.galleries.length > 0;
  const videoUrl = data?.video_prewedding;
  const hasVideo = tierCfg.allowVideoPrewedding && Boolean(videoUrl);

  if (!data || (!hasPhotos && !hasVideo)) return null;
  const p = getScenicConfig('chateau').getPalette(colorVariant);

  const sortedGalleries = hasPhotos
    ? [...data.galleries].sort((a, b) => a.position - b.position).slice(0, tierCfg.maxGallery)
    : [];

  return (
    <>
      <ChateauDivider palette={p} />
      <section id="gallery" className={`relative w-full py-16 sm:py-24 overflow-hidden ${p.canvas}`}>
        <ChateauCandlelightGlow palette={p} />
        <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-10">
          <ChateauSectionHeader
            roman="V"
            kicker="Dokumentasi"
            title="Galeri Momen"
            palette={p}
          />

          {hasVideo && (
            <div className="max-w-2xl mx-auto mb-10">
              <ChateauLetterpressCard
                palette={p}
                frameVariant="rise"
                frameDuration={2.25}
                innerClassName="p-3 sm:p-5"
              >
                <VideoEmbed
                  url={videoUrl}
                  coverImage={noPhoto ? '' : sortedGalleries[0]?.image_url || data.foto_sampul || ''}
                  variant={p.isDark ? 'dark' : 'light'}
                  frameClass="w-full rounded-sm overflow-hidden"
                />
              </ChateauLetterpressCard>
            </div>
          )}

          {hasPhotos && (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
              {sortedGalleries.map((item, idx) => (
                <ChateauLazyGalleryPhoto
                  key={item.id || idx}
                  item={item}
                  idx={idx}
                  palette={p}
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
 * VI · WEDDING GIFT: Centered classical letterpress gift card keeping Transfer / QRIS / Physical logic.
 */
export function ChateauGiftSection({ data, colorVariant }) {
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

  const p = getScenicConfig('chateau').getPalette(colorVariant);
  const innerCardTone = p.isBandDark ? 'bg-black/25' : 'bg-white';

  return (
    <>
      <ChateauDivider palette={p} tone="band" />
      <section id="gift" className={`relative w-full py-16 sm:py-24 overflow-hidden ${p.band}`}>
        <ChateauCandlelightGlow palette={p} />
        <div className="relative z-10 max-w-2xl mx-auto px-5 sm:px-8">
          <ChateauSectionHeader
            roman="VI"
            kicker="Doa & Tanda Kasih"
            title="Wedding Gift"
            subtitle="Kehadiran dan doa restu Anda merupakan karunia terindah. Apabila berkenan memberikan tanda kasih, dapat disampaikan melalui opsi berikut."
            palette={p}
            tone="band"
            className="mb-8 sm:mb-10 text-center"
          />

          <ChateauLetterpressCard
            palette={p}
            tone="band"
            frameVariant="rise"
            frameDuration={2.25}
            innerClassName="px-6 py-9 sm:px-10 sm:py-11 text-center"
          >
            <ScenicTextReveal duration={0.68}>
              {methods.length > 1 && (
                <div className="flex flex-wrap justify-center gap-2 mb-7">
                  {methods.map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => setActiveTab(m.id)}
                      className={`min-h-[42px] px-5 py-2 rounded-sm border text-[10px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap ${
                        currentTab === m.id ? `${p.btn} border-transparent` : `${p.card} ${p.borderStrong} ${p.muted}`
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
                  roundedCard="rounded-sm"
                  roundedBtn="rounded-sm"
                />
              )}

              {currentTab === 'qris' && hasQris && (
                <GiftQrisExperience
                  data={data}
                  theme="chateau"
                  containerClass={`${innerCardTone} border ${p.border} rounded-sm p-6 max-w-md mx-auto shadow-sm`}
                  accentClass={p.accent}
                  mutedClass={p.muted}
                  btnClass={p.btn}
                  btnOutlineClass={p.btnOutline}
                />
              )}

              {currentTab === 'physical' && hasPhysicalAddress && (
                <div className={`${innerCardTone} border ${p.border} rounded-sm p-6 max-w-md mx-auto shadow-sm text-center space-y-4`}>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.28em] ${p.accent}`}>
                    Kirim Kado Fisik
                  </p>
                  <p className={`text-xs sm:text-sm leading-relaxed ${p.muted}`}>
                    {data.alamat_kado_fisik}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy(data.alamat_kado_fisik, 'addr')}
                      className={`flex-1 min-h-[44px] px-5 py-3 rounded-sm text-[10px] font-bold uppercase tracking-[0.2em] cursor-pointer whitespace-nowrap ${p.btn}`}
                    >
                      {copiedId === 'addr' ? 'Alamat Tersalin!' : 'Salin Alamat'}
                    </button>
                    {hasPhysicalMap && (
                      <a
                        href={data.map_link_kado_fisik}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`flex-1 min-h-[44px] px-5 py-3 rounded-sm border text-[10px] font-bold uppercase tracking-[0.2em] flex items-center justify-center whitespace-nowrap ${p.btnOutline}`}
                      >
                        Buka Maps
                      </a>
                    )}
                  </div>
                </div>
              )}
            </ScenicTextReveal>
          </ChateauLetterpressCard>
        </div>
      </section>
    </>
  );
}

/**
 * Chateau Closing Section:
 * Standalone centered letterpress "Terima Kasih" card + crest monogram over the Chateau palace.
 */
export function ChateauClosingSection({ data, colorVariant }) {
  if (!data) return null;
  const cfg = getScenicConfig('chateau');
  const p = cfg.getPalette(colorVariant);
  const resolvedAssets = resolveScenicHeroAssets('chateau', p);
  const ornaments = resolveChateauOrnaments(p);
  const initials = `${(data.nama_wanita?.[0] || '').toUpperCase()} & ${(data.nama_pria?.[0] || '').toUpperCase()}`;
  const defaultClosing =
    'Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kami.';
  const message = data.pesan_penutup || data.quote_penutup || defaultClosing;

  return (
    <>
      <ChateauDivider palette={p} />
      <section
        className={`relative w-full overflow-hidden pt-14 sm:pt-24 pb-44 sm:pb-60 px-5 sm:px-10 ${p.ink}`}
        style={{ background: p.closingGradient }}
      >
        <ChateauCandlelightGlow palette={p} />

        <div className="relative z-10 max-w-2xl mx-auto">
          <ChateauLetterpressCard
            palette={p}
            frameVariant="rise"
            frameDuration={2.25}
            innerClassName="px-7 py-11 sm:px-14 sm:py-14 text-center"
          >
            <ScenicTextReveal duration={0.68}>
              <div className="flex items-center justify-center gap-3 mb-4">
                <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
                <p className={`text-[10px] font-bold uppercase tracking-[0.36em] ${p.accent}`}>
                  Terima Kasih
                </p>
                <span className="w-8 h-px" style={{ backgroundColor: p.stroke }} />
              </div>

              <p className={`text-xs sm:text-sm leading-relaxed whitespace-pre-line mb-6 ${p.muted}`}>
                {message}
              </p>

              <img
                src={ornaments.divider}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-40 h-auto object-contain mx-auto mb-6 opacity-90"
                draggable="false"
              />

              <div className="flex flex-col items-center">
                <ChateauMonogramCrest
                  initials={initials}
                  palette={p}
                  sizeClass="w-24 sm:w-28 mb-3"
                />
                <p className={`text-[10px] font-bold uppercase tracking-[0.26em] mb-2 ${p.accent}`}>
                  Kami yang berbahagia,
                </p>
                <p className={`text-2xl sm:text-4xl font-serif italic ${p.ink}`}>
                  {data.nama_wanita}{' '}
                  <span className={`not-italic font-light mx-1 ${p.accent}`}>&amp;</span>{' '}
                  {data.nama_pria}
                </p>
              </div>
            </ScenicTextReveal>
          </ChateauLetterpressCard>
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
 * Chateau Floating Navigation Dock (pure CSS transition, zero motion.nav).
 */
export function ChateauFloatingNavSection({ visible, colorVariant }) {
  const p = getScenicConfig('chateau').getPalette(colorVariant);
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
        className={`flex items-center gap-0.5 px-3 py-1.5 rounded-sm border shadow-xl transition-[transform,opacity] duration-300 ease-out ${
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
