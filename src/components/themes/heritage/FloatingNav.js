'use client';
import { motion } from 'framer-motion';

const PALETTES = {
  teak: 'bg-[#281E17]/95 text-[#D6A65A] border-[#C89B54]/50',
  'ivory-gold': 'bg-white/95 text-[#2D2216] border-[#C59B43]/50',
  'indigo-batik': 'bg-[#18233A]/95 text-[#E1B66B] border-[#D3A85E]/50',
  maroon: 'bg-[#39171C]/95 text-[#E3B56C] border-[#D4A359]/50',
  'emerald-keraton': 'bg-[#172E25]/95 text-[#DFBD78] border-[#D8B268]/50',
};

export default function HeritageFloatingNav({ isOpened, colorVariant }) {
  const navItems = [
    { name: 'Home', link: '#hero' },
    { name: 'Couple', link: '#couple' },
    { name: 'Event', link: '#event' },
    { name: 'Gift', link: '#gift' },
    { name: 'RSVP', link: '#rsvp' },
  ];

  const cls = PALETTES[colorVariant] || PALETTES.teak;

  return (
    <motion.nav
      initial={{ opacity: 0, y: 100 }}
      animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2"
    >
      <div className={`flex items-center gap-4 backdrop-blur-md px-6 py-3 border shadow-2xl ${cls}`}>
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.link}
            className="text-[11px] font-bold uppercase tracking-widest hover:opacity-75 transition-opacity whitespace-nowrap"
          >
            {item.name}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
