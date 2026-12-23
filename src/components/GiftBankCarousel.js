'use client';
import { useRef, useState, useEffect } from 'react';

export default function GiftBankCarousel({
  banks = [],
  copiedId,
  onCopy,
  cardClass = '',
  accentClass = '',
  numberClass = '',
  mutedClass = '',
  metaClass = '',
  btnClass = '',
  arrowClass = '',
  dotActiveClass = 'bg-current opacity-100',
  dotInactiveClass = 'bg-current opacity-25',
  roundedCard = 'rounded-2xl',
  roundedBtn = 'rounded-full',
  singleCols = false,
}) {
  const toolbarTextClass = metaClass || mutedClass;
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(banks.length > 1);

  const updateScrollState = () => {
    const el = scrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanPrev(scrollLeft > 8);
    setCanNext(scrollLeft + clientWidth < scrollWidth - 8);
    const firstCard = el.firstElementChild;
    if (firstCard) {
      const cardW = firstCard.getBoundingClientRect().width + 14;
      if (cardW > 0) {
        const idx = Math.min(banks.length - 1, Math.max(0, Math.round(scrollLeft / cardW)));
        setActiveIndex(idx);
      }
    }
  };

  useEffect(() => {
    updateScrollState();
    const el = scrollRef.current;
    if (!el) return;
    const onResize = () => updateScrollState();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [banks.length]);

  const scrollByCard = (dir) => {
    const el = scrollRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild;
    const step = firstCard ? firstCard.getBoundingClientRect().width + 14 : el.clientWidth * 0.85;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollToIdx = (idx) => {
    const el = scrollRef.current;
    if (!el) return;
    const target = el.children[idx];
    if (target) {
      el.scrollTo({ left: target.offsetLeft, behavior: 'smooth' });
    }
  };

  if (!banks.length) return null;

  // For 1 or 2 accounts, display cleanly without carousel chrome
  if (banks.length <= 2) {
    return (
      <div className={`grid gap-3.5 text-left ${banks.length === 2 && !singleCols ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 max-w-md mx-auto'}`}>
        {banks.map((bank, idx) => (
          <div
            key={idx}
            className={`p-5 border flex flex-col justify-between gap-3.5 text-center sm:text-left ${cardClass} ${roundedCard}`}
          >
            <div>
              <p className={`text-[10px] font-bold uppercase tracking-[0.22em] mb-1 ${accentClass}`}>
                {bank.bank_name}
              </p>
              <p className={`text-lg sm:text-xl font-mono font-bold tracking-wider break-all tabular-nums ${numberClass}`}>
                {bank.account_number}
              </p>
              <p className={`text-xs mt-1 ${mutedClass}`}>A.N. {bank.account_name}</p>
            </div>
            <button
              type="button"
              onClick={() => onCopy(bank.account_number, `bank-${idx}`)}
              className={`w-full px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${btnClass} ${roundedBtn}`}
            >
              {copiedId === `bank-${idx}` ? 'Tersalin!' : 'Salin Rekening'}
            </button>
          </div>
        ))}
      </div>
    );
  }

  // For 3-10 accounts: sleek horizontal snap-scroll carousel!
  return (
    <div className="w-full text-left">
      <div className="flex items-center justify-between gap-3 mb-3.5 px-0.5">
        <p className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${toolbarTextClass} tabular-nums whitespace-nowrap`}>
          {activeIndex + 1} / {banks.length} Rekening
          <span className="hidden sm:inline"> · Geser ke samping</span>
        </p>
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            disabled={!canPrev}
            aria-label="Rekening sebelumnya"
            className={`w-8 h-8 border flex items-center justify-center transition-opacity cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${arrowClass} ${roundedBtn}`}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            disabled={!canNext}
            aria-label="Rekening berikutnya"
            className={`w-8 h-8 border flex items-center justify-center transition-opacity cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed ${arrowClass} ${roundedBtn}`}
          >
            <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="m9 18 6-6-6-6" />
            </svg>
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        onScroll={updateScrollState}
        className="flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 no-scrollbar scroll-smooth"
      >
        {banks.map((bank, idx) => (
          <div
            key={idx}
            className={`snap-start shrink-0 w-[86%] sm:w-[48%] p-5 border flex flex-col justify-between gap-4 text-center sm:text-left ${cardClass} ${roundedCard}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <p className={`text-[10px] font-bold uppercase tracking-[0.22em] ${accentClass}`}>
                  {bank.bank_name}
                </p>
                <span className={`text-[10px] tabular-nums opacity-60 ${mutedClass}`}>
                  {idx + 1}/{banks.length}
                </span>
              </div>
              <p className={`text-lg sm:text-xl font-mono font-bold tracking-wider break-all tabular-nums ${numberClass}`}>
                {bank.account_number}
              </p>
              <p className={`text-xs mt-1 truncate ${mutedClass}`}>A.N. {bank.account_name}</p>
            </div>
            <button
              type="button"
              onClick={() => onCopy(bank.account_number, `bank-${idx}`)}
              className={`w-full px-5 py-2.5 text-[10px] font-bold uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap ${btnClass} ${roundedBtn}`}
            >
              {copiedId === `bank-${idx}` ? 'Tersalin!' : 'Salin Rekening'}
            </button>
          </div>
        ))}
      </div>

      {/* Dot indicators */}
      <div className="flex items-center justify-center gap-1.5 mt-3">
        {banks.map((_, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => scrollToIdx(idx)}
            aria-label={`Lihat rekening ${idx + 1}`}
            className={`h-1.5 rounded-full transition-all cursor-pointer ${
              idx === activeIndex ? `w-5 ${dotActiveClass}` : `w-1.5 ${dotInactiveClass}`
            }`}
          />
        ))}
      </div>
    </div>
  );
}
