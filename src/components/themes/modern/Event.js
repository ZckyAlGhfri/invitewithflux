'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getRulesGridClass } from '@/components/ThemeOrnaments';

function generateGCalLink(title, date, time, location) {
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
}

function ModernEventCard({
  title,
  date,
  time,
  loc,
  link,
  coupleLabel,
  allowSaveCalendar,
  style,
}) {
  const parsedDate = date ? new Date(date) : null;
  const day = parsedDate && !isNaN(parsedDate) ? parsedDate.getDate() : '--';
  const monthYear =
    parsedDate && !isNaN(parsedDate)
      ? parsedDate.toLocaleDateString('id-ID', { month: 'short', year: 'numeric' }).toUpperCase()
      : 'SEGERA';

  return (
    <div
      className={`group relative bg-stone-900 p-7 sm:p-9 border-t-4 ${style.border} border-x border-b border-white/10 transition-all duration-300 h-full flex flex-col`}
    >
      <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/50 mb-8">
        {title}
      </h3>
      <div className="flex items-start gap-4 mb-8">
        <span className="text-6xl sm:text-7xl font-black leading-none tracking-tighter text-white tabular-nums">
          {day}
        </span>
        <div className="flex flex-col pt-1">
          <span className={`text-base sm:text-lg font-bold ${style.textMain}`}>{monthYear}</span>
          <span className="text-xs font-medium text-white/60 uppercase tracking-widest mt-0.5">
            {time || '-'} WIB
          </span>
        </div>
      </div>
      <p className="text-sm font-medium text-white/85 leading-relaxed mb-10 flex-1">{loc}</p>
      <div className="flex flex-col gap-2.5 mt-auto">
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block w-full py-3.5 border border-white/25 text-white text-center text-[10px] font-black uppercase tracking-[0.25em] hover:bg-white hover:text-black transition-colors"
          >
            Google Maps
          </a>
        )}
        {allowSaveCalendar && (
          <a
            href={generateGCalLink(`${title} ${coupleLabel}`, date, time, loc)}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-block w-full py-3.5 bg-white text-black text-center text-[10px] font-black uppercase tracking-[0.25em] ${style.bgHover} hover:text-white transition-colors`}
          >
            Simpan Kalender
          </a>
        )}
      </div>
    </div>
  );
}

export default function Event({ data, timeLeft, colorVariant }) {
  if (!data) return null;

  const themeStyles = {
    slate: { textMain: 'text-slate-300', border: 'border-slate-400', bgHover: 'hover:bg-slate-600' },
    indigo: { textMain: 'text-indigo-400', border: 'border-indigo-500', bgHover: 'hover:bg-indigo-600' },
    rose: { textMain: 'text-rose-400', border: 'border-rose-500', bgHover: 'hover:bg-rose-600' },
    teal: { textMain: 'text-teal-400', border: 'border-teal-400', bgHover: 'hover:bg-teal-600' },
    amber: { textMain: 'text-amber-400', border: 'border-amber-500', bgHover: 'hover:bg-amber-600' },
  };
  const c = themeStyles[colorVariant] || themeStyles.slate;
  const tierCfg = getTierConfig(data.tier);
  const coupleLabel = `${data.nama_wanita || ''} & ${data.nama_pria || ''}`.trim();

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

  return (
    <section
      id="event"
      className="py-20 sm:py-28 bg-black texture-editorial-grid text-white px-5 sm:px-6 border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
          <div className="lg:col-span-1 flex flex-col justify-center">
            <Reveal direction="down">
              <h2 className="text-4xl sm:text-5xl font-black uppercase tracking-tighter leading-none mb-8 sm:mb-10">
                Countdown <br /> <span className="text-white/25">to the day</span>
              </h2>
            </Reveal>
            {timeLeft && (
              <div className="grid grid-cols-4 lg:grid-cols-2 gap-2.5 sm:gap-3.5">
                {[
                  { l: 'Hari', v: timeLeft.days },
                  { l: 'Jam', v: timeLeft.hours },
                  { l: 'Menit', v: timeLeft.minutes },
                  { l: 'Detik', v: timeLeft.seconds },
                ].map((t, i) => (
                  <div key={i} className="bg-stone-900 p-3.5 sm:p-5 flex flex-col border border-white/10 text-center lg:text-left">
                    <span className={`text-2xl sm:text-3xl font-black tabular-nums ${c.textMain}`}>
                      {String(t.v || 0).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] uppercase font-bold tracking-widest text-white/40 mt-0.5">
                      {t.l}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          <Reveal direction="right" className="lg:col-span-1">
            <ModernEventCard
              title="Akad Nikah"
              date={data.tanggal_akad}
              time={data.waktu_akad}
              loc={data.tempat_akad}
              link={data.map_link_akad}
              coupleLabel={coupleLabel}
              allowSaveCalendar={tierCfg.allowSaveCalendar}
              style={c}
            />
          </Reveal>
          <Reveal direction="right" delay={0.15} className="lg:col-span-1">
            <ModernEventCard
              title="Resepsi"
              date={data.tanggal_resepsi}
              time={data.waktu_resepsi}
              loc={data.tempat_resepsi}
              link={data.map_link_resepsi}
              coupleLabel={coupleLabel}
              allowSaveCalendar={tierCfg.allowSaveCalendar}
              style={c}
            />
          </Reveal>
        </div>

        {tierCfg.allowHouseRules && parsedRules.length > 0 && (
          <div className="mt-16 sm:mt-20 pt-14 border-t border-white/10">
            <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white text-center mb-8 sm:mb-10">
              Tata Tertib Acara
            </h3>
            <div className={getRulesGridClass(parsedRules.length)}>
              {parsedRules.map((rule, idx) => (
                <div
                  key={idx}
                  className="bg-stone-900 border border-white/10 p-4 sm:p-6 text-center flex items-center justify-center"
                >
                  <p className="text-xs sm:text-sm text-white/75 leading-relaxed">{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}