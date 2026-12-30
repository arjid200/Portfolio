import { useEffect, useRef, useState } from 'react';
import { animate, stagger } from 'animejs';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight, Download, Github, Terminal } from 'lucide-react';
import { PROFILE } from '../data/content';
import MagneticButton from './MagneticButton';
import RollText from './RollText';
import { playDownload, playRipple, playTick } from '../utils/sfx';

const DECODE_CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/_';

function useTextDecode(targetText, delayMs = 200) {
  const [display, setDisplay] = useState(targetText);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return undefined;

    let frame = 0;
    let intervalId;
    const totalFrames = 14;

    const timeoutId = setTimeout(() => {
      intervalId = setInterval(() => {
        frame += 1;
        const progress = frame / totalFrames;
        const next = targetText
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx / targetText.length < progress) return ch;
            return DECODE_CHARS[Math.floor(Math.random() * DECODE_CHARS.length)];
          })
          .join('');
        setDisplay(next);
        if (frame >= totalFrames) {
          setDisplay(targetText);
          clearInterval(intervalId);
        }
      }, 32);
    }, delayMs);

    return () => {
      clearTimeout(timeoutId);
      if (intervalId) clearInterval(intervalId);
    };
  }, [targetText, delayMs]);

  return display;
}

export default function Hero() {
  const heroRef = useRef(null);
  const canvasRef = useRef(null);
  const decodedRole = useTextDecode(PROFILE.role.toUpperCase(), 260);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 72]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15]);

  // Anime.js v4 staggered character/word entrance reveal on mount
  useEffect(() => {
    const idBarAnim = animate('.hero-id-bar', {
      translateX: [-14, 0],
      opacity: [0, 1],
      duration: 500,
      delay: 40,
      ease: 'outExpo',
    });

    const idCharAnim = animate('.hero-id-char', {
      translateY: [8, 0],
      opacity: [0, 1],
      duration: 360,
      delay: stagger(22, { start: 90 }),
      ease: 'outExpo',
    });

    const anim = animate('.hero-reveal-char', {
      translateY: [36, 0],
      opacity: [0, 1],
      duration: 750,
      delay: stagger(28, { start: 120 }),
      ease: 'outExpo',
    });

    const subAnim = animate('.hero-reveal-block', {
      translateY: [22, 0],
      opacity: [0, 1],
      duration: 700,
      delay: stagger(90, { start: 420 }),
      ease: 'outExpo',
    });

    return () => {
      idBarAnim?.pause?.();
      idCharAnim?.pause?.();
      anim?.pause?.();
      subAnim?.pause?.();
    };
  }, []);

  // Interactive dot-matrix canvas behind the hero
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = heroRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let width = 0;
    let height = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    const ripples = [];
    const spacing = 28;
    const influenceRadius = 150;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = container.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleClick = (e) => {
      if (e.target?.closest?.('a, button')) return;
      playRipple();
      if (reducedMotion) return;
      const rect = container.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        start: performance.now(),
      });
      if (ripples.length > 5) ripples.shift();
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('click', handleClick);

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const render = () => {
      if (isVisible) {
        const now = performance.now();
        // Prune finished shockwaves (> 900ms)
        for (let i = ripples.length - 1; i >= 0; i--) {
          if (now - ripples[i].start > 900) {
            ripples.splice(i, 1);
          }
        }

        ctx.clearRect(0, 0, width, height);

        const cols = Math.ceil(width / spacing) + 1;
        const rows = Math.ceil(height / spacing) + 1;

        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const baseX = c * spacing;
            const baseY = r * spacing;

            let drawX = baseX;
            let drawY = baseY;
            let alpha = 0.09;
            let radius = 1.1;
            let isRed = false;

            if (mouse.active) {
              const dx = mouse.x - baseX;
              const dy = mouse.y - baseY;
              const dist = Math.hypot(dx, dy);

              if (dist < influenceRadius) {
                const force = 1 - dist / influenceRadius;
                drawX += dx * force * 0.14;
                drawY += dy * force * 0.14;
                alpha = 0.09 + force * 0.55;
                radius = 1.1 + force * 1.4;
                if (dist < 42 && (r + c) % 5 === 0) {
                  isRed = true;
                }
              }
            }

            // Radial click shockwave
            for (let k = 0; k < ripples.length; k++) {
              const rip = ripples[k];
              const age = now - rip.start;
              const waveRadius = (age / 1000) * 560;
              const rdx = baseX - rip.x;
              const rdy = baseY - rip.y;
              const rDist = Math.hypot(rdx, rdy);
              const band = Math.abs(rDist - waveRadius);
              if (band < 46 && rDist > 1) {
                const fade = 1 - age / 900;
                const intensity = (1 - band / 46) * fade;
                drawX += (rdx / rDist) * intensity * 7;
                drawY += (rdy / rDist) * intensity * 7;
                alpha = Math.max(alpha, 0.12 + intensity * 0.8);
                radius = Math.max(radius, 1.1 + intensity * 1.9);
                if (intensity > 0.22) {
                  isRed = true;
                }
              }
            }

            ctx.beginPath();
            ctx.arc(drawX, drawY, radius, 0, Math.PI * 2);
            ctx.fillStyle = isRed
              ? `rgba(215, 25, 33, ${Math.min(alpha + 0.2, 0.95)})`
              : `rgba(245, 245, 245, ${alpha})`;
            ctx.fill();
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('click', handleClick);
    };
  }, []);

  const titleLine1 = 'ARJID';
  const titleLine2 = 'BIJU';

  const scrollToWork = () => {
    const el = document.querySelector('#work');
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -56 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden border-b border-[#222222] pt-14"
    >
      {/* Interactive Dot-Matrix Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Vignette edge fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,#0a0a0a_100%)]"
      />

      <motion.div
        style={{ y: heroY, opacity: heroOpacity }}
        className="relative z-10 mx-auto w-full max-w-7xl px-4 py-20 sm:px-8 lg:py-28"
      >
        {/* Viewfinder Crop Marks */}
        <span aria-hidden="true" className="pointer-events-none absolute top-10 left-4 hidden h-4 w-4 border-t border-l border-[#D71921]/70 sm:left-8 lg:block" />
        <span aria-hidden="true" className="pointer-events-none absolute top-10 right-4 hidden h-4 w-4 border-t border-r border-[#333333] sm:right-8 lg:block" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-10 left-4 hidden h-4 w-4 border-b border-l border-[#333333] sm:left-8 lg:block" />
        <span aria-hidden="true" className="pointer-events-none absolute bottom-10 right-4 hidden h-4 w-4 border-b border-r border-[#D71921]/70 sm:right-8 lg:block" />
        {/* Top Telemetry Bar */}
        <div className="hero-reveal-block mb-10 flex flex-wrap items-center justify-between gap-4 border border-[#222222] bg-[#111111]/90 px-4 py-2.5 opacity-0">
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.14em] text-[#F5F5F5]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#D71921] opacity-80" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#D71921]" />
            </span>
            <span>{PROFILE.statusText}</span>
          </div>

          <div className="flex items-center gap-3 font-mono text-xs tracking-widest text-[#888888]">
            <span className="text-[#F5F5F5]">{PROFILE.location}</span>
          </div>
        </div>

        {/* Asymmetric Hero Grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          {/* Left: Oversized Display Title */}
          <div className="lg:col-span-8">
            <div className="hero-id-bar mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#888888] opacity-0">
              <Terminal className="h-3.5 w-3.5 text-[#D71921]" />
              <span aria-label={`ID // @${PROFILE.handle}`}>
                {`ID // @${PROFILE.handle}`.split('').map((char, idx) => (
                  <span
                    key={`id-${idx}`}
                    className="hero-id-char inline-block opacity-0"
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                ))}
              </span>
              <span
                aria-hidden="true"
                className="inline-block h-3 w-1.5 animate-pulse bg-[#D71921]"
              />
            </div>

            <h1
              aria-label={PROFILE.name}
              className="font-display text-[clamp(3.6rem,11vw,8.75rem)] font-bold leading-[0.88] tracking-[-0.04em] text-[#F5F5F5]"
            >
              <span className="block overflow-hidden">
                {titleLine1.split('').map((char, idx) => (
                  <span
                    key={`l1-${idx}`}
                    className="hero-reveal-char inline-block opacity-0"
                  >
                    {char}
                  </span>
                ))}
              </span>
              <span className="mt-1 block overflow-hidden">
                {titleLine2.split('').map((char, idx) => (
                  <span
                    key={`l2-${idx}`}
                    className="hero-reveal-char inline-block opacity-0"
                  >
                    {char}
                  </span>
                ))}
                <span className="hero-reveal-char inline-block text-[#D71921] opacity-0">.</span>
              </span>
            </h1>
          </div>

          {/* Right: Technical Bio & Magnetic CTAs */}
          <div className="hero-reveal-block flex flex-col justify-between gap-8 opacity-0 lg:col-span-4">
            <div className="border-l border-[#222222] pl-5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#D71921] tabular-nums">
                {decodedRole}
              </p>
              <p className="mt-3 font-sans text-base leading-relaxed text-[#888888]">
                {PROFILE.headline} Building full-stack tools, interactive telemetry, and cinema-grade edits from Kochi, India.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <MagneticButton
                onClick={scrollToWork}
                className="group col-span-2 w-full justify-between gap-2.5 border border-[#D71921] bg-[#D71921] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] hover:bg-transparent hover:text-[#F5F5F5]"
              >
                <RollText accentColor="text-[#F5F5F5]">View Work</RollText>
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </MagneticButton>

              <MagneticButton
                as="a"
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="OPEN ↗"
                className="group w-full justify-center gap-2 border border-[#222222] bg-[#111111] px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] hover:border-[#F5F5F5]"
              >
                <Github className="h-4 w-4" />
                <RollText accentColor="text-[#F5F5F5]">GitHub</RollText>
              </MagneticButton>

              <MagneticButton
                as="a"
                href={PROFILE.resumeUrl}
                download="Arjid_Biju_Resume.pdf"
                muteDefaultClick
                onClick={() => playDownload()}
                data-cursor="PDF ↓"
                className="group w-full justify-center gap-2 border border-[#222222] bg-[#111111] px-4 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] hover:border-[#D71921] hover:text-[#D71921]"
              >
                <Download className="h-4 w-4 text-[#D71921]" />
                <RollText>Resume</RollText>
              </MagneticButton>
            </div>
          </div>
        </div>

        {/* Bottom Spec Strip */}
        <div className="hero-reveal-block mt-16 grid grid-cols-2 gap-4 border-t border-[#222222] pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-[#888888] opacity-0 sm:grid-cols-4">
          <div onMouseEnter={playTick} className="group transition-transform duration-200 hover:-translate-y-0.5">
            <span className="block text-[#888888] transition-colors group-hover:text-[#D71921]">INSTITUTION</span>
            <span className="mt-1 block text-[#F5F5F5]">SWAMY SASWATHIKANANDA COLLEGE, POOTHOTTA</span>
          </div>
          <div onMouseEnter={playTick} className="group transition-transform duration-200 hover:-translate-y-0.5">
            <span className="block text-[#888888] transition-colors group-hover:text-[#D71921]">DISCIPLINE</span>
            <span className="mt-1 block text-[#F5F5F5]">CODE + POST-PROD</span>
          </div>
          <div onMouseEnter={playTick} className="group transition-transform duration-200 hover:-translate-y-0.5">
            <span className="block text-[#888888] transition-colors group-hover:text-[#D71921]">PRIMARY STACK</span>
            <span className="mt-1 block text-[#F5F5F5]">REACT // PYTHON // RESOLVE</span>
          </div>
          <div onMouseEnter={playTick} className="group transition-transform duration-200 hover:-translate-y-0.5">
            <span className="block text-[#888888] transition-colors group-hover:text-[#D71921]">INTERFACE</span>
            <span className="mt-1 block text-[#D71921]">60FPS // KINETIC</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
