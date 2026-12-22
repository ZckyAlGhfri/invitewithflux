'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getCelestialPalette } from './palette';
import { CelestialPearlDivider, getRulesGridClass } from '@/components/ThemeOrnaments';

export default function CelestialEvent({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const c = getCelestialPalette(colorVariant);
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
    { title: 'Resepsi', date: data.tanggal_resepsi, time: data.waktu_resepsi, loc: data.tempat_resepsi, link: data.map_link_resepsi },
  ];

  return (
    <section id="event" className="relative px-3.5 sm:px-6 py-3 sm:py-4">
      <div className={`max-w-3xl mx-auto rounded-[2rem] sm:rounded-[2.5rem] border ${c.card} stationery-card px-6 sm:px-10 py-12 sm:py-16`}>
        <Reveal direction="up">
          <div className="text-center mb-10">
            <p className={`text-[10px] font-bold uppercase tracking-[0.36em] mb-2 ${c.accent}`}>
              Save The Date
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif italic">Rangkaian Acara</h2>
            <CelestialPearlDivider colorVariant={colorVariant} className="mt-4" />
          </div>
        </Reveal>

        {timeLeft && (
          <div className="grid grid-cols-4 gap-2 sm:gap-3.5 max-w-md mx-auto mb-10">
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((item) => (
              <div
                key={item.label}
                className={`rounded-2xl border py-3.5 sm:py-4 text-center ${c.inner}`}
              >
                <span className={`block text-2xl sm:text-3xl font-serif tabular-nums ${c.accent}`}>
                  {String(item.value || 0).padStart(2, '0')}
                </span>
                <span className={`text-[9px] uppercase tracking-[0.18em] font-semibold ${c.muted}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {events.map((ev, idx) => (
            <Reveal key={ev.title} direction="up" delay={idx * 0.08}>
              <div className={`rounded-2xl border p-6 sm:p-7 text-center h-full flex flex-col ${c.inner}`}>
                <h3 className="text-2xl sm:text-3xl font-serif italic mb-3">{ev.title}</h3>
                <p className={`text-[11px] font-bold uppercase tracking-[0.2em] mb-1 ${c.accent}`}>
                  {formatDate(ev.date)}
                </p>
                <p className="text-sm font-medium mb-4">Pukul {ev.time || '-'} WIB</p>
                <div className={`w-10 h-px mx-auto mb-4 ${c.divider}`} />
                <p className={`text-xs leading-relaxed mb-6 ${c.muted}`}>{ev.loc}</p>

                <div className="mt-auto flex flex-col gap-2.5">
                  {ev.link && (
                    <a
                      href={ev.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] transition-colors ${c.btn}`}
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
                      className={`w-full py-3 rounded-full border text-[10px] font-bold uppercase tracking-[0.22em] transition-colors ${c.btnOutline}`}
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
          <div className={`mt-10 pt-9 border-t ${c.archBorder}`}>
            <div className="text-center mb-6">
              <p className={`text-[10px] font-bold uppercase tracking-[0.3em] mb-1 ${c.accent}`}>
                Catatan Tamu
              </p>
              <h3 className="text-2xl font-serif italic">Tata Tertib Acara</h3>
            </div>
            <div className={getRulesGridClass(rules.length)}>
              {rules.map((rule, idx) => (
                <div key={idx} className={`rounded-2xl border p-4 text-center flex items-center justify-center ${c.inner}`}>
                  <p className={`text-xs leading-relaxed ${c.muted}`}>{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
