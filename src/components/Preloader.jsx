import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

export default function Preloader() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) return undefined;

    const start = performance.now();
    const duration = 680;
    let rafId;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);

      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 120);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: 'inset(0 0 0% 0)' }}
          exit={{ clipPath: 'inset(0 0 100% 0)' }}
          transition={{ duration: 0.55, ease: [0.77, 0, 0.175, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0a0a0a] p-6 text-[#F5F5F5] sm:p-10"
        >
          <div className="flex items-center justify-between font-mono text-xs tracking-[0.2em]">
            <span className="text-[#F5F5F5]">ARJID_//</span>
            <span className="flex items-center gap-2 text-[#888888]">
              <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#D71921]" />
              BOOTING SYSTEM
            </span>
          </div>

          <div className="my-auto">
            <div className="flex items-baseline justify-between font-mono">
              <span className="text-xs tracking-[0.18em] text-[#888888]">
                INITIALIZING INTERFACE
              </span>
              <span className="text-4xl font-bold tracking-tighter text-[#F5F5F5] tabular-nums sm:text-6xl">
                {String(progress).padStart(3, '0')}
                <span className="text-[#D71921]">%</span>
              </span>
            </div>
            <div className="mt-4 h-[2px] w-full bg-[#222222]">
              <div
                className="h-full bg-[#D71921] transition-[width] duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#888888]">
            <span>KOCHI, IN</span>
            <span>60FPS // MONOCHROME</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
