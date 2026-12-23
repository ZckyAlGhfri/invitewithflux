'use client';
import { motion } from 'framer-motion';
import { getPaperPalette } from './palette';

export default function PaperFloatingNav({ isOpened, colorVariant }) {
  const p = getPaperPalette(colorVariant);
  const navItems = [
    { name: 'Home', link: '#hero' },
    { name: 'Couple', link: '#couple' },
    { name: 'Event', link: '#event' },
    { name: 'Gift', link: '#gift' },
    { name: 'RSVP', link: '#rsvp' },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: 80 }}
      animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 80 }}
      transition={{ delay: 0.4, duration: 0.5 }}
      className="fixed bottom-4 left-1/2 z-[90] -translate-x-1/2"
    >
      <div className={`flex items-center divide-x backdrop-blur-md border ${p.nav}`}>
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.link}
            className="px-3.5 py-2.5 text-[9px] font-semibold uppercase tracking-[0.2em] transition-colors whitespace-nowrap"
          >
            {item.name}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
