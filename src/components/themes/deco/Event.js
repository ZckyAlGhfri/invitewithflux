'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getDecoPalette } from './palette';
import { getRulesGridClass } from '@/components/ThemeOrnaments';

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
    { title: 'Akad / Pemberkatan', date: data.tanggal_akad, time: data.waktu_akad, loc: data.tempat_akad, link: data.map_link_akad },
    { title: 'Gala Resepsi', date: data.tanggal_resepsi, time: data.waktu_resepsi, loc: data.tempat_resepsi, link: data.map_link_resepsi },
  ];

  return (
    <section id="event" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-semibold uppercase tracking-[0.4em] mb-2 ${d.brass}`}>
              Save The Date
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif tracking-wide">Momen Perayaan</h2>
            <svg viewBox="0 0 140 24" className="w-32 h-6 mx-auto mt-4" fill="none" aria-hidden="true">
              <path d="M4 12h44M92 12h44" stroke={d.stroke} strokeWidth="1" opacity="0.55" />
              <path d="M56 12L70 2l14 10-14 10-14-10z" stroke={d.stroke} strokeWidth="1.2" />
              <path d="M63 12L70 7l7 5-7 5-7-5z" fill={d.stroke} opacity="0.85" />
            </svg>
          </div>
        </Reveal>

        {timeLeft && (
          <div className="grid grid-cols-4 gap-2 sm:gap-4 max-w-md mx-auto mb-12">
            {[
              { label: 'Hari', value: timeLeft.days },
              { label: 'Jam', value: timeLeft.hours },
              { label: 'Menit', value: timeLeft.minutes },
              { label: 'Detik', value: timeLeft.seconds },
            ].map((item) => (
              <div key={item.label} className={`border py-4 text-center ${d.card}`}>
                <span className={`block text-2xl sm:text-3xl font-serif tabular-nums ${d.brass}`}>
                  {String(item.value || 0).padStart(2, '0')}
                </span>
                <span className={`text-[9px] uppercase tracking-[0.22em] font-semibold ${d.muted}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((ev, idx) => (
            <Reveal key={ev.title} direction="up" delay={idx * 0.1}>
              <div className={`relative border p-8 sm:p-9 text-center h-full flex flex-col ${d.card}`}>
                <span className={`absolute -top-px -left-px w-3.5 h-3.5 border-t border-l ${d.borderStrong}`} />
                <span className={`absolute -top-px -right-px w-3.5 h-3.5 border-t border-r ${d.borderStrong}`} />
                <span className={`absolute -bottom-px -left-px w-3.5 h-3.5 border-b border-l ${d.borderStrong}`} />
                <span className={`absolute -bottom-px -right-px w-3.5 h-3.5 border-b border-r ${d.borderStrong}`} />

                <h3 className="text-3xl font-serif tracking-wide mb-3">{ev.title}</h3>
                <p className={`text-[11px] font-semibold uppercase tracking-[0.24em] mb-1.5 ${d.brass}`}>
                  {formatDate(ev.date)}
                </p>
                <p className="text-base font-light mb-5">Pukul {ev.time || '-'} WIB</p>
                <div className={`w-12 h-px mx-auto mb-5 ${d.line}`} />
                <p className={`text-xs sm:text-sm leading-relaxed mb-8 ${d.muted}`}>{ev.loc}</p>

                <div className="mt-auto flex flex-col gap-3">
                  {ev.link && (
                    <a
                      href={ev.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 text-[10px] font-bold uppercase tracking-[0.24em] transition-colors ${d.btn}`}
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
                      className={`w-full py-3.5 border text-[10px] font-bold uppercase tracking-[0.24em] transition-colors ${d.btnOutline}`}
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
          <div className={`mt-14 pt-10 border-t ${d.border}`}>
            <div className="text-center mb-8">
              <p className={`text-[10px] font-semibold uppercase tracking-[0.38em] mb-1.5 ${d.brass}`}>
                Protokol Gala
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif tracking-wide">Tata Tertib Acara</h3>
            </div>
            <div className={getRulesGridClass(rules.length)}>
              {rules.map((rule, idx) => (
                <div key={idx} className={`border p-5 text-center flex items-center justify-center ${d.inner}`}>
                  <p className={`text-xs sm:text-sm leading-relaxed ${d.muted}`}>{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
