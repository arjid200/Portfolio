import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Terminal, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../data/content';
import { isSfxEnabled, playClick, playDrawerToggle, playTick, subscribeSfx, subscribeSfxActivity, toggleSfx } from '../utils/sfx';
import RollText from './RollText';

const NAV_LINKS = [
  { label: '01 WORK', href: '#work', id: 'work' },
  { label: '02 CERTS', href: '#certifications', id: 'certifications' },
  { label: '03 ARSENAL', href: '#arsenal', id: 'arsenal' },
  { label: '04 SIGNAL', href: '#signal', id: 'signal' },
];

export default function Navbar({ onOpenCommand }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [sfxOn, setSfxOn] = useState(() => isSfxEnabled());
  const [sfxActive, setSfxActive] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    return subscribeSfx(setSfxOn);
  }, []);

  useEffect(() => {
    let timeoutId;
    const unsub = subscribeSfxActivity(() => {
      setSfxActive(true);
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => setSfxActive(false), 240);
    });
    return () => {
      clearTimeout(timeoutId);
      unsub();
    };
  }, []);

  // Scroll-spy for sliding active section indicator
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));

    const onScroll = () => {
      if (window.scrollY < 160) {
        setActiveSection('');
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleScrollTo = (e, href) => {
    e.preventDefault();
    playClick();
    setMobileOpen(false);

    setTimeout(() => {
      const target = document.querySelector(href);
      if (!target) return;

      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: -56 });
      } else {
        const y = target.getBoundingClientRect().top + window.scrollY - 56;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }

      if (href !== '#top') {
        target.classList.remove('section-lock-flash');
        void target.offsetWidth;
        target.classList.add('section-lock-flash');
      }
    }, 60);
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
          onMouseEnter={playTick}
          onClick={(e) => {
            setActiveSection('');
            handleScrollTo(e, '#top');
          }}
          className="group font-mono text-sm font-bold tracking-[0.18em] text-[#F5F5F5] transition-colors hover:text-[#D71921]"
        >
          <span>ARJID</span>
          <span className="inline-block text-[#D71921] transition-transform duration-200 group-hover:translate-x-0.5">
            _//
          </span>
        </a>

        {/* Desktop Anchor Links with sliding active indicator */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {NAV_LINKS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.href}
                href={item.href}
                onMouseEnter={playTick}
                onClick={(e) => handleScrollTo(e, item.href)}
                className={`group relative py-1 font-mono text-xs tracking-[0.14em] transition-colors ${
                  isActive ? 'text-[#F5F5F5]' : 'text-[#888888] hover:text-[#F5F5F5]'
                }`}
              >
                {item.label}
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-line"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-[#D71921]"
                  />
                ) : (
                  <span className="absolute -bottom-0.5 left-0 h-[1px] w-0 bg-[#D71921] transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:w-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: CMD+K + SFX Toggle + Quick Signal CTA + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onMouseEnter={playTick}
            onClick={() => {
              playClick();
              onOpenCommand?.();
            }}
            aria-label="Open command palette"
            className="hidden items-center gap-1.5 border border-[#222222] bg-[#111111] px-2.5 py-1.5 font-mono text-[10px] tracking-[0.14em] text-[#888888] transition-colors hover:border-[#D71921] hover:text-[#F5F5F5] sm:inline-flex sm:text-[11px]"
          >
            <Terminal className="h-3 w-3 text-[#D71921]" />
            <span>CTRL+K</span>
          </motion.button>
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={() => toggleSfx()}
            onMouseEnter={playTick}
            aria-label={sfxOn ? 'Mute sound effects' : 'Enable sound effects'}
            className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 font-mono text-[10px] tracking-[0.14em] transition-colors sm:text-[11px] ${
              sfxOn
                ? 'border-[#D71921] bg-[#111111] text-[#F5F5F5]'
                : 'border-[#222222] bg-[#111111] text-[#888888] hover:border-[#F5F5F5] hover:text-[#F5F5F5]'
            }`}
          >
            {sfxOn ? (
              <Volume2 className="h-3.5 w-3.5 text-[#D71921]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5" />
            )}
            <span>SFX: {sfxOn ? 'ON' : 'OFF'}</span>
            {sfxOn && (
              <span aria-hidden="true" className="ml-0.5 flex h-3 items-end gap-[2px]">
                {[0.45, 0.9, 0.65, 1, 0.55].map((h, i) => (
                  <span
                    key={i}
                    style={{
                      height: sfxActive ? `${Math.round(h * 11)}px` : '3px',
                      transitionDelay: `${i * 20}ms`,
                    }}
                    className={`w-[2px] transition-[height,background-color] duration-150 ${
                      sfxActive ? 'bg-[#D71921]' : 'bg-[#888888]'
                    }`}
                  />
                ))}
              </span>
            )}
          </motion.button>

          <motion.a
            href="#signal"
            whileTap={{ scale: 0.95 }}
            onMouseEnter={playTick}
            onClick={(e) => handleScrollTo(e, '#signal')}
            className="group inline-flex items-center gap-1.5 border border-[#222222] bg-[#111111] px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#F5F5F5] transition-colors hover:border-[#D71921] hover:text-[#D71921]"
          >
            <RollText>SIGNAL</RollText>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#D71921] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </motion.a>

          <button
            type="button"
            onClick={() => {
              const next = !mobileOpen;
              playDrawerToggle(next);
              setMobileOpen(next);
            }}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 touch-manipulation items-center justify-center border border-[#222222] bg-[#111111] text-[#F5F5F5] transition-colors hover:border-[#D71921] md:hidden"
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
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#222222] bg-[#0a0a0a] md:hidden"
          >
            <div className="space-y-4 px-4 py-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#888888]">
                <span>NAVIGATION // MATRIX</span>
                <span className="text-[#D71921]">{PROFILE.location}</span>
              </div>

              <nav className="flex flex-col border border-[#222222] bg-[#111111]" aria-label="Mobile">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.href}
                    href={item.href}
                    initial={{ x: -12, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: idx * 0.04, duration: 0.2 }}
                    onClick={(e) => handleScrollTo(e, item.href)}
                    className={`flex touch-manipulation items-center justify-between px-4 py-3.5 font-mono text-xs tracking-[0.16em] text-[#F5F5F5] transition-colors active:bg-[#1a1a1a] hover:bg-[#181818] hover:text-[#D71921] ${
                      idx !== NAV_LINKS.length - 1 ? 'border-b border-[#222222]' : ''
                    }`}
                  >
                    <span>{item.label}</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
                  </motion.a>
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
