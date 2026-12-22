'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getClassicPalette } from './palette';
import { ClassicCornerTicks, ClassicOrnamentDivider, getRulesGridClass } from '@/components/ThemeOrnaments';

export default function Event({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const c = getClassicPalette(colorVariant);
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
  const rules = Array.isArray(parsedRules) ? parsedRules.slice(0, tierCfg.maxHouseRules || 0) : [];

  const generateGCalLink = (title, date, time, location) => {
    if (!date || !time) return '#';
    try {
      const startDt = new Date(`${date}T${time}:00+07:00`);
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
    { title: 'Akad Nikah', date: data.tanggal_akad, time: data.waktu_akad, loc: data.tempat_akad, link: data.map_link_akad },
    { title: 'Resepsi Pernikahan', date: data.tanggal_resepsi, time: data.waktu_resepsi, loc: data.tempat_resepsi, link: data.map_link_resepsi },
  ];

  return (
    <section id="event" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto border ${c.card} p-2.5 sm:p-3 stationery-card`}>
        <div className={`relative border ${c.frame} px-6 sm:px-10 py-12 sm:py-16`}>
          <ClassicCornerTicks borderClass={c.tick} />
          <div className="text-center mb-10 sm:mb-12">
            <Reveal direction="down">
              <p className={`text-[10px] font-bold uppercase tracking-[0.38em] ${c.accent} mb-2`}>
                Save The Date
              </p>
              <h2 className={`text-3xl sm:text-4xl font-serif ${c.main}`}>Rangkaian Acara</h2>
              <ClassicOrnamentDivider colorClass={c.accent} />
            </Reveal>
          </div>

          {timeLeft && (
            <div className="grid grid-cols-4 gap-2 sm:gap-3.5 max-w-md mx-auto mb-10 sm:mb-12">
              {[
                { label: 'Hari', value: timeLeft.days },
                { label: 'Jam', value: timeLeft.hours },
                { label: 'Menit', value: timeLeft.minutes },
                { label: 'Detik', value: timeLeft.seconds },
              ].map((item) => (
                <div key={item.label} className={`py-3 sm:py-4 border ${c.inner} text-center`}>
                  <p className={`text-xl sm:text-3xl font-serif ${c.main} tabular-nums`}>
                    {String(item.value || 0).padStart(2, '0')}
                  </p>
                  <p className={`text-[9px] sm:text-[10px] uppercase tracking-[0.2em] ${c.muted} font-semibold mt-0.5`}>
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {events.map((ev, idx) => (
              <Reveal key={ev.title} direction="up" delay={idx * 0.08}>
                <div className={`p-6 sm:p-7 border ${c.inner} text-center h-full flex flex-col`}>
                  <h3 className={`text-2xl font-serif ${c.main} mb-3`}>{ev.title}</h3>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${c.accent} mb-1`}>
                    {formatDate(ev.date)}
                  </p>
                  <p className={`text-base font-serif italic ${c.main} mb-4`}>
                    Pukul {ev.time || '-'} WIB
                  </p>
                  <p className={`text-xs sm:text-sm ${c.muted} mb-6 leading-relaxed`}>{ev.loc}</p>

                  <div className="mt-auto flex flex-col gap-2.5">
                    {ev.link && (
                      <a
                        href={ev.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full py-2.5 px-4 border text-[10px] font-bold uppercase tracking-[0.2em] transition-colors whitespace-nowrap ${c.btnOutline}`}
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
                        className={`w-full py-2.5 px-4 text-[10px] font-bold uppercase tracking-[0.2em] transition-colors whitespace-nowrap ${c.btn}`}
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
            <div className={`mt-12 pt-10 border-t ${c.frame}`}>
              <h3 className={`text-xl sm:text-2xl font-serif ${c.main} text-center mb-6`}>Tata Tertib Acara</h3>
              <div className={getRulesGridClass(rules.length)}>
                {rules.map((rule, idx) => (
                  <div key={idx} className={`p-4 border ${c.inner} text-center flex items-center justify-center`}>
                    <p className={`text-xs ${c.muted} leading-relaxed`}>{rule.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}