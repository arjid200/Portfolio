import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Award, ChevronDown, ChevronUp, Cloud, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATIONS, CLOUD_BADGES } from '../data/content';
import { playCardHover, playClick, playModalClose, playModalOpen, playTabSwitch, playTick } from '../utils/sfx';
import { HairlineRule, MaskedHeading } from './RevealText';

const CERT_FILTERS = ['ALL', 'HACKATHON', 'CYBERSECURITY', 'AI & TECH'];

function TiltCredentialCard({ cert, index, onSelect }) {
  const cardRef = useRef(null);
  const [sheen, setSheen] = useState({ x: 50, y: 50, active: false });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { stiffness: 220, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(xPct);
    mouseY.set(yPct);
    setSheen({
      x: Math.round(((e.clientX - rect.left) / rect.width) * 100),
      y: Math.round(((e.clientY - rect.top) / rect.height) * 100),
      active: true,
    });
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
    setSheen((prev) => ({ ...prev, active: false }));
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2) }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        ref={cardRef}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseEnter={playCardHover}
        onMouseLeave={handleMouseLeave}
        onClick={() => {
          playModalOpen();
          onSelect(cert);
        }}
        role="button"
        tabIndex={0}
        data-cursor="VERIFY"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(cert);
          }
        }}
        className="group relative flex h-full cursor-pointer flex-col justify-between overflow-hidden border border-[#222222] bg-[#111111] transition-colors duration-300 hover:border-[#D71921]"
      >
        {/* Holographic Specular Foil Sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: sheen.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${sheen.x}% ${sheen.y}%, rgba(255, 255, 255, 0.08), rgba(215, 25, 33, 0.06) 35%, transparent 72%)`,
          }}
        />
        {/* Top Ticket Section */}
        <div className="p-4 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs tracking-[0.18em] text-[#D71921]">
              {cert.code}
            </span>
            <span className="inline-flex items-center gap-1.5 border border-[#222222] bg-[#0a0a0a] px-2 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#F5F5F5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
              {cert.status}
            </span>
          </div>

          <h3 className="mt-3 font-display text-lg font-bold tracking-tight text-[#F5F5F5] sm:mt-5 sm:text-2xl">
            {cert.title}
          </h3>
          <p className="mt-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#888888] sm:mt-2 sm:text-xs">
            ISSUER // {cert.issuer}
          </p>
          <p className="mt-2.5 line-clamp-2 font-sans text-xs leading-relaxed text-[#888888] sm:mt-4 sm:line-clamp-none sm:text-sm">
            {cert.description}
          </p>
        </div>

        <div>
          {/* Perforated Ticket Divider */}
          <div className="relative flex items-center">
            <div className="h-3 w-1.5 rounded-r-full border-y border-r border-[#222222] bg-[#0a0a0a] sm:h-4 sm:w-2" />
            <div className="w-full border-t border-dashed border-[#222222]" />
            <div className="h-3 w-1.5 rounded-l-full border-y border-l border-[#222222] bg-[#0a0a0a] sm:h-4 sm:w-2" />
          </div>

          {/* Bottom Ticket Stub */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 font-mono text-[11px] sm:gap-4 sm:px-7 sm:py-4 sm:text-xs">
            <div className="flex items-center gap-3 text-[#888888]">
              <span>
                DATE: <strong className="font-normal text-[#F5F5F5]">{cert.date}</strong>
              </span>
              <span className="hidden sm:inline text-[#222222]">|</span>
              <span className="hidden max-w-[170px] truncate sm:inline">
                ID: <strong className="font-normal text-[#F5F5F5]">{cert.credentialId}</strong>
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-[0.16em] text-[#888888] transition-colors group-hover:text-[#D71921] sm:text-[11px]">
              VIEW TICKET →
            </span>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function Certifications() {
  const [activeCert, setActiveCert] = useState(null);
  const [filter, setFilter] = useState('ALL');
  const [showAllCerts, setShowAllCerts] = useState(false);
  const [showAllBadges, setShowAllBadges] = useState(false);

  useEffect(() => {
    if (!activeCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        playModalClose();
        setActiveCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCert]);

  const filteredCerts =
    filter === 'ALL'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === filter);

  const visibleCerts =
    filter === 'ALL' && !showAllCerts ? filteredCerts.slice(0, 4) : filteredCerts;

  const visibleBadges = showAllBadges ? CLOUD_BADGES : CLOUD_BADGES.slice(0, 4);

  return (
    <section id="certifications" className="scroll-mt-16 border-b border-[#222222] py-16 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header + Category Filter */}
        <div className="mb-8 sm:mb-10">
          <div className="flex flex-col justify-between gap-6 pb-6 lg:flex-row lg:items-end">
            <div>
              <span className="font-mono text-xs tracking-[0.2em] text-[#D71921]">
                02 // CERTIFICATIONS
              </span>
              <MaskedHeading className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
                Credential Vault
              </MaskedHeading>
            </div>

            <div className="flex flex-wrap gap-2">
              {CERT_FILTERS.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onMouseEnter={playTick}
                    onClick={() => {
                      playTabSwitch();
                      setFilter(cat);
                      setShowAllCerts(false);
                    }}
                    className={`relative border px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] transition-colors ${
                      active
                        ? 'border-[#D71921] text-[#F5F5F5]'
                        : 'border-[#222222] bg-[#111111] text-[#888888] hover:border-[#F5F5F5] hover:text-[#F5F5F5]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="cert-filter-pill"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                        className="absolute inset-0 bg-[#D71921]"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
          <HairlineRule />
        </div>

        {/* Credential Ticket Grid */}
        <div className="grid grid-cols-1 gap-4 sm:gap-6 lg:grid-cols-2">
          {visibleCerts.map((cert, index) => (
            <TiltCredentialCard
              key={cert.id}
              cert={cert}
              index={index}
              onSelect={setActiveCert}
            />
          ))}
        </div>

        {/* Expand / Collapse Toggle when viewing ALL */}
        {filter === 'ALL' && filteredCerts.length > 4 && (
          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onMouseEnter={playTick}
              onClick={() => {
                playClick();
                setShowAllCerts((prev) => !prev);
              }}
              className="inline-flex items-center gap-2 border border-[#222222] bg-[#111111] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#D71921] hover:text-[#D71921]"
            >
              {showAllCerts ? (
                <>
                  <span>SHOW LESS</span>
                  <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  <span>VIEW ALL {filteredCerts.length} CREDENTIALS</span>
                  <ChevronDown className="h-4 w-4" />
                </>
              )}
            </button>
          </div>
        )}

        {/* Google Cloud Skill & Completion Badges Sub-Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-10 border border-[#222222] bg-[#111111] p-4 sm:mt-12 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222222] pb-4">
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#F5F5F5]">
              <Cloud className="h-4 w-4 text-[#D71921]" />
              <span>GOOGLE CLOUD // BADGES</span>
            </div>
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#888888]">
              {CLOUD_BADGES.length} VERIFIED
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {visibleBadges.map((badge, idx) => {
              const MotionCard = badge.verifyUrl ? motion.a : motion.div;
              const linkProps = badge.verifyUrl
                ? {
                    href: badge.verifyUrl,
                    target: '_blank',
                    rel: 'noopener noreferrer',
                  }
                : {};
              return (
                <MotionCard
                  key={badge.id}
                  {...linkProps}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{ duration: 0.35, delay: Math.min(idx * 0.04, 0.25) }}
                  whileHover={{ y: -2 }}
                  onMouseEnter={playTick}
                  className="group flex flex-col justify-between border border-[#222222] bg-[#0a0a0a] p-3.5 transition-colors hover:border-[#D71921] sm:p-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="block font-mono text-[10px] tracking-[0.15em] text-[#D71921]">
                        {badge.tier}
                      </span>
                      {badge.verifyUrl && (
                        <ExternalLink className="h-3 w-3 shrink-0 text-[#888888] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D71921]" />
                      )}
                    </div>
                    <h4 className="mt-1.5 font-sans text-sm font-medium leading-snug text-[#F5F5F5]">
                      {badge.title}
                    </h4>
                  </div>
                  <span className="mt-2.5 block font-mono text-[10px] tracking-[0.16em] text-[#888888]">
                    {badge.verifyUrl ? `VERIFY // ${badge.date}` : `EARNED // ${badge.date}`}
                  </span>
                </MotionCard>
              );
            })}
          </div>

          {CLOUD_BADGES.length > 4 && (
            <div className="mt-5 flex justify-center">
              <button
                type="button"
                onMouseEnter={playTick}
                onClick={() => {
                  playClick();
                  setShowAllBadges((prev) => !prev);
                }}
                className="inline-flex items-center gap-2 border border-[#222222] bg-[#0a0a0a] px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888] transition-colors hover:border-[#D71921] hover:text-[#F5F5F5]"
              >
                {showAllBadges ? (
                  <>
                    <span>SHOW FEWER BADGES</span>
                    <ChevronUp className="h-3.5 w-3.5" />
                  </>
                ) : (
                  <>
                    <span>SHOW ALL {CLOUD_BADGES.length} BADGES</span>
                    <ChevronDown className="h-3.5 w-3.5" />
                  </>
                )}
              </button>
            </div>
          )}
        </motion.div>
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              playModalClose();
              setActiveCert(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl border border-[#222222] bg-[#111111] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#222222] pb-4">
                <div>
                  <span className="font-mono text-xs tracking-[0.18em] text-[#D71921]">
                    {activeCert.code} // {activeCert.credentialId}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F5] sm:text-3xl">
                    {activeCert.title}
                  </h3>
                </div>
                <button
                  onClick={() => {
                    playModalClose();
                    setActiveCert(null);
                  }}
                  aria-label="Close credential preview"
                  className="border border-[#222222] bg-[#0a0a0a] p-2 text-[#888888] transition-colors hover:border-[#D71921] hover:text-[#F5F5F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Certificate Record Frame */}
              <div className="mt-5 overflow-hidden border border-[#222222] bg-[#0a0a0a]">
                {activeCert.imageUrl ? (
                  <img
                    src={activeCert.imageUrl}
                    alt={`${activeCert.title} certificate`}
                    className="max-h-[55vh] w-full bg-[#050505] object-contain"
                  />
                ) : (
                  <div className="dot-matrix-surface flex h-44 flex-col items-center justify-center p-6 text-center">
                    <Award className="h-9 w-9 text-[#D71921]" />
                    <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F5F5]">
                      CREDENTIAL RECORD // {activeCert.status}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-[#888888]">
                      Issued {activeCert.date} by {activeCert.issuer}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-5 font-sans text-sm leading-relaxed text-[#888888]">
                {activeCert.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-[#222222] pt-5">
                <div className="flex items-center gap-2 font-mono text-xs text-[#888888]">
                  <ShieldCheck className="h-4 w-4 text-[#D71921]" />
                  <span>{activeCert.issuer}</span>
                </div>

                {activeCert.verifyUrl && activeCert.verifyUrl !== '#' && (
                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#D71921] bg-[#D71921] px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:bg-transparent"
                  >
                    <span>Verify Credential</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
