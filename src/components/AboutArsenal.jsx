import { motion } from 'framer-motion';
import { Briefcase, Clapperboard, Cpu, ExternalLink, MapPin } from 'lucide-react';
import { ARSENAL, CREATIVE_EDITS, EXPERIENCE, PROFILE } from '../data/content';

export default function AboutArsenal() {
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
              03 // ARSENAL & EDITS
            </span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl">
              Profile, Film & Stack
            </h2>
          </div>
          <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#888888]">
            <MapPin className="h-3.5 w-3.5 text-[#D71921]" />
            <span>KOCHI, KERALA // INDIA</span>
          </div>
        </motion.div>

        {/* Asymmetric Grid: Bio + Creative Edit on Left, Skills Matrix on Right */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            {/* Compact Bio Card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="border border-[#222222] bg-[#111111] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#222222] pb-4 font-mono text-xs tracking-[0.18em]">
                <span className="text-[#D71921]">BIO // OPERATOR</span>
                <span className="text-[#888888]">@{PROFILE.handle}</span>
              </div>
              <p className="mt-5 font-sans text-base leading-relaxed text-[#F5F5F5]/90 sm:text-lg">
                {PROFILE.bio}
              </p>
            </motion.div>

            {/* Internship / Experience Card */}
            {EXPERIENCE.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.05 + idx * 0.08 }}
                className="border border-[#222222] bg-[#111111] p-6 transition-colors duration-300 hover:border-[#D71921]/70 sm:p-8"
              >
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

                <div className="mt-5 flex flex-wrap gap-2">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#222222] bg-[#0a0a0a] px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-[#F5F5F5]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}

            {/* Creative / Video Editing Showcase */}
            {CREATIVE_EDITS.map((edit, idx) => (
              <motion.div
                key={edit.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: 0.1 + idx * 0.1 }}
                className="group relative border border-[#222222] bg-[#111111] p-6 transition-colors duration-300 hover:border-[#D71921]/70 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-[#222222] pb-4">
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

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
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

                  {edit.linkUrl && (
                    <a
                      href={edit.linkUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 border border-[#222222] bg-[#0a0a0a] px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#F5F5F5] transition-colors hover:border-[#D71921] hover:text-[#D71921]"
                    >
                      <span>Watch on YouTube</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Right Column: Skills Matrix */}
          <div className="flex flex-col gap-5 lg:col-span-6">
            {ARSENAL.map((category, idx) => (
              <motion.div
                key={category.group}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="border border-[#222222] bg-[#111111] p-6 sm:p-7"
              >
                <div className="flex items-center justify-between border-b border-[#222222] pb-3.5">
                  <span className="font-mono text-xs tracking-[0.18em] text-[#F5F5F5]">
                    {category.group}
                  </span>
                  <Cpu className="h-4 w-4 text-[#D71921]" />
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {category.items.map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 border border-[#222222] bg-[#0a0a0a] px-3 py-2.5 font-mono text-xs text-[#F5F5F5] transition-colors hover:border-[#D71921]"
                    >
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#D71921]" />
                      <span className="truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
