'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getModernPalette } from './palette';
import { getRulesGridClass } from '@/components/ThemeOrnaments';

function EditorialEventCard({ title, date, time, loc, link, gcalLink, c, showGcal }) {
  const dObj = date ? new Date(date) : null;
  const dayNum = dObj ? dObj.getDate() : '--';
  const monthYear = dObj
    ? dObj.toLocaleDateString('id-ID', { month: 'long', year: 'numeric' })
    : 'Segera';
  const dayName = dObj
    ? dObj.toLocaleDateString('id-ID', { weekday: 'long' })
    : '';

  return (
    <div className="border border-white/15 bg-white/[0.025] p-7 sm:p-9 text-center h-full flex flex-col">
      <p className={`text-[10px] uppercase tracking-[0.38em] ${c.accent} mb-5`}>{title}</p>
      <p className="text-xs uppercase tracking-[0.25em] text-[#F5F0E6]/60 mb-1">{dayName}</p>
      <p className="text-6xl sm:text-7xl font-serif font-light text-[#F5F0E6] tabular-nums leading-none mb-2">
        {dayNum}
      </p>
      <p className="text-xs uppercase tracking-[0.26em] text-[#F5F0E6]/75 mb-5">{monthYear}</p>
      <div className="w-10 h-px bg-white/20 mx-auto mb-5" />
      <p className="text-base font-serif italic text-[#F5F0E6] mb-3">Pukul {time || '-'} WIB</p>
      <p className="text-xs sm:text-sm text-[#F5F0E6]/65 leading-relaxed mb-8">{loc}</p>

      <div className="mt-auto flex flex-col gap-2.5">
        {link && (
          <a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-3 border text-[10px] font-semibold uppercase tracking-[0.26em] transition-colors ${c.btnOutline}`}
          >
            Petunjuk Arah
          </a>
        )}
        {showGcal && (
          <a
            href={gcalLink}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-full py-3 text-[10px] font-semibold uppercase tracking-[0.26em] transition-colors ${c.btn}`}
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
  const c = getModernPalette(colorVariant);
  const tierCfg = getTierConfig(data.tier);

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

  return (
    <section id="event" className="py-20 sm:py-28 px-5 sm:px-6 bg-transparent">
      <div className="max-w-4xl mx-auto">
        <Reveal direction="down">
          <div className="text-center mb-12 sm:mb-14">
            <p className={`text-[10px] uppercase tracking-[0.42em] ${c.accent} mb-3`}>
              Save The Date
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif italic text-[#F5F0E6]">
              Rangkaian Acara
            </h2>
          </div>
        </Reveal>

        {timeLeft && (
          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto mb-14 border-y border-white/15 py-6">
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label} className="text-center">
                <p className={`text-2xl sm:text-4xl font-serif font-light ${c.accent} tabular-nums`}>
                  {String(item.value || 0).padStart(2, '0')}
                </p>
                <p className="text-[9px] uppercase tracking-[0.26em] text-[#F5F0E6]/50 mt-1">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          <Reveal direction="up" delay={0.08}>
            <EditorialEventCard
              title="Akad Nikah"
              date={data.tanggal_akad}
              time={data.waktu_akad}
              loc={data.tempat_akad}
              link={data.map_link_akad}
              showGcal={tierCfg.allowSaveCalendar}
              gcalLink={generateGCalLink(
                `Akad Nikah ${data.nama_wanita} & ${data.nama_pria}`,
                data.tanggal_akad,
                data.waktu_akad,
                data.tempat_akad
              )}
              c={c}
            />
          </Reveal>
          <Reveal direction="up" delay={0.16}>
            <EditorialEventCard
              title="Resepsi Pernikahan"
              date={data.tanggal_resepsi}
              time={data.waktu_resepsi}
              loc={data.tempat_resepsi}
              link={data.map_link_resepsi}
              showGcal={tierCfg.allowSaveCalendar}
              gcalLink={generateGCalLink(
                `Resepsi ${data.nama_wanita} & ${data.nama_pria}`,
                data.tanggal_resepsi,
                data.waktu_resepsi,
                data.tempat_resepsi
              )}
              c={c}
            />
          </Reveal>
        </div>

        {tierCfg.allowHouseRules && rules.length > 0 && (
          <div className="mt-16 pt-12 border-t border-white/15">
            <h3 className="text-2xl font-serif italic text-[#F5F0E6] text-center mb-8">
              Tata Tertib Acara
            </h3>
            <div className={getRulesGridClass(rules.length)}>
              {rules.map((rule, idx) => (
                <div key={idx} className="p-5 border border-white/15 bg-white/[0.02] text-center flex items-center justify-center">
                  <p className="text-xs sm:text-sm text-[#F5F0E6]/70 leading-relaxed">{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}