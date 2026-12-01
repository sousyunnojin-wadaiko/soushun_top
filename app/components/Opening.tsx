'use client';

import { useEffect, useState } from 'react';
import logo from '@/public/image/sousyun_logo.svg';

const DISPLAY_DURATION = 3000;
const FADE_DURATION = 700;

export function Opening() {
  const [visible, setVisible] = useState(true);
  const [mounted, setMounted] = useState(true);

  useEffect(() => {
    const fadeTimer = setTimeout(() => {
      setVisible(false);
    }, DISPLAY_DURATION);

    const finishTimer = setTimeout(() => {
      setMounted(false);
      window.dispatchEvent(new Event('opening-complete'));
    }, DISPLAY_DURATION + FADE_DURATION);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(finishTimer);
    };
  }, []);

  if (!mounted) return null;

  return (
    <div
      aria-hidden="true"
      className={`
        fixed inset-0 z-[1000]
        flex items-center justify-center
        bg-rose-50
        transition-opacity duration-700
        motion-reduce:transition-none
        ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
      `}
    >
      <img
          src={logo.src}
          alt="早春の陣ロゴ"
          fetchPriority="high"
          className="block w-48 md:w-64 h-auto"
      />
    </div>
  );
}