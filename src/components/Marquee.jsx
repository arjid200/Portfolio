import { motion, useScroll, useSpring, useTransform, useVelocity } from 'framer-motion';
import { MARQUEE_STACK } from '../data/content';
import { playTick } from '../utils/sfx';

// Duplicate enough times per track so a single track exceeds wide viewports
const TRACK_ITEMS = [...MARQUEE_STACK, ...MARQUEE_STACK];

function MarqueeTrack({ prefix }) {
  return (
    <div className="flex shrink-0 items-center">
      {TRACK_ITEMS.map((tech, idx) => (
        <div
          key={`${prefix}-${tech}-${idx}`}
          onMouseEnter={playTick}
          className="group/item flex items-center"
        >
          <span className="relative inline-flex items-center gap-2 px-6 py-1 font-mono text-xs font-medium tracking-[0.22em] text-[#888888] transition-all duration-300 group-hover/marquee:text-[#F5F5F5]/80 group-hover/item:-translate-y-0.5 group-hover/item:scale-105 group-hover/item:text-[#F5F5F5] sm:text-sm">
            {tech}
            <span className="absolute bottom-0 left-6 right-6 h-[1px] origin-left scale-x-0 bg-[#D71921] transition-transform duration-300 group-hover/item:scale-x-100" />
          </span>
          <span
            className="h-1.5 w-1.5 rounded-full bg-[#D71921] transition-transform duration-300 group-hover/marquee:scale-125 group-hover/item:scale-150"
            aria-hidden="true"
          />
        </div>
      ))}
    </div>
  );
}

export default function Marquee() {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 320 });
  const skewX = useTransform(smoothVelocity, [-1800, 1800], [-6, 6]);

  return (
    <section
      aria-label="Technical stack ticker"
      className="marquee-wrapper group/marquee relative overflow-hidden border-y border-[#222222] bg-[#111111] py-3.5 transition-colors duration-300 hover:border-[#D71921]/60"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(215,25,33,0.08),transparent_70%)] opacity-0 transition-opacity duration-300 group-hover/marquee:opacity-100"
      />

      <motion.div
        style={{ skewX }}
        className="animate-marquee relative z-10 flex items-center whitespace-nowrap"
      >
        <MarqueeTrack prefix="a" />
        <MarqueeTrack prefix="b" />
      </motion.div>
    </section>
  );
}
