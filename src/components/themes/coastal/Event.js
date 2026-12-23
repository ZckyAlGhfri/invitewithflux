'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getCoastalPalette } from './palette';

export default function CoastalEvent({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const c = getCoastalPalette(colorVariant);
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
      const formatDt = (d) => d.toISOString().replace(/-|:|\.\d+/g, '');
      return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
        title
      )}&dates=${formatDt(startDt)}/${formatDt(endDt)}&location=${encodeURIComponent(location || '')}`;
    } catch {
      return '#';
    }
  };

  const events = [
    { title: 'Akad / Pemberkatan', date: data.tanggal_akad, time: data.waktu_akad, loc: data.tempat_akad, link: data.map_link_akad },
    { title: 'Resepsi Pantai', date: data.tanggal_resepsi, time: data.waktu_resepsi, loc: data.tempat_resepsi, link: data.map_link_resepsi },
  ];

  return (
    <section id="event" className={`relative w-full ${c.deepBand} pt-14 sm:pt-20 overflow-hidden`}>
      {/* Subtle Horizon Rings */}
      <svg
        viewBox="0 0 800 300"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[760px] max-w-none opacity-[0.07]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="400" cy="0" r="190" stroke="#FFFFFF" strokeWidth="1" />
        <circle cx="400" cy="0" r="280" stroke="#FFFFFF" strokeWidth="1" strokeDasharray="3 8" />
      </svg>

      <div className="relative z-10 max-w-5xl mx-auto px-6 sm:px-10 pb-16 sm:pb-24">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-semibold uppercase tracking-[0.4em] mb-2 ${c.deepAccent}`}>
              Save The Date
            </p>
            <h2 className="text-4xl sm:text-6xl font-serif italic text-white">Momen Perayaan</h2>
          </div>
        </Reveal>

        {timeLeft && (
          <div className={`grid grid-cols-4 max-w-lg mx-auto mb-16 py-6 border-y ${c.deepBorder} text-center`}>
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label}>
                <span className="block text-3xl sm:text-4xl font-serif text-white tabular-nums">
                  {String(item.value || 0).padStart(2, '0')}
                </span>
                <span className={`text-[10px] uppercase tracking-[0.24em] ${c.deepMuted}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Open Split Columns on Twilight Ocean */}
        <div className={`grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x ${c.deepBorder}`}>
          {events.map((ev, idx) => (
            <Reveal key={ev.title} direction="up" delay={idx * 0.1}>
              <div className={`py-10 md:py-4 text-center flex flex-col h-full ${idx === 0 ? 'md:pr-12' : 'md:pl-12'}`}>
                <h3 className="text-3xl sm:text-4xl font-serif italic text-white mb-3">{ev.title}</h3>
                <p className={`text-xs font-semibold uppercase tracking-[0.24em] mb-1.5 ${c.deepAccent}`}>
                  {formatDate(ev.date)}
                </p>
                <p className="text-base font-light text-white/90 mb-5">Pukul {ev.time || '-'} WIB</p>
                <p className={`text-xs sm:text-sm leading-relaxed max-w-xs mx-auto mb-8 ${c.deepMuted}`}>
                  {ev.loc}
                </p>

                <div className="mt-auto flex flex-col sm:flex-row justify-center gap-3">
                  {ev.link && (
                    <a
                      href={ev.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-7 py-3 rounded-full text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${c.deepBtn}`}
                    >
                      Google Maps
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
                      className={`px-7 py-3 rounded-full border text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${c.deepBtnOutline}`}
                    >
                      Simpan Kalender
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {tierCfg.allowHouseRules && rules.length > 0 && (
          <div className={`mt-14 pt-10 border-t ${c.deepBorder} text-center`}>
            <p className={`text-[10px] font-semibold uppercase tracking-[0.34em] mb-2 ${c.deepAccent}`}>
              House Rules
            </p>
            <h3 className="text-2xl sm:text-3xl font-serif italic text-white mb-8">Tata Tertib Acara</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {rules.map((rule, idx) => (
                <div key={idx} className={`pt-4 border-t ${c.deepBorder}`}>
                  <p className={`text-xs sm:text-sm leading-relaxed ${c.deepMuted}`}>{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Wave seam rising back into Sunlit White Plaster Gallery */}
      <div className="relative w-full h-16 sm:h-24 -mb-px leading-[0]">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="w-full h-full block" aria-hidden="true">
          <path d="M0,45 C320,110 660,10 1000,68 C1200,100 1350,36 1440,54 L1440,120 L0,120 Z" fill="#FFFFFF" opacity="0.22" />
          <path d="M0,68 C380,14 760,114 1140,48 C1280,24 1370,66 1440,56 L1440,120 L0,120 Z" fill={c.canvasHex} />
        </svg>
      </div>
    </section>
  );
}
