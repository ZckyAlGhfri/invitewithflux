'use client';
import { useEffect } from 'react';

export default function useSecurity() {
  useEffect(() => {
    // Tetap mencegah drag & drop langsung pada gambar dan video
    const handleDragStart = (e) => {
      if (e.target.tagName === 'IMG' || e.target.tagName === 'VIDEO') {
        e.preventDefault();
      }
    };

    document.addEventListener('dragstart', handleDragStart);

    return () => {
      document.removeEventListener('dragstart', handleDragStart);
    };
  }, []);
}