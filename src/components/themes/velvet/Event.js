'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getVelvetPalette } from './palette';
import { VelvetArchCrest, getRulesGridClass } from '@/components/ThemeOrnaments';

export default function VelvetEvent({ data, timeLeft, colorVariant }) {
  if (!data) return null;
  const v = getVelvetPalette(colorVariant);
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
    { title: 'Resepsi Malam', date: data.tanggal_resepsi, time: data.waktu_resepsi, loc: data.tempat_resepsi, link: data.map_link_resepsi },
  ];

  return (
    <section id="event" className="relative px-4 sm:px-6 py-12 sm:py-16">
      <div className="max-w-4xl mx-auto">
        <Reveal direction="up">
          <div className="text-center mb-12">
            <p className={`text-[10px] font-bold uppercase tracking-[0.4em] mb-2 ${v.brass}`}>
              Save The Date
            </p>
            <h2 className="text-3xl sm:text-5xl font-serif italic">Momen Perayaan</h2>
            <VelvetArchCrest colorVariant={colorVariant} className="mt-4" />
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
              <div
                key={item.label}
                className={`border rounded-xl py-4 text-center stationery-card-dark ${v.card}`}
              >
                <span className={`block text-2xl sm:text-3xl font-serif tabular-nums ${v.brass}`}>
                  {String(item.value || 0).padStart(2, '0')}
                </span>
                <span className={`text-[9px] uppercase tracking-[0.2em] font-semibold ${v.muted}`}>
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {events.map((ev, idx) => (
            <Reveal key={ev.title} direction="up" delay={idx * 0.1}>
              <div className={`border rounded-t-[2.5rem] rounded-b-2xl p-8 sm:p-9 text-center h-full flex flex-col stationery-card-dark ${v.card}`}>
                <h3 className="text-3xl font-serif italic mb-3">{ev.title}</h3>
                <p className={`text-[11px] font-bold uppercase tracking-[0.24em] mb-1.5 ${v.brass}`}>
                  {formatDate(ev.date)}
                </p>
                <p className="text-base font-light mb-5">Pukul {ev.time || '-'} WIB</p>
                <div className={`w-10 h-px mx-auto mb-5 ${v.line}`} />
                <p className={`text-xs sm:text-sm leading-relaxed mb-8 ${v.muted}`}>{ev.loc}</p>

                <div className="mt-auto flex flex-col gap-3">
                  {ev.link && (
                    <a
                      href={ev.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full py-3.5 rounded-full text-[10px] font-bold uppercase tracking-[0.22em] transition-colors ${v.btn}`}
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
                      className={`w-full py-3.5 rounded-full border text-[10px] font-bold uppercase tracking-[0.22em] transition-colors ${v.btnOutline}`}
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
          <div className={`mt-14 pt-10 border-t ${v.border}`}>
            <div className="text-center mb-8">
              <p className={`text-[10px] font-bold uppercase tracking-[0.38em] mb-1.5 ${v.brass}`}>
                House Rules
              </p>
              <h3 className="text-2xl sm:text-3xl font-serif italic">Tata Tertib Acara</h3>
            </div>
            <div className={getRulesGridClass(rules.length)}>
              {rules.map((rule, idx) => (
                <div key={idx} className={`border rounded-xl p-5 text-center flex items-center justify-center ${v.inner}`}>
                  <p className={`text-xs sm:text-sm leading-relaxed ${v.muted}`}>{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
