'use client';
import { motion } from 'framer-motion';

const PALETTES = {
  sage: 'text-[#5A6E5E] hover:text-[#253629] border-[#CEDBC6]',
  terracotta: 'text-[#7E5445] hover:text-[#4A261A] border-[#E6C7B5]',
  blush: 'text-[#825966] hover:text-[#4A2934] border-[#E8CCD4]',
  olive: 'text-[#666C4D] hover:text-[#31361F] border-[#D1D5BA]',
  eucalyptus: 'text-[#4F6B6B] hover:text-[#213636] border-[#C4D7D6]',
  cinnamon: 'text-[#755340] hover:text-[#40281B] border-[#D7C0AD]',
};

export default function BotanicalFloatingNav({ isOpened, colorVariant }) {
  const navItems = [
    { name: 'Home', link: '#hero' },
    { name: 'Couple', link: '#couple' },
    { name: 'Event', link: '#event' },
    { name: 'Gift', link: '#gift' },
    { name: 'RSVP', link: '#rsvp' },
  ];

  const cls = PALETTES[colorVariant] || PALETTES.sage;

  return (
    <motion.nav
      initial={{ opacity: 0, y: 100 }}
      animate={isOpened ? { opacity: 1, y: 0 } : { opacity: 0, y: 100 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="fixed bottom-6 left-1/2 z-[90] -translate-x-1/2"
    >
      <div className={`flex items-center gap-4 bg-white/90 backdrop-blur-md px-6 py-3 rounded-full border shadow-xl ${cls}`}>
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.link}
            className="text-[11px] font-bold uppercase tracking-widest transition-colors whitespace-nowrap"
          >
            {item.name}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
