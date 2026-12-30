import { lazy, Suspense, useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import CustomCursor from './components/CustomCursor';

const Projects = lazy(() => import('./components/Projects'));
const Certifications = lazy(() => import('./components/Certifications'));
const AboutArsenal = lazy(() => import('./components/AboutArsenal'));
const ContactFooter = lazy(() => import('./components/ContactFooter'));
const CommandPalette = lazy(() => import('./components/CommandPalette'));
const NotFound = lazy(() => import('./components/NotFound'));
const PeekCat = lazy(() => import('./components/PeekCat'));

function isKnownRoute(pathname) {
  return pathname === '/' || pathname === '' || pathname === '/index.html';
}

export default function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [commandOpen, setCommandOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (!isKnownRoute(pathname)) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    window.__lenis = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      if (window.__lenis === lenis) {
        delete window.__lenis;
      }
      lenis.destroy();
    };
  }, [pathname]);

  if (!isKnownRoute(pathname)) {
    return (
      <MotionConfig reducedMotion="user">
        <Suspense fallback={<div className="min-h-screen bg-[#0a0a0a]" />}>
          <NotFound />
        </Suspense>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0a0a0a] text-[#F5F5F5]">
        <a
          href="#work"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:border focus:border-[#D71921] focus:bg-[#0a0a0a] focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:text-[#F5F5F5]"
        >
          SKIP TO WORK
        </a>

        <CustomCursor />

        {/* Fixed Nothing Red Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#D71921]"
        />

        <Navbar onOpenCommand={() => setCommandOpen(true)} />

        {commandOpen && (
          <Suspense fallback={null}>
            <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />
          </Suspense>
        )}

        <main>
          <Hero />
          <Marquee />
          <Suspense fallback={<div className="min-h-[40vh] bg-[#0a0a0a]" />}>
            <Projects />
            <Certifications />
            <AboutArsenal />
          </Suspense>
        </main>

        <Suspense fallback={null}>
          <ContactFooter />
          <PeekCat />
        </Suspense>
      </div>
    </MotionConfig>
  );
}
