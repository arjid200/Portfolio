import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Marquee from './components/Marquee';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import AboutArsenal from './components/AboutArsenal';
import ContactFooter from './components/ContactFooter';
import NotFound from './components/NotFound';
import CommandPalette from './components/CommandPalette';
import CustomCursor from './components/CustomCursor';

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
        <NotFound />
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0a0a0a] text-[#F5F5F5]">
        <CustomCursor />

        {/* Fixed Nothing Red Scroll Progress Bar */}
        <motion.div
          style={{ scaleX }}
          aria-hidden="true"
          className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left bg-[#D71921]"
        />

        <Navbar onOpenCommand={() => setCommandOpen(true)} />
        <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} />

        <main>
          <Hero />
          <Marquee />
          <Projects />
          <Certifications />
          <AboutArsenal />
        </main>

        <ContactFooter />
      </div>
    </MotionConfig>
  );
}
