'use client';
import Reveal from '@/components/Reveal';
import { getTierConfig } from '@/lib/tierConfig';
import { getPaperPalette } from './palette';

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
    { num: '01', title: 'Akad / Pemberkatan', date: data.tanggal_akad, time: data.waktu_akad, loc: data.tempat_akad, link: data.map_link_akad },
    { num: '02', title: 'Resepsi Pernikahan', date: data.tanggal_resepsi, time: data.waktu_resepsi, loc: data.tempat_resepsi, link: data.map_link_resepsi },
  ];

  return (
    <section id="event" className={`relative w-full ${p.darkBand} py-20 sm:py-28`}>
      <div className="max-w-5xl mx-auto px-6 sm:px-10">
        <Reveal direction="up">
          <div className={`pb-8 border-b ${p.darkRule} flex flex-col md:flex-row md:items-end justify-between gap-6`}>
            <div>
              <p className={`text-[10px] font-semibold uppercase tracking-[0.3em] mb-2 ${p.darkAccent}`}>
                03 · Rangkaian Acara
              </p>
              <h2 className="text-4xl sm:text-6xl font-serif font-normal tracking-[-0.02em]">
                Save The Date
              </h2>
            </div>

            {timeLeft && (
              <div className="grid grid-cols-4 gap-5 sm:gap-8 text-left">
                {[
                  { label: 'Hari', value: timeLeft.days },
                  { label: 'Jam', value: timeLeft.hours },
                  { label: 'Menit', value: timeLeft.minutes },
                  { label: 'Detik', value: timeLeft.seconds },
                ].map((item) => (
                  <div key={item.label}>
                    <span className="block text-3xl sm:text-4xl font-serif font-normal tabular-nums leading-none">
                      {String(item.value || 0).padStart(2, '0')}
                    </span>
                    <span className={`block mt-1.5 text-[9px] uppercase tracking-[0.22em] ${p.darkMuted}`}>
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Reveal>

        {/* Full-Width Horizontal Schedule Ledger (Zero Box Cards) */}
        <div className={`divide-y ${p.darkRule}`}>
          {events.map((ev, idx) => (
            <Reveal key={ev.title} direction="up" delay={idx * 0.1}>
              <div className="py-10 sm:py-12 grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                <div className="md:col-span-4">
                  <span className={`block text-[10px] uppercase tracking-[0.26em] mb-2 tabular-nums ${p.darkAccent}`}>
                    Sesi {ev.num}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-serif font-normal">{ev.title}</h3>
                </div>

                <div className="md:col-span-4 space-y-1.5">
                  <p className="text-sm sm:text-base font-medium">{formatDate(ev.date)}</p>
                  <p className={`text-sm tabular-nums ${p.darkMuted}`}>Pukul {ev.time || '-'} WIB</p>
                  <p className={`text-xs sm:text-sm leading-relaxed pt-2 ${p.darkMuted}`}>{ev.loc}</p>
                </div>

                <div className="md:col-span-4 flex flex-col sm:flex-row md:flex-col gap-2.5 md:items-end">
                  {ev.link && (
                    <a
                      href={ev.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full md:w-52 py-3 text-center text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${p.darkBtn}`}
                    >
                      Google Maps →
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
                      className={`w-full md:w-52 py-3 border text-center text-[10px] font-semibold uppercase tracking-[0.22em] transition-colors ${p.darkBtnOutline}`}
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
          <div className={`mt-6 pt-10 border-t ${p.darkRule}`}>
            <p className={`text-[10px] font-semibold uppercase tracking-[0.3em] mb-6 ${p.darkAccent}`}>
              Catatan &amp; Tata Tertib Tamu
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-5">
              {rules.map((rule, idx) => (
                <div key={idx} className={`pt-4 border-t ${p.darkRule} text-left`}>
                  <span className={`block text-[10px] tabular-nums mb-1.5 ${p.darkAccent}`}>
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className={`text-xs sm:text-sm leading-relaxed ${p.darkMuted}`}>{rule.text}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
