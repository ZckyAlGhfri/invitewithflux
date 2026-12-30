'use client';
import { motion, useReducedMotion } from 'framer-motion';

export default function Reveal({ children, direction = 'up', delay = 0, className = '' }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  const variants = {
    hidden: {
      opacity: 0.08,
      y: direction === 'up' ? 16 : direction === 'down' ? -16 : 0,
      x: direction === 'left' ? 18 : direction === 'right' ? -18 : 0,
    },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.52, delay: Math.min(delay, 0.2), ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 'some', margin: '0px 0px 60px 0px' }}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  );
}