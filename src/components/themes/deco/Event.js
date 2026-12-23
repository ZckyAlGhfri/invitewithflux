'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getDecoPalette, OCTAGON_CLIP, OCTAGON_CLIP_SM } from './palette';

export default function DecoEvent({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const d = getDecoPalette(colorVariant);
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
    { num: 'I', title: 'Akad / Pemberkatan', date: data.tanggal_akad, time: data.waktu_akad, loc: data.tempat_akad, link: data.map_link_akad },
    { num: 'II', title: 'Resepsi Gala', date: data.tanggal_resepsi, time: data.waktu_resepsi, loc: data.tempat_resepsi, link: data.map_link_resepsi },
  ];

  return (
    <section id="event" className={`relative w-full ${d.lacquer} py-20 sm:py-28 overflow-hidden`}>
      <div className="pointer-events-none absolute inset-y-0 left-3 sm:left-6 w-px opacity-35" style={{ backgroundColor: d.strokeLight }} aria-hidden="true" />
      <div className="pointer-events-none absolute inset-y-0 right-3 sm:right-6 w-px opacity-35" style={{ backgroundColor: d.strokeLight }} aria-hidden="true" />

      {/* Sunburst Crown SVG rising behind heading */}
      <svg
        viewBox="0 0 1000 320"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] max-w-none h-[280px] opacity-[0.14]"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 15 }).map((_, idx) => {
          const angle = (-70 + idx * 10) * (Math.PI / 180);
          const x = 500 + Math.sin(angle) * 600;
          const y = Math.cos(angle) * 600;
          return <line key={idx} x1="500" y1="0" x2={x} y2={y} stroke={d.strokeLight} strokeWidth="1.2" />;
        })}
      </svg>

      <div className="relative z-10 max-w-5xl mx-auto px-8 sm:px-12">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-bold uppercase tracking-[0.42em] mb-2 ${d.lacquerAccent}`}>
              Save The Date
            </p>
            <h2 className="text-4xl sm:text-6xl font-serif tracking-wide">Momen Perayaan</h2>
          </div>
        </Reveal>

        {timeLeft && (
          <div className={`grid grid-cols-4 max-w-lg mx-auto mb-14 py-6 border-y ${d.lacquerBorder} text-center`}>
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label}>
                <span className={`block text-3xl sm:text-4xl font-serif tabular-nums ${d.lacquerAccent}`}>
                  {String(item.value || 0).padStart(2, '0')}
                </span>
                <span className={`text-[10px] uppercase tracking-[0.24em] ${d.lacquerMuted}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Dual Bright Marble Octagonal Plaques Inset inside Jewel Band */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {events.map((ev, idx) => (
            <Reveal key={ev.title} direction="up" delay={idx * 0.1}>
              <div
                className="p-[2px] h-full shadow-2xl"
                style={{ backgroundColor: d.strokeLight, clipPath: OCTAGON_CLIP }}
              >
                <div
                  className={`${d.marble} p-8 sm:p-10 text-center h-full flex flex-col`}
                  style={{ clipPath: OCTAGON_CLIP }}
                >
                  <p className={`text-xs font-serif tracking-[0.35em] mb-2 ${d.accent}`}>{ev.num}</p>
                  <h3 className="text-2xl sm:text-3xl font-serif tracking-wide mb-3">{ev.title}</h3>
                  <p className={`text-xs font-semibold uppercase tracking-[0.22em] mb-1.5 ${d.accent}`}>
                    {formatDate(ev.date)}
                  </p>
                  <p className="text-sm mb-5">Pukul {ev.time || '-'} WIB</p>
                  <div className="w-12 h-px mx-auto mb-5" style={{ backgroundColor: d.stroke }} />
                  <p className={`text-xs sm:text-sm leading-relaxed mb-8 ${d.muted}`}>{ev.loc}</p>

                  <div className="mt-auto flex flex-col gap-2.5">
                    {ev.link && (
                      <a
                        href={ev.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full py-3.5 text-[10px] font-bold uppercase tracking-[0.26em] transition-colors ${d.btn}`}
                        style={{ clipPath: OCTAGON_CLIP_SM }}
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
                        className={`w-full py-3.5 border text-[10px] font-bold uppercase tracking-[0.26em] transition-colors ${d.btnOutline}`}
                      >
                        Simpan Kalender
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {tierCfg.allowHouseRules && rules.length > 0 && (
          <div className={`mt-14 pt-10 border-t ${d.lacquerBorder} text-center`}>
            <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-2 ${d.lacquerAccent}`}>
              Etiquette
            </p>
            <h3 className="text-2xl sm:text-3xl font-serif tracking-wide mb-8">Tata Tertib Acara</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
              {rules.map((rule, idx) => (
                <div key={idx} className={`pt-4 border-t ${d.lacquerBorder}`}>
                  <p className={`text-xs sm:text-sm leading-relaxed ${d.lacquerMuted}`}>{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
