'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { BotanicalWatercolorCorners, BotanicalDivider, getRulesGridClass } from '@/components/ThemeOrnaments';

const PALETTES = {
  sage: { card: 'bg-[#FCFDFB] border-[#D7E2D1]', inner: 'bg-[#F5F8F2] border-[#DDE7D8]', textMain: 'text-[#243628]', textMuted: 'text-[#556B59]', accent: 'text-[#4F6E52]', border: 'border-[#CEDBC6]', btn: 'bg-[#2E4632] text-white hover:bg-[#3F5E44]', btnOutline: 'border-[#2E4632] text-[#2E4632] hover:bg-[#2E4632] hover:text-white' },
  terracotta: { card: 'bg-[#FFFCFA] border-[#EBD1C1]', inner: 'bg-[#FAF3EE] border-[#EBD4C6]', textMain: 'text-[#4A261A]', textMuted: 'text-[#7E5445]', accent: 'text-[#A85032]', border: 'border-[#E6C7B5]', btn: 'bg-[#8F4026] text-white hover:bg-[#A64E31]', btnOutline: 'border-[#8F4026] text-[#8F4026] hover:bg-[#8F4026] hover:text-white' },
  blush: { card: 'bg-[#FFFCFD] border-[#EDD5DC]', inner: 'bg-[#FAF3F5] border-[#EDD5DC]', textMain: 'text-[#4A2934]', textMuted: 'text-[#825966]', accent: 'text-[#A05069]', border: 'border-[#E8CCD4]', btn: 'bg-[#7E3F53] text-white hover:bg-[#944D64]', btnOutline: 'border-[#7E3F53] text-[#7E3F53] hover:bg-[#7E3F53] hover:text-white' },
  olive: { card: 'bg-[#FDFDF9] border-[#DCE0C7]', inner: 'bg-[#F5F6EE] border-[#DCE0C7]', textMain: 'text-[#31361F]', textMuted: 'text-[#666C4D]', accent: 'text-[#5E6831]', border: 'border-[#D1D5BA]', btn: 'bg-[#4B5326] text-white hover:bg-[#5E6831]', btnOutline: 'border-[#4B5326] text-[#4B5326] hover:bg-[#4B5326] hover:text-white' },
  eucalyptus: { card: 'bg-[#FAFCFC] border-[#CFE0DF]', inner: 'bg-[#F1F6F6] border-[#CFE0DF]', textMain: 'text-[#213636]', textMuted: 'text-[#4F6B6B]', accent: 'text-[#3D6666]', border: 'border-[#C4D7D6]', btn: 'bg-[#2E5252] text-white hover:bg-[#3B6868]', btnOutline: 'border-[#2E5252] text-[#2E5252] hover:bg-[#2E5252] hover:text-white' },
  cinnamon: { card: 'bg-[#FDFBF9] border-[#E0CEBF]', inner: 'bg-[#F7F1EC] border-[#E0CEBF]', textMain: 'text-[#40281B]', textMuted: 'text-[#755340]', accent: 'text-[#7A4B33]', border: 'border-[#D7C0AD]', btn: 'bg-[#633B27] text-white hover:bg-[#7A4B33]', btnOutline: 'border-[#633B27] text-[#633B27] hover:bg-[#633B27] hover:text-white' },
};

export default function BotanicalEvent({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const c = PALETTES[colorVariant] || PALETTES.sage;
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
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card overflow-hidden relative`}>
        <div className="px-6 sm:px-10 md:px-12 pt-12 sm:pt-16 pb-6 relative z-10">
          <div className="text-center mb-10 sm:mb-12">
            <Reveal direction="down">
              <span className={`text-[10px] font-bold uppercase tracking-[0.35em] ${c.accent} block mb-2`}>
                Save The Date
              </span>
              <h2 className={`text-3xl sm:text-4xl font-serif ${c.textMain}`}>Rangkaian Acara</h2>
              <BotanicalDivider colorVariant={colorVariant} />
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
                <div key={item.label} className={`py-3 sm:py-4 rounded-2xl border ${c.inner} text-center`}>
                  <p className={`text-xl sm:text-3xl font-serif font-semibold ${c.textMain} tabular-nums`}>
                    {String(item.value || 0).padStart(2, '0')}
                  </p>
                  <p className={`text-[9px] sm:text-[10px] uppercase tracking-[0.18em] ${c.textMuted} font-semibold mt-0.5`}>
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {events.map((ev, i) => (
              <Reveal key={ev.title} direction="up" delay={i * 0.08}>
                <div className={`p-6 sm:p-7 rounded-[1.75rem] border ${c.inner} text-center h-full flex flex-col`}>
                  <h3 className={`text-2xl font-serif ${c.textMain} mb-3`}>{ev.title}</h3>
                  <p className={`text-[10px] font-bold uppercase tracking-[0.2em] ${c.accent} mb-1`}>
                    {formatDate(ev.date)}
                  </p>
                  <p className={`text-base font-serif italic ${c.textMain} mb-4`}>
                    Pukul {ev.time || '-'} WIB
                  </p>
                  <p className={`text-xs sm:text-sm ${c.textMuted} mb-6 leading-relaxed`}>{ev.loc}</p>

                  <div className="mt-auto flex flex-col gap-2.5">
                    {ev.link && (
                      <a
                        href={ev.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full py-2.5 px-4 rounded-full border text-[10px] font-bold uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${c.btnOutline}`}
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
                        className={`w-full py-2.5 px-4 rounded-full text-[10px] font-bold uppercase tracking-[0.18em] transition-colors whitespace-nowrap ${c.btn}`}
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
            <div className={`mt-12 pt-10 border-t ${c.border}`}>
              <h3 className={`text-xl sm:text-2xl font-serif ${c.textMain} text-center mb-6`}>Tata Tertib Acara</h3>
              <div className={getRulesGridClass(rules.length)}>
                {rules.map((rule, idx) => (
                  <div key={idx} className={`p-4 rounded-2xl border ${c.inner} text-center flex items-center justify-center`}>
                    <p className={`text-xs ${c.textMuted} leading-relaxed`}>{rule.text}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <BotanicalWatercolorCorners colorVariant={colorVariant} className="-mt-6 sm:-mt-10 -mb-2" />
      </div>
    </section>
  );
}
