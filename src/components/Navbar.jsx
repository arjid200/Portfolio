import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { PROFILE } from '../data/content';

const NAV_LINKS = [
  { label: '01 WORK', href: '#work' },
  { label: '02 CERTS', href: '#certifications' },
  { label: '03 ARSENAL', href: '#arsenal' },
  { label: '04 SIGNAL', href: '#signal' },
];

export default function Navbar() {
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: PROFILE.timezone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(now);
      setIstTime(formatted);
    };

    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-40 border-b border-[#222222] bg-[#0a0a0a]/85 backdrop-blur-md"
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-8">
        {/* Wordmark */}
        <a
          href="#top"
          onClick={(e) => handleScrollTo(e, '#top')}
          className="font-mono text-sm font-bold tracking-[0.18em] text-[#F5F5F5] transition-colors hover:text-[#D71921]"
        >
          {PROFILE.wordmark}
        </a>

        {/* Anchor Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleScrollTo(e, item.href)}
              className="group relative font-mono text-xs tracking-[0.14em] text-[#888888] transition-colors hover:text-[#F5F5F5]"
            >
              {item.label}
              <span className="absolute -bottom-1 left-0 h-[1px] w-0 bg-[#D71921] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Live IST Clock */}
        <div className="flex items-center gap-2.5 font-mono text-xs tracking-wider text-[#888888]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D71921] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D71921]" />
          </span>
          <span className="hidden sm:inline text-[#888888]">{PROFILE.location}</span>
          <span className="text-[#F5F5F5] tabular-nums">{istTime || '00:00:00'} IST</span>
        </div>
      </div>
    </motion.header>
  );
}
