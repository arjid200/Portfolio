import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { PROFILE } from '../data/content';

const NAV_LINKS = [
  { label: '01 WORK', href: '#work' },
  { label: '02 CERTS', href: '#certifications' },
  { label: '03 ARSENAL', href: '#arsenal' },
  { label: '04 SIGNAL', href: '#signal' },
];

export default function Navbar() {
  const [istTime, setIstTime] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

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
    setMobileOpen(false);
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
      className="fixed top-0 left-0 right-0 z-40 border-b border-[#222222] bg-[#0a0a0a]/90 backdrop-blur-md"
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

        {/* Desktop Anchor Links */}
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

        {/* Right: Live IST Clock + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 font-mono text-xs tracking-wider text-[#888888]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D71921] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D71921]" />
            </span>
            <span className="hidden sm:inline text-[#888888]">{PROFILE.location}</span>
            <span className="text-[#F5F5F5] tabular-nums">{istTime || '00:00:00'} IST</span>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex items-center justify-center border border-[#222222] bg-[#111111] p-1.5 text-[#F5F5F5] transition-colors hover:border-[#D71921] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#222222] bg-[#0a0a0a] md:hidden"
          >
            <div className="space-y-4 px-4 py-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#888888]">
                <span>NAVIGATION // MATRIX</span>
                <span className="text-[#D71921]">{PROFILE.location}</span>
              </div>

              <nav className="flex flex-col border border-[#222222] bg-[#111111]" aria-label="Mobile">
                {NAV_LINKS.map((item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleScrollTo(e, item.href)}
                    className={`flex items-center justify-between px-4 py-3.5 font-mono text-xs tracking-[0.16em] text-[#F5F5F5] transition-colors hover:bg-[#181818] hover:text-[#D71921] ${
                      idx !== NAV_LINKS.length - 1 ? 'border-b border-[#222222]' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                  </a>
                ))}
              </nav>

              <div className="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
                <a
                  href={PROFILE.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#222222] bg-[#111111] px-3 py-2 text-[#888888] hover:border-[#D71921] hover:text-[#F5F5F5]"
                >
                  <span>GITHUB</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.socials.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#222222] bg-[#111111] px-3 py-2 text-[#888888] hover:border-[#D71921] hover:text-[#F5F5F5]"
                >
                  <span>YOUTUBE</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#222222] bg-[#111111] px-3 py-2 text-[#888888] hover:border-[#D71921] hover:text-[#F5F5F5]"
                >
                  <span>LINKEDIN</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href={PROFILE.socials.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between border border-[#222222] bg-[#111111] px-3 py-2 text-[#888888] hover:border-[#D71921] hover:text-[#F5F5F5]"
                >
                  <span>INSTAGRAM</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
