import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [cursorLabel, setCursorLabel] = useState('');
  const [visible, setVisible] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const ringY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reducedMotion) return undefined;

    setEnabled(true);

    const onMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!visible) setVisible(true);

      const target = e.target;
      const labeledEl = target?.closest?.('[data-cursor]');
      if (labeledEl) {
        setCursorLabel(labeledEl.getAttribute('data-cursor') || '');
        setHovering(true);
        return;
      }

      setCursorLabel('');
      const interactive = target?.closest?.('a, button, [role="button"], input, textarea');
      setHovering(Boolean(interactive));
    };

    const onLeave = () => setVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!enabled || !visible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] hidden md:block">
      {/* Precision inner dot (hidden when contextual label is active) */}
      {!cursorLabel && (
        <motion.div
          style={{ x: mouseX, y: mouseY }}
          className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2"
        >
          <div
            className={`h-1.5 w-1.5 rounded-full transition-colors duration-150 ${
              hovering ? 'bg-[#D71921]' : 'bg-[#F5F5F5]'
            }`}
          />
        </motion.div>
      )}

      {/* Outer crosshair reticle / contextual badge */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          width: cursorLabel ? 'auto' : hovering ? 34 : 22,
          height: cursorLabel ? 'auto' : hovering ? 34 : 22,
          borderColor: cursorLabel || hovering ? 'rgba(215, 25, 33, 0.9)' : 'rgba(245, 245, 245, 0.3)',
          backgroundColor: cursorLabel ? 'rgba(10, 10, 10, 0.92)' : 'rgba(10, 10, 10, 0)',
        }}
        transition={{ duration: 0.16 }}
        className={`fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 border ${
          cursorLabel ? 'px-2.5 py-1' : ''
        }`}
      >
        {cursorLabel && (
          <span className="block whitespace-nowrap font-mono text-[10px] font-semibold tracking-[0.16em] text-[#F5F5F5]">
            [{cursorLabel}]
          </span>
        )}
      </motion.div>
    </div>
  );
}
