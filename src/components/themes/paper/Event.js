'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getPaperPalette } from './palette';
import { getRulesGridClass } from '@/components/ThemeOrnaments';

export default function PaperEvent({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const p = getPaperPalette(colorVariant);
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
    { title: 'Resepsi Pernikahan', date: data.tanggal_resepsi, time: data.waktu_resepsi, loc: data.tempat_resepsi, link: data.map_link_resepsi },
  ];

  return (
    <section id="event" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] uppercase tracking-[0.34em] mb-2 ${p.accent}`}>Rangkaian Acara</p>
            <h2 className="text-3xl sm:text-5xl font-serif font-normal">Save The Date</h2>
            <div className={`w-12 h-px mx-auto mt-5 ${p.line}`} />
          </div>
        </Reveal>

        {timeLeft && (
          <div className={`grid grid-cols-4 border max-w-md mx-auto mb-12 divide-x ${p.sheet} ${p.rule}`}>
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label} className="py-4 text-center">
                <span className="block text-2xl sm:text-3xl font-serif tabular-nums">
                  {String(item.value || 0).padStart(2, '0')}
                </span>
                <span className={`text-[9px] uppercase tracking-[0.22em] ${p.muted}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((ev, idx) => (
            <Reveal key={ev.title} direction="up" delay={idx * 0.1}>
              <div className={`border p-8 sm:p-10 text-center h-full flex flex-col ${p.sheet}`}>
                <p className={`text-[10px] uppercase tracking-[0.3em] mb-2 ${p.accent}`}>0{idx + 1}</p>
                <h3 className="text-2xl sm:text-3xl font-serif font-normal mb-3">{ev.title}</h3>
                <p className={`text-xs uppercase tracking-[0.2em] mb-1.5 ${p.ink}`}>{formatDate(ev.date)}</p>
                <p className={`text-sm mb-5 ${p.muted}`}>Pukul {ev.time || '-'} WIB</p>
                <div className={`w-8 h-px mx-auto mb-5 ${p.line}`} />
                <p className={`text-xs sm:text-sm leading-relaxed mb-8 ${p.muted}`}>{ev.loc}</p>

                <div className="mt-auto flex flex-col gap-2.5">
                  {ev.link && (
                    <a
                      href={ev.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 text-[10px] font-semibold uppercase tracking-[0.24em] transition-colors ${p.btn}`}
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
                      className={`w-full py-3.5 border text-[10px] font-semibold uppercase tracking-[0.24em] transition-colors ${p.btnOutline}`}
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
          <div className={`mt-14 pt-10 border-t ${p.rule}`}>
            <div className="text-center mb-8">
              <p className={`text-[10px] uppercase tracking-[0.32em] mb-1.5 ${p.accent}`}>Catatan Tamu</p>
              <h3 className="text-2xl sm:text-3xl font-serif font-normal">Tata Tertib Acara</h3>
            </div>
            <div className={getRulesGridClass(rules.length)}>
              {rules.map((rule, idx) => (
                <div key={idx} className={`border p-5 text-center flex items-center justify-center ${p.soft}`}>
                  <p className={`text-xs sm:text-sm leading-relaxed ${p.muted}`}>{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
