import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Github, X } from 'lucide-react';
import { PROJECTS } from '../data/content';
import { playCardHover, playClick, playModalClose, playModalOpen, playTick } from '../utils/sfx';

function SpotlightCard({ project, index, onSelect }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.article
      layoutId={`project-card-${project.id}`}
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => {
        setIsHovered(true);
        playCardHover();
      }}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => {
        playModalOpen();
        onSelect(project);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(project);
        }
      }}
      className={`group relative cursor-pointer overflow-hidden border border-[#222222] p-6 transition-[border-color,background-color] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:border-[#D71921]/70 sm:p-8 ${
        project.featured ? 'bg-[#141414] lg:col-span-2' : 'bg-[#0e0e0e] lg:col-span-1'
      }`}
    >
      {/* Mouse-tracking radial spotlight glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(460px circle at ${coords.x}px ${coords.y}px, rgba(215, 25, 33, 0.13), rgba(255, 255, 255, 0.04) 40%, transparent 75%)`,
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between gap-8">
        {/* Top Row: Index + Category + Year */}
        <div>
          <div className="flex items-center justify-between gap-4 border-b border-[#222222] pb-4">
            <div className="flex items-center gap-3 font-mono text-xs tracking-[0.18em]">
              <span className="text-[#D71921]">[{project.index}]</span>
              <span className="text-[#888888]">{project.category}</span>
            </div>
            <div className="flex items-center gap-3 font-mono text-xs text-[#888888]">
              <span
                className={`hidden font-mono text-[10px] tracking-[0.14em] transition-opacity duration-200 lg:inline-block ${
                  isHovered ? 'text-[#D71921] opacity-100' : 'opacity-0'
                }`}
              >
                X:{Math.round(coords.x)} Y:{Math.round(coords.y)}
              </span>
              <span>{project.year}</span>
              <ArrowUpRight className="h-4 w-4 text-[#888888] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D71921]" />
            </div>
          </div>

          <div className={`mt-6 ${project.featured ? 'grid gap-6 lg:grid-cols-12 lg:items-end' : ''}`}>
            <div className={project.featured ? 'lg:col-span-7' : ''}>
              <h3 className="font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-4xl">
                {project.title}
              </h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-[#888888] sm:text-base">
                {project.summary}
              </p>
            </div>

            {project.featured && (
              <div className="grid grid-cols-3 gap-3 border-t border-[#222222] pt-4 lg:col-span-5 lg:border-t-0 lg:border-l lg:pl-6 lg:pt-0">
                {project.metrics.map((m) => (
                  <div key={m.label}>
                    <span className="block font-mono text-[10px] tracking-[0.16em] text-[#555555]">
                      {m.label}
                    </span>
                    <span className="mt-1 block font-mono text-xs text-[#F5F5F5]">
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Row: Stack Pills & Inspect Prompt */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech, techIdx) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.3, delay: 0.15 + techIdx * 0.04 }}
                className="border border-[#222222] bg-[#0a0a0a] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F5F5F5] transition-colors group-hover:border-[#333333]"
              >
                {tech}
              </motion.span>
            ))}
          </div>

          <span className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-[0.16em] text-[#888888] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[#D71921]">
            INSPECT SPEC →
          </span>
        </div>
      </div>

      {/* Subtle corner crosshair ticks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-2 right-2 font-mono text-[10px] text-[#333333] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D71921] group-hover:opacity-100"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-2 left-2 font-mono text-[10px] text-[#333333] opacity-0 transition-all duration-300 group-hover:-translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#D71921] group-hover:opacity-100"
      >
        +
      </span>
    </motion.article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  useEffect(() => {
    if (!selectedProject) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        playModalClose();
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section id="work" className="scroll-mt-16 border-b border-[#222222] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Spec-Sheet Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mb-12 flex flex-col justify-between gap-4 border-b border-[#222222] pb-6 sm:flex-row sm:items-end"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.2em] text-[#D71921]">
              01 // SELECTED WORK
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Engineered Systems
            </h2>
          </div>
          <p className="max-w-md font-sans text-sm text-[#888888]">
            Production builds, hackathon telemetry, and cross-platform tools. Select any module to inspect architecture and repository.
          </p>
        </motion.div>

        {/* Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {PROJECTS.map((project, index) => (
            <SpotlightCard
              key={project.id}
              project={project}
              index={index}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* Animated Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => {
              playModalClose();
              setSelectedProject(null);
            }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              layoutId={`project-card-${selectedProject.id}`}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl border border-[#222222] bg-[#111111] p-6 sm:p-8"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between gap-4 border-b border-[#222222] pb-5">
                <div>
                  <div className="flex items-center gap-3 font-mono text-xs tracking-[0.18em]">
                    <span className="text-[#D71921]">[{selectedProject.index}]</span>
                    <span className="text-[#888888]">{selectedProject.category}</span>
                    <span className="text-[#555555]">•</span>
                    <span className="text-[#888888]">{selectedProject.year}</span>
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5]">
                    {selectedProject.title}
                  </h3>
                </div>

                <button
                  onClick={() => {
                    playModalClose();
                    setSelectedProject(null);
                  }}
                  aria-label="Close project details"
                  className="border border-[#222222] bg-[#0a0a0a] p-2 text-[#888888] transition-colors hover:border-[#D71921] hover:text-[#F5F5F5]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Optional Image Preview */}
              {selectedProject.imageUrl && (
                <div className="mt-5 overflow-hidden border border-[#222222]">
                  <img
                    src={selectedProject.imageUrl}
                    alt={selectedProject.title}
                    className="h-56 w-full object-cover"
                  />
                </div>
              )}

              {/* Summary & Metrics */}
              <div className="mt-6 space-y-6">
                <p className="font-sans text-base leading-relaxed text-[#F5F5F5]/90">
                  {selectedProject.summary}
                </p>

                <div className="grid grid-cols-1 gap-3 border border-[#222222] bg-[#0a0a0a] p-4 sm:grid-cols-3">
                  {selectedProject.metrics.map((m) => (
                    <div key={m.label}>
                      <span className="block font-mono text-[10px] tracking-[0.16em] text-[#888888]">
                        {m.label}
                      </span>
                      <span className="mt-1 block font-mono text-xs font-medium text-[#F5F5F5]">
                        {m.value}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Stack Pills */}
                <div>
                  <span className="mb-2.5 block font-mono text-[11px] uppercase tracking-[0.18em] text-[#888888]">
                    TECH STACK
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className="border border-[#222222] bg-[#0a0a0a] px-3 py-1.5 font-mono text-xs uppercase tracking-wider text-[#F5F5F5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[#222222] pt-5">
                {selectedProject.liveUrl && (
                  <a
                    href={selectedProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#222222] bg-[#0a0a0a] px-5 py-2.5 font-mono text-xs uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:border-[#F5F5F5]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span>Live Demo</span>
                  </a>
                )}
                <a
                  href={selectedProject.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#D71921] bg-[#D71921] px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#F5F5F5] transition-colors hover:bg-transparent"
                >
                  <Github className="h-3.5 w-3.5" />
                  <span>Open Repository</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
