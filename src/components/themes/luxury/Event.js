'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getLuxuryPalette } from './palette';
import { LuxuryGoldHairline, getRulesGridClass } from '@/components/ThemeOrnaments';

export default function Event({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const c = getLuxuryPalette(colorVariant);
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
    { title: 'Resepsi', date: data.tanggal_resepsi, time: data.waktu_resepsi, loc: data.tempat_resepsi, link: data.map_link_resepsi },
  ];

  return (
    <section id="event" className="relative py-20 sm:py-28 px-5 sm:px-6 bg-transparent text-[#F5F0E6]">
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <Reveal direction="down">
            <span className={`text-[10px] font-bold tracking-[0.4em] uppercase ${c.accent} mb-3 block`}>
              Save The Date
            </span>
            <h2 className="text-3xl sm:text-5xl font-serif italic text-[#F5F0E6]">
              Momen Bersejarah
            </h2>
            <LuxuryGoldHairline colorClass={c.via} />
          </Reveal>
        </div>

        {timeLeft && (
          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-lg mx-auto mb-14 sm:mb-16">
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((time, idx) => (
              <Reveal key={idx} direction="up" delay={idx * 0.06}>
                <div className={`py-4 sm:py-5 bg-white/[0.035] backdrop-blur-md border ${c.border} rounded-2xl sm:rounded-3xl flex flex-col items-center justify-center stationery-card-dark`}>
                  <span className={`text-2xl sm:text-4xl font-serif ${c.accent} mb-0.5 tabular-nums`}>
                    {String(time.value || 0).padStart(2, '0')}
                  </span>
                  <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.2em] text-[#C8C2B8]/65 font-semibold">
                    {time.label}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {events.map((ev, idx) => (
            <Reveal key={ev.title} direction="up" delay={idx * 0.1}>
              <div className={`bg-white/[0.03] backdrop-blur-sm border ${c.border} p-8 sm:p-10 rounded-[2rem] text-center stationery-card-dark flex flex-col h-full`}>
                <h3 className="text-3xl sm:text-4xl font-serif italic text-[#F5F0E6] mb-4">{ev.title}</h3>
                <p className={`${c.accent} font-bold uppercase tracking-[0.24em] text-[10px] sm:text-xs mb-1.5`}>
                  {formatDate(ev.date)}
                </p>
                <p className="text-lg sm:text-xl text-[#F5F0E6]/90 font-light mb-5">
                  Pukul {ev.time || '-'} WIB
                </p>
                <div className={`w-10 h-px ${c.line} mx-auto mb-5`} />
                <p className="text-[#C8C2B8]/75 text-xs sm:text-sm leading-relaxed mb-8 max-w-sm mx-auto">
                  {ev.loc}
                </p>

                <div className="mt-auto flex flex-col gap-3">
                  {ev.link && (
                    <a
                      href={ev.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 px-6 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] transition-colors ${c.btn}`}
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
                      className={`w-full py-3.5 px-6 rounded-full border text-[10px] font-bold uppercase tracking-[0.22em] transition-colors ${c.btnOutline}`}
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
          <div className={`mt-16 pt-12 border-t ${c.border}`}>
            <div className="text-center mb-8">
              <p className={`text-[10px] font-bold tracking-[0.38em] uppercase ${c.accent} mb-2`}>
                House Rules
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif italic text-[#F5F0E6]">
                Tata Tertib Acara
              </h3>
            </div>
            <div className={getRulesGridClass(rules.length)}>
              {rules.map((rule, idx) => (
                <div
                  key={idx}
                  className={`p-5 rounded-2xl bg-white/[0.03] border ${c.border} text-center flex items-center justify-center`}
                >
                  <p className="text-[#C8C2B8]/80 text-xs sm:text-sm leading-relaxed">{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}