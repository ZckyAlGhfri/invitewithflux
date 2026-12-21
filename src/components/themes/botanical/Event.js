'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { BotanicalCornerFrame, BotanicalDivider, getRulesGridClass } from '@/components/ThemeOrnaments';

const PALETTES = {
  sage: { textMain: 'text-[#253629]', textMuted: 'text-[#5A6E5E]', accent: 'text-[#5B7B5E]', border: 'border-[#CEDBC6]', card: 'bg-[#F4F6F1]', btn: 'bg-[#2E4632] text-white hover:bg-[#3F5E44]', btnOutline: 'border-[#2E4632] text-[#2E4632] hover:bg-[#2E4632] hover:text-white' },
  terracotta: { textMain: 'text-[#4A261A]', textMuted: 'text-[#7E5445]', accent: 'text-[#B55939]', border: 'border-[#E6C7B5]', card: 'bg-[#FAF3EE]', btn: 'bg-[#8F4026] text-white hover:bg-[#A64E31]', btnOutline: 'border-[#8F4026] text-[#8F4026] hover:bg-[#8F4026] hover:text-white' },
  blush: { textMain: 'text-[#4A2934]', textMuted: 'text-[#825966]', accent: 'text-[#B35D76]', border: 'border-[#E8CCD4]', card: 'bg-[#FAF4F5]', btn: 'bg-[#7E3F53] text-white hover:bg-[#944D64]', btnOutline: 'border-[#7E3F53] text-[#7E3F53] hover:bg-[#7E3F53] hover:text-white' },
  olive: { textMain: 'text-[#31361F]', textMuted: 'text-[#666C4D]', accent: 'text-[#6F7B38]', border: 'border-[#D1D5BA]', card: 'bg-[#F5F5EE]', btn: 'bg-[#4B5326] text-white hover:bg-[#5E6831]', btnOutline: 'border-[#4B5326] text-[#4B5326] hover:bg-[#4B5326] hover:text-white' },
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
    {
      title: 'Akad Nikah',
      date: data.tanggal_akad,
      time: data.waktu_akad,
      loc: data.tempat_akad,
      link: data.map_link_akad,
    },
    {
      title: 'Resepsi Pernikahan',
      date: data.tanggal_resepsi,
      time: data.waktu_resepsi,
      loc: data.tempat_resepsi,
      link: data.map_link_resepsi,
    },
  ];

  return (
    <section id="event" className="py-20 sm:py-24 px-5 sm:px-6 bg-white texture-paper relative overflow-hidden">
      <BotanicalCornerFrame colorVariant={colorVariant} variant="section" />
      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-12 sm:mb-16">
          <Reveal direction="down">
            <span className={`text-[11px] font-bold uppercase tracking-[0.35em] ${c.accent} block mb-3`}>
              Save The Date
            </span>
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-serif ${c.textMain}`}>Rangkaian Acara</h2>
            <BotanicalDivider colorVariant={colorVariant} />
          </Reveal>
        </div>

        {timeLeft && (
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4 max-w-md mx-auto mb-12 sm:mb-16">
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className={`py-3.5 sm:py-4 rounded-2xl border ${c.border} ${c.card} texture-paper text-center shadow-sm`}
              >
                <p className={`text-xl sm:text-3xl font-serif font-bold ${c.textMain} tabular-nums`}>
                  {String(item.value || 0).padStart(2, '0')}
                </p>
                <p className={`text-[9px] sm:text-[10px] uppercase tracking-widest ${c.textMuted} font-bold mt-1`}>
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {events.map((ev, i) => (
            <Reveal key={ev.title} direction={i === 0 ? 'left' : 'right'}>
              <div className={`p-8 md:p-10 rounded-[2rem] border ${c.border} ${c.card} text-center h-full flex flex-col`}>
                <h3 className={`text-3xl font-serif ${c.textMain} mb-4`}>{ev.title}</h3>
                <p className={`text-xs font-bold uppercase tracking-widest ${c.accent} mb-1`}>
                  {formatDate(ev.date)}
                </p>
                <p className={`text-lg font-serif italic ${c.textMain} mb-6`}>
                  Pukul {ev.time || '-'} WIB
                </p>
                <p className={`text-sm ${c.textMuted} mb-8 leading-relaxed max-w-sm mx-auto`}>{ev.loc}</p>

                <div className="mt-auto flex flex-col sm:flex-row gap-3 justify-center">
                  {ev.link && (
                    <a
                      href={ev.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`px-6 py-3 rounded-xl border text-[11px] font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${c.btnOutline}`}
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
                      className={`px-6 py-3 rounded-xl text-[11px] font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${c.btn}`}
                    >
                      Simpan Kalender
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        {tierCfg.allowHouseRules && parsedRules.length > 0 && (
          <div className={`mt-20 pt-16 border-t ${c.border}`}>
            <h3 className={`text-2xl font-serif ${c.textMain} text-center mb-10`}>Tata Tertib Acara</h3>
            <div className={getRulesGridClass(parsedRules.length)}>
              {parsedRules.map((rule, idx) => (
                <div key={idx} className={`p-4 sm:p-5 rounded-2xl border ${c.border} ${c.card} texture-paper text-center flex items-center justify-center shadow-sm`}>
                  <p className={`text-xs sm:text-sm ${c.textMuted} leading-relaxed`}>{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
