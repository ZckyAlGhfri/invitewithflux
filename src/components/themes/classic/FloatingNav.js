'use client';
import { motion } from 'framer-motion';
import { getClassicPalette } from './palette';

export default function FloatingNav({ isOpened, colorVariant }) {
  const navItems = [
    { name: 'Home', link: '#hero', icon: 'H' },
    { name: 'Couple', link: '#couple', icon: 'C' },
    { name: 'Event', link: '#event', icon: 'E' },
    { name: 'Gift', link: '#gift', icon: 'G' },
    { name: 'RSVP', link: '#rsvp', icon: 'R' },
  ];

  const c = getClassicPalette(colorVariant);

  return (
    <motion.nav
      initial={{ opacity: 0, y: 100 }}
      animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="fixed bottom-5 left-1/2 z-[90] -translate-x-1/2"
    >
      <div className={`flex items-center gap-4 sm:gap-5 bg-[#FCFBF7]/95 backdrop-blur-md px-5 sm:px-6 py-2.5 border ${c.frame} shadow-lg`}>
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.link}
            className={`flex flex-col items-center justify-center ${c.muted} hover:opacity-75 transition-opacity`}
          >
            <span className={`text-sm font-serif italic mb-0.5 ${c.main}`}>{item.icon}</span>
            <span className="text-[7px] uppercase tracking-[0.2em] font-semibold">{item.name}</span>
          </a>
        ))}
      </div>
    </motion.nav>
  );
}