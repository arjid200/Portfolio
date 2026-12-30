import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { playCatHi } from '../utils/sfx';

export default function PeekCat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return undefined;

    const enterTimer = setTimeout(() => {
      setVisible(true);
      playCatHi();
    }, 1050);

    const exitTimer = setTimeout(() => {
      setVisible(false);
    }, 4600);

    return () => {
      clearTimeout(enterTimer);
      clearTimeout(exitTimer);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ x: -72, y: 72, rotate: -14, opacity: 0 }}
          animate={{ x: 0, y: 0, rotate: 10, opacity: 1 }}
          exit={{ x: -76, y: 76, rotate: -14, opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
          aria-hidden="true"
          className="pointer-events-none fixed bottom-0 left-1 z-40 select-none sm:left-4"
        >
          {/* Minimalist Speech Bubble */}
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.9 }}
            transition={{ delay: 0.25, duration: 0.22 }}
            className="mb-1 ml-8 inline-flex items-center gap-1.5 border border-[#222222] bg-[#111111] px-2 py-0.5 font-mono text-[9px] font-semibold tracking-[0.16em] text-[#F5F5F5] shadow-lg sm:ml-10 sm:px-2.5 sm:py-1 sm:text-[10px]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
            <span>HI!</span>
          </motion.div>

          {/* 2D Minimalist Monochrome Cat SVG (expanded viewBox + overflow-visible so paw never clips) */}
          <svg
            viewBox="0 0 96 86"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="block h-14 w-16 overflow-visible drop-shadow-xl sm:h-[76px] sm:w-[86px]"
          >
            {/* Left & Right Ears */}
            <path d="M18 32L14 12L30 22" fill="#111111" stroke="#F5F5F5" strokeWidth="2" strokeLinejoin="round" />
            <path d="M48 22L64 12L60 32" fill="#111111" stroke="#F5F5F5" strokeWidth="2" strokeLinejoin="round" />
            <path d="M18 26L17 17L25 22" fill="#D71921" opacity="0.85" />
            <path d="M53 22L61 17L60 26" fill="#D71921" opacity="0.85" />

            {/* Head & Body */}
            <path
              d="M15 44C15 28 25 21 39 21C53 21 63 28 63 44V80H15V44Z"
              fill="#111111"
              stroke="#F5F5F5"
              strokeWidth="2"
            />

            {/* Eyes */}
            <circle cx="30" cy="39" r="2.5" fill="#F5F5F5" />
            <circle cx="48" cy="39" r="2.5" fill="#F5F5F5" />

            {/* Red Nose */}
            <path d="M37 44H41L39 47L37 44Z" fill="#D71921" />

            {/* Mouth */}
            <path
              d="M35 49C36.5 51 38 51 39 49.5C40 51 41.5 51 43 49"
              stroke="#F5F5F5"
              strokeWidth="1.6"
              strokeLinecap="round"
            />

            {/* Whiskers */}
            <path d="M10 41L21 43M10 47L21 47" stroke="#888888" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M68 41L57 43M68 47L57 47" stroke="#888888" strokeWidth="1.4" strokeLinecap="round" />

            {/* Waving Paw */}
            <motion.g
              animate={{ rotate: [-14, 18, -14, 18, -8] }}
              transition={{ delay: 0.35, duration: 1.8, ease: 'easeInOut', repeat: 1 }}
              style={{ originX: '58px', originY: '64px' }}
            >
              <rect
                x="53"
                y="46"
                width="13"
                height="20"
                rx="6.5"
                fill="#111111"
                stroke="#F5F5F5"
                strokeWidth="2"
              />
              <circle cx="59.5" cy="52" r="2" fill="#D71921" />
            </motion.g>
          </svg>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
