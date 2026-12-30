import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Briefcase, Clapperboard, Cpu, Download, ExternalLink, FileCheck2, MapPin, X } from 'lucide-react';
import { ARSENAL, CREATIVE_EDITS, EXPERIENCE, PROFILE } from '../data/content';
import { playCardHover, playClick, playDownload, playModalClose, playModalOpen, playTick } from '../utils/sfx';

export default function AboutArsenal() {
  const [activeInternshipCert, setActiveInternshipCert] = useState(null);

  useEffect(() => {
    if (!activeInternshipCert) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        playModalClose();
        setActiveInternshipCert(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeInternshipCert]);

  return (
    <section id="arsenal" className="scroll-mt-16 border-b border-[#222222] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-[#222222] pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#D71921]">
              03 // ARSENAL &amp; EDITS
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Profile, Film &amp; Stack
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#888888]">
            <MapPin className="h-3.5 w-3.5 text-[#D71921]" />
            <span>KOCHI, KERALA // INDIA</span>
          </div>
        </motion.div>

        <div className="space-y-6">
          {/* Row 1: Bio + Internship Side-by-Side */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Compact Bio Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-between border border-[#222222] bg-[#111111] p-6 sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#222222] pb-4 font-mono text-xs tracking-[0.18em]">
                  <span className="text-[#D71921]">BIO // OPERATOR</span>
                  <span className="text-[#888888]">@{PROFILE.handle}</span>
                </div>
                <p className="mt-5 font-sans text-base leading-relaxed text-[#F5F5F5]/90 sm:text-lg">
                  {PROFILE.bio}
                </p>
              </div>

              <div className="mt-6 border-t border-[#222222] pt-4">
                <a
                  href={PROFILE.resumeUrl}
                  download="Arjid_Biju_Resume.pdf"
                  onMouseEnter={playTick}
                  onClick={() => playDownload()}
                  className="inline-flex items-center gap-2 border border-[#222222] bg-[#0a0a0a] px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#D71921] hover:text-[#D71921]"
                >
                  <Download className="h-3.5 w-3.5 text-[#D71921]" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </motion.div>

            {/* Internship / Experience Card */}
            {EXPERIENCE.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.05 + idx * 0.08 }}
                className="flex flex-col justify-between border border-[#222222] bg-[#111111] p-6 transition-colors duration-300 hover:border-[#D71921]/70 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#222222] pb-4">
                    <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em]">
                      <Briefcase className="h-4 w-4 text-[#D71921]" />
                      <span className="text-[#F5F5F5]">{exp.index} // INTERNSHIP</span>
                    </div>
                    <span className="border border-[#D71921]/50 bg-[#0a0a0a] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#D71921]">
                      {exp.duration}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#F5F5F5]">
                    {exp.role}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#888888]">
                    {exp.company} • {exp.period}
                  </p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#888888]">
                    {exp.summary}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#222222] pt-4">
                  <div className="flex flex-wrap gap-2">
                    {exp.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#222222] bg-[#0a0a0a] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F5F5F5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {exp.imageUrl && (
                    <button
                      type="button"
                      onMouseEnter={playTick}
                      onClick={() => {
                        playModalOpen();
                        setActiveInternshipCert(exp);
                      }}
                      className="inline-flex items-center gap-1.5 border border-[#222222] bg-[#0a0a0a] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:border-[#D71921] hover:text-[#D71921]"
                    >
                      <FileCheck2 className="h-3.5 w-3.5 text-[#D71921]" />
                      <span>View Certificate</span>
                    </button>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Row 2: Creative / Video Editing Showcase */}
          <div className={`grid grid-cols-1 gap-6 ${CREATIVE_EDITS.length === 1 ? '' : 'lg:grid-cols-2'}`}>
            {CREATIVE_EDITS.map((edit, idx) => (
              <motion.div
                key={edit.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.08 + idx * 0.08 }}
                className="group relative flex flex-col justify-between border border-[#222222] bg-[#111111] p-6 transition-colors duration-300 hover:border-[#D71921]/70 sm:p-8"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 border-b border-[#222222] pb-4">
                    <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.18em]">
                      <Clapperboard className="h-4 w-4 text-[#D71921]" />
                      <span className="text-[#F5F5F5]">{edit.index}</span>
                    </div>
                    <span className="border border-[#222222] bg-[#0a0a0a] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-[#888888]">
                      {edit.tool}
                    </span>
                  </div>

                  {edit.thumbnailUrl && (
                    <div className="mt-5 overflow-hidden border border-[#222222]">
                      <img
                        src={edit.thumbnailUrl}
                        alt={edit.title}
                        className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                      />
                    </div>
                  )}

                  <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-[#F5F5F5]">
                    {edit.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-[#D71921]">
                    {edit.role}
                  </p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-[#888888]">
                    {edit.summary}
                  </p>

                  {/* Minimalist DaVinci NLE Timeline Strip */}
                  <div
                    aria-hidden="true"
                    className="mt-5 border border-[#222222] bg-[#0a0a0a] p-3 font-mono text-[10px] tracking-[0.14em]"
                  >
                    <div className="mb-2 flex items-center justify-between border-b border-[#222222] pb-1.5 text-[#555555]">
                      <span>00:00:00:00</span>
                      <span className="text-[#D71921]">24.00 FPS // REC.709</span>
                      <span>00:02:48:12</span>
                    </div>
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2">
                        <span className="w-8 shrink-0 text-[#888888]">V2</span>
                        <div className="h-2.5 flex-1 bg-[#161616]">
                          <div className="h-full w-3/5 bg-[#D71921]/75 transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:w-4/5" />
                        </div>
                        <span className="hidden w-16 text-right text-[#555555] sm:inline">GRADE</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-8 shrink-0 text-[#888888]">V1</span>
                        <div className="h-2.5 flex-1 bg-[#161616]">
                          <div className="h-full w-4/5 bg-[#F5F5F5]/25 transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:w-[92%]" />
                        </div>
                        <span className="hidden w-16 text-right text-[#555555] sm:inline">CUTS</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-8 shrink-0 text-[#888888]">A1</span>
                        <div className="h-2.5 flex-1 bg-[#161616]">
                          <div className="h-full w-11/12 bg-[#888888]/30 transition-[width] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:w-full" />
                        </div>
                        <span className="hidden w-16 text-right text-[#555555] sm:inline">SYNC</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#222222] pt-4">
                  <div className="flex flex-wrap gap-2">
                    {edit.tags.map((tag) => (
                      <span
                        key={tag}
                        className="border border-[#222222] bg-[#0a0a0a] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F5F5F5]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {(edit.links || (edit.linkUrl ? [{ label: 'Watch on YouTube', url: edit.linkUrl }] : [])).map((item) => (
                      <a
                        key={item.url}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 border border-[#222222] bg-[#0a0a0a] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:border-[#D71921] hover:text-[#D71921]"
                      >
                        <span>{item.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Row 3: 3-Column Technical Skills Matrix */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {ARSENAL.map((category, idx) => (
              <motion.div
                key={category.group}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="border border-[#222222] bg-[#111111] p-6"
              >
                <div className="flex items-center justify-between border-b border-[#222222] pb-3.5">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#F5F5F5]">
                    {category.group}
                  </span>
                  <Cpu className="h-4 w-4 text-[#D71921]" />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-2.5 md:grid-cols-1 xl:grid-cols-2">
                  {category.items.map((item, itemIdx) => (
                    <motion.div
                      key={item}
                      initial={{ opacity: 0, scale: 0.96 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.28, delay: Math.min(itemIdx * 0.04, 0.24) }}
                      whileHover={{ x: 3 }}
                      onMouseEnter={playTick}
                      className="group/skill flex items-center gap-2 border border-[#222222] bg-[#0a0a0a] px-3 py-2.5 font-mono text-xs text-[#F5F5F5] transition-colors hover:border-[#D71921]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D71921] transition-transform duration-200 group-hover/skill:scale-150" />
                      <span>{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Internship Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeInternshipCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              playModalClose();
              setActiveInternshipCert(null);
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
                    {activeInternshipCert.index} // {activeInternshipCert.duration}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F5F5]">
                    {activeInternshipCert.company}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    playModalClose();
                    setActiveInternshipCert(null);
                  }}
                  aria-label="Close internship certificate preview"
                  className="border border-[#222222] bg-[#0a0a0a] p-2 text-[#888888] transition-colors hover:border-[#D71921] hover:text-[#F5F5F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 overflow-hidden border border-[#222222] bg-[#050505]">
                <img
                  src={activeInternshipCert.imageUrl}
                  alt={`${activeInternshipCert.company} internship certificate`}
                  className="max-h-[60vh] w-full object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
