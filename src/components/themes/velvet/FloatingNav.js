'use client';
import { motion } from 'framer-motion';
import { getVelvetPalette } from './palette';

export default function VelvetFloatingNav({ isOpened, colorVariant }) {
  const v = getVelvetPalette(colorVariant);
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
      <div className={`flex items-center gap-0.5 backdrop-blur-md px-2.5 py-2 rounded-full shadow-2xl border ${v.nav}`}>
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.link}
            className="px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-[0.16em] transition-colors"
          >
            {item.name}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
