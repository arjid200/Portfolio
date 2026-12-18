import { useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Award, Cloud, ExternalLink, ShieldCheck, X } from 'lucide-react';
import { CERTIFICATIONS, CLOUD_BADGES } from '../data/content';

const CERT_FILTERS = ['ALL', 'HACKATHON', 'CYBERSECURITY', 'AI & TECH'];

function TiltCredentialCard({ cert, index, onSelect }) {
  const cardRef = useRef(null);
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
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3) }}
      style={{ perspective: 1000 }}
    >
      <motion.article
        ref={cardRef}
        style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onClick={() => onSelect(cert)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(cert);
          }
        }}
        className="group relative flex h-full cursor-pointer flex-col justify-between border border-[#222222] bg-[#111111] transition-colors duration-300 hover:border-[#D71921]"
      >
        {/* Top Ticket Section */}
        <div className="p-6 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs tracking-[0.18em] text-[#D71921]">
              {cert.code}
            </span>
            <span className="inline-flex items-center gap-1.5 border border-[#222222] bg-[#0a0a0a] px-2.5 py-1 font-mono text-[10px] tracking-[0.16em] text-[#F5F5F5]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" />
              {cert.status}
            </span>
          </div>

          <h3 className="mt-5 font-display text-xl font-bold tracking-tight text-[#F5F5F5] sm:text-2xl">
            {cert.title}
          </h3>
          <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#888888]">
            ISSUER // {cert.issuer}
          </p>
          <p className="mt-4 font-sans text-sm leading-relaxed text-[#888888]">
            {cert.description}
          </p>
        </div>

        <div>
          {/* Perforated Ticket Divider */}
          <div className="relative flex items-center">
            <div className="h-4 w-2 rounded-r-full border-y border-r border-[#222222] bg-[#0a0a0a]" />
            <div className="w-full border-t border-dashed border-[#222222]" />
            <div className="h-4 w-2 rounded-l-full border-y border-l border-[#222222] bg-[#0a0a0a]" />
          </div>

          {/* Bottom Ticket Stub */}
          <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 font-mono text-xs sm:px-7">
            <div className="flex items-center gap-3 text-[#888888]">
              <span>
                DATE: <strong className="font-normal text-[#F5F5F5]">{cert.date}</strong>
              </span>
              <span className="hidden sm:inline text-[#222222]">|</span>
              <span className="hidden max-w-[170px] truncate sm:inline">
                ID: <strong className="font-normal text-[#F5F5F5]">{cert.credentialId}</strong>
              </span>
            </div>
            <span className="text-[11px] uppercase tracking-[0.16em] text-[#888888] transition-colors group-hover:text-[#D71921]">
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

  const filteredCerts =
    filter === 'ALL'
      ? CERTIFICATIONS
      : CERTIFICATIONS.filter((cert) => cert.category === filter);

  return (
    <section id="certifications" className="border-b border-[#222222] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header + Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-[#222222] pb-6 lg:flex-row lg:items-end"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#D71921]">
              02 // CERTIFICATIONS
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Credential Vault
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {CERT_FILTERS.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`border px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] transition-colors ${
                  filter === cat
                    ? 'border-[#D71921] bg-[#D71921] text-[#F5F5F5]'
                    : 'border-[#222222] bg-[#111111] text-[#888888] hover:border-[#F5F5F5] hover:text-[#F5F5F5]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Credential Ticket Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {filteredCerts.map((cert, index) => (
            <TiltCredentialCard
              key={cert.id}
              cert={cert}
              index={index}
              onSelect={setActiveCert}
            />
          ))}
        </div>

        {/* Google Cloud Skill & Completion Badges Sub-Matrix */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-12 border border-[#222222] bg-[#111111] p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#222222] pb-4">
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em] text-[#F5F5F5]">
              <Cloud className="h-4 w-4 text-[#D71921]" />
              <span>GOOGLE CLOUD // SKILL &amp; COMPLETION BADGES</span>
            </div>
            <span className="font-mono text-[11px] tracking-[0.16em] text-[#888888]">
              {CLOUD_BADGES.length} VERIFIED BADGES
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CLOUD_BADGES.map((badge) => (
              <div
                key={badge.id}
                className="flex flex-col justify-between border border-[#222222] bg-[#0a0a0a] p-4 transition-colors hover:border-[#D71921]"
              >
                <div>
                  <span className="block font-mono text-[10px] tracking-[0.15em] text-[#D71921]">
                    {badge.tier}
                  </span>
                  <h4 className="mt-2 font-sans text-sm font-medium leading-snug text-[#F5F5F5]">
                    {badge.title}
                  </h4>
                </div>
                <span className="mt-3 block font-mono text-[10px] tracking-[0.16em] text-[#888888]">
                  EARNED // {badge.date}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Lightbox Preview Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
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
                  onClick={() => setActiveCert(null)}
                  aria-label="Close credential preview"
                  className="border border-[#222222] bg-[#0a0a0a] p-2 text-[#888888] transition-colors hover:border-[#D71921] hover:text-[#F5F5F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Certificate Record Frame */}
              <div className="mt-5 overflow-hidden border border-[#222222] bg-[#0a0a0a]">
                <div className="dot-matrix-surface flex h-44 flex-col items-center justify-center p-6 text-center">
                  <Award className="h-9 w-9 text-[#D71921]" />
                  <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-[#F5F5F5]">
                    CREDENTIAL RECORD // {activeCert.status}
                  </p>
                  <p className="mt-1 font-mono text-[11px] text-[#888888]">
                    Issued {activeCert.date} by {activeCert.issuer}
                  </p>
                </div>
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
