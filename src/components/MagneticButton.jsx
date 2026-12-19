import { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { playClick, playTick } from '../utils/sfx';

export default function MagneticButton({
  children,
  className = '',
  strength = 0.28,
  as = 'button',
  muteDefaultClick = false,
  onMouseEnter,
  onClick,
  ...props
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 18, stiffness: 260, mass: 0.4 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  const MotionTag = as === 'a' ? motion.a : motion.button;

  return (
    <MotionTag
      ref={ref}
      style={{ x: smoothX, y: smoothY }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={(e) => {
        playTick();
        onMouseEnter?.(e);
      }}
      onClick={(e) => {
        if (!muteDefaultClick) playClick();
        onClick?.(e);
      }}
      whileTap={{ scale: 0.97 }}
      className={`inline-flex items-center justify-center transition-colors duration-200 ${className}`}
      {...props}
    >
      {children}
    </MotionTag>
  );
}
