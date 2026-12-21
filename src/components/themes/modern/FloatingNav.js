'use client';
import { motion } from 'framer-motion';

export default function FloatingNav({ isOpened }) {
  const navItems = [
    { name: 'Home', link: '#hero' },
    { name: 'Couple', link: '#couple' },
    { name: 'Event', link: '#event' },
    { name: 'Gift', link: '#gift' },
    { name: 'RSVP', link: '#rsvp' },
  ];

  return (
    <motion.nav
      initial={{ opacity: 0, y: 50 }}
      animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
      transition={{ delay: 0.8, duration: 0.5 }}
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[90] w-max"
    >
      <div className="flex bg-[#161512]/90 backdrop-blur-md border border-white/15 px-1.5 py-1 shadow-2xl">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.link}
            className="px-3.5 sm:px-4 py-2.5 text-[9px] uppercase tracking-[0.24em] text-[#F5F0E6]/65 hover:text-[#F5F0E6] transition-colors border-r border-white/10 last:border-0"
          >
            {item.name}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}