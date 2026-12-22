'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getRulesGridClass } from '@/components/ThemeOrnaments';

const PALETTES = {
  teak: { bg: 'bg-[#231A14]', textMain: 'text-[#F8EFE2]', textMuted: 'text-[#CBBBA6]', accent: 'text-[#D6A65A]', border: 'border-[#C89B54]/40', card: 'bg-[#1D1510]', btn: 'bg-[#C89B54] text-[#1D1510] hover:bg-[#D9AC65]', btnOutline: 'border-[#C89B54] text-[#D6A65A] hover:bg-[#C89B54] hover:text-[#1D1510]' },
  'ivory-gold': { bg: 'bg-white', textMain: 'text-[#2D2216]', textMuted: 'text-[#6D5B47]', accent: 'text-[#B2832A]', border: 'border-[#C59B43]/45', card: 'bg-[#F8F3EA]', btn: 'bg-[#2D2216] text-[#F8F3EA] hover:bg-[#463624]', btnOutline: 'border-[#2D2216] text-[#2D2216] hover:bg-[#2D2216] hover:text-white' },
  'indigo-batik': { bg: 'bg-[#151F34]', textMain: 'text-[#F3F4F8]', textMuted: 'text-[#B0BED4]', accent: 'text-[#E1B66B]', border: 'border-[#D3A85E]/40', card: 'bg-[#101829]', btn: 'bg-[#E1B66B] text-[#101829] hover:bg-[#ECC57F]', btnOutline: 'border-[#E1B66B] text-[#E1B66B] hover:bg-[#E1B66B] hover:text-[#101829]' },
  maroon: { bg: 'bg-[#331419]', textMain: 'text-[#FAF2EB]', textMuted: 'text-[#D8BFC2]', accent: 'text-[#E3B56C]', border: 'border-[#D4A359]/40', card: 'bg-[#2A1014]', btn: 'bg-[#E3B56C] text-[#2A1014] hover:bg-[#F0C682]', btnOutline: 'border-[#E3B56C] text-[#E3B56C] hover:bg-[#E3B56C] hover:text-[#2A1014]' },
  'emerald-keraton': { bg: 'bg-[#172E25]', textMain: 'text-[#F3F2EA]', textMuted: 'text-[#BCC9C1]', accent: 'text-[#DFBD78]', border: 'border-[#D8B268]/40', card: 'bg-[#10201A]', btn: 'bg-[#DFBD78] text-[#10201A] hover:bg-[#ECD094]', btnOutline: 'border-[#DFBD78] text-[#DFBD78] hover:bg-[#DFBD78] hover:text-[#10201A]' },
};

export default function HeritageEvent({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const c = PALETTES[colorVariant] || PALETTES.teak;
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
    {
      title: 'Akad Nikah / Pemberkatan',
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
    <section id="event" className="py-16 sm:py-24 px-4 sm:px-6 bg-transparent">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <Reveal direction="down">
            <span className={`text-[11px] font-bold uppercase tracking-[0.4em] ${c.accent} block mb-3`}>
              Waktu &amp; Tempat
            </span>
            <h2 className={`text-3xl sm:text-4xl md:text-5xl font-serif ${c.textMain}`}>Prosesi Acara</h2>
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
              <div key={item.label} className={`py-3.5 sm:py-4 border ${c.border} ${c.card} text-center`}>
                <p className={`text-xl sm:text-3xl font-serif font-bold ${c.accent} tabular-nums`}>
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
              <div className={`p-8 md:p-10 border ${c.border} ${c.card} text-center h-full flex flex-col`}>
                <h3 className={`text-2xl md:text-3xl font-serif ${c.textMain} mb-4`}>{ev.title}</h3>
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
                      className={`px-6 py-3 border text-[11px] font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${c.btnOutline}`}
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
                      className={`px-6 py-3 text-[11px] font-bold uppercase tracking-widest transition-colors whitespace-nowrap ${c.btn}`}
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
          <div className={`mt-20 pt-16 border-t ${c.border}`}>
            <h3 className={`text-2xl font-serif ${c.textMain} text-center mb-10`}>Tata Tertib Acara</h3>
            <div className={getRulesGridClass(rules.length)}>
              {rules.map((rule, idx) => (
                <div key={idx} className={`p-4 sm:p-5 border ${c.border} ${c.card} text-center flex items-center justify-center`}>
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
