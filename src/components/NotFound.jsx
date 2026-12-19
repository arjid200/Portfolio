import { motion } from 'framer-motion';
import { ArrowLeft, Terminal } from 'lucide-react';
import MagneticButton from './MagneticButton';

export default function NotFound() {
  const handleGoHome = () => {
    window.history.pushState({}, '', '/');
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#0a0a0a] px-4 py-20 text-[#F5F5F5]">
      {/* Subtle radial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_30%,#0a0a0a_100%)]"
      />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-xl border border-[#222222] bg-[#111111] p-8 sm:p-12"
      >
        <div className="flex items-center justify-between border-b border-[#222222] pb-4 font-mono text-xs tracking-[0.18em]">
          <div className="flex items-center gap-2 text-[#D71921]">
            <Terminal className="h-3.5 w-3.5" />
            <span>ERR // 404</span>
          </div>
          <span className="text-[#888888]">SIGNAL LOST</span>
        </div>

        <h1 className="mt-8 font-display text-7xl font-bold leading-none tracking-tighter text-[#F5F5F5] sm:text-8xl">
          404<span className="text-[#D71921]">.</span>
        </h1>

        <p className="mt-5 font-mono text-base text-[#F5F5F5] sm:text-lg">
          lol why are you here hahaha.
        </p>
        <p className="mt-2 font-sans text-sm text-[#888888]">
          The route you requested doesn&apos;t exist on this node. Head back to the main portfolio terminal.
        </p>

        <div className="mt-8 border-t border-[#222222] pt-6">
          <MagneticButton
            onClick={handleGoHome}
            className="gap-2.5 border border-[#D71921] bg-[#D71921] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] hover:bg-transparent"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>RETURN HOME ( / )</span>
          </MagneticButton>
        </div>
      </motion.div>
    </main>
  );
}
