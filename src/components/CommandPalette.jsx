import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Copy, Download, Hash, Search, Terminal, Volume2, X } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/content';
import { isSfxEnabled, playClick, playDownload, playModalClose, playModalOpen, playSuccess, playTick, toggleSfx } from '../utils/sfx';

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef(null);

  const scrollTo = (selector) => {
    const el = document.querySelector(selector);
    if (!el) return;
    if (window.__lenis) {
      window.__lenis.scrollTo(el, { offset: -56 });
    } else {
      const y = el.getBoundingClientRect().top + window.scrollY - 56;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
    el.classList.remove('section-lock-flash');
    void el.offsetWidth;
    el.classList.add('section-lock-flash');
  };

  const commands = useMemo(
    () => [
      {
        id: 'nav-work',
        group: 'NAVIGATION',
        label: 'Jump to 01 // Selected Work',
        hint: '#work',
        icon: Hash,
        action: () => scrollTo('#work'),
      },
      {
        id: 'nav-certs',
        group: 'NAVIGATION',
        label: 'Jump to 02 // Certifications',
        hint: '#certifications',
        icon: Hash,
        action: () => scrollTo('#certifications'),
      },
      {
        id: 'nav-arsenal',
        group: 'NAVIGATION',
        label: 'Jump to 03 // Arsenal & Edits',
        hint: '#arsenal',
        icon: Hash,
        action: () => scrollTo('#arsenal'),
      },
      {
        id: 'nav-signal',
        group: 'NAVIGATION',
        label: 'Jump to 04 // Signal (Contact)',
        hint: '#signal',
        icon: Hash,
        action: () => scrollTo('#signal'),
      },
      {
        id: 'act-resume',
        group: 'ACTIONS',
        label: 'Download Resume (PDF)',
        hint: 'PDF',
        icon: Download,
        action: () => {
          playDownload();
          const a = document.createElement('a');
          a.href = PROFILE.resumeUrl;
          a.download = 'Arjid_Biju_Resume.pdf';
          a.click();
        },
      },
      {
        id: 'act-email',
        group: 'ACTIONS',
        label: `Copy Email (${PROFILE.email})`,
        hint: 'CLIPBOARD',
        icon: Copy,
        action: async () => {
          try {
            await navigator.clipboard.writeText(PROFILE.email);
          } catch {
            // ignore
          }
          playSuccess();
        },
      },
      {
        id: 'act-sfx',
        group: 'ACTIONS',
        label: `Toggle Sound FX (Currently ${isSfxEnabled() ? 'ON' : 'OFF'})`,
        hint: 'AUDIO',
        icon: Volume2,
        action: () => toggleSfx(),
      },
      ...PROJECTS.map((p) => ({
        id: `proj-${p.id}`,
        group: 'REPOSITORIES',
        label: `Open ${p.title} on GitHub`,
        hint: p.category,
        icon: ArrowUpRight,
        action: () => window.open(p.repoUrl, '_blank', 'noopener,noreferrer'),
      })),
      {
        id: 'soc-yt',
        group: 'SOCIALS',
        label: 'Open YouTube (@Arjid_)',
        hint: 'VIDEO EDITS',
        icon: ArrowUpRight,
        action: () => window.open(PROFILE.socials.youtube, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'soc-li',
        group: 'SOCIALS',
        label: 'Open LinkedIn (in/arjidbiju)',
        hint: 'PROFILE',
        icon: ArrowUpRight,
        action: () => window.open(PROFILE.socials.linkedin, '_blank', 'noopener,noreferrer'),
      },
    ],
    []
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.group.toLowerCase().includes(q) ||
        c.hint.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    if (open) {
      playModalOpen();
      setQuery('');
      setSelectedIdx(0);
      setTimeout(() => inputRef.current?.focus(), 30);
    }
  }, [open]);

  useEffect(() => {
    setSelectedIdx(0);
  }, [query]);

  const execute = (cmd) => {
    if (!cmd) return;
    playClick();
    onClose();
    cmd.action();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      playTick();
      setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      playTick();
      setSelectedIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      execute(filtered[selectedIdx]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      playModalClose();
      onClose();
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={() => {
            playModalClose();
            onClose();
          }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-20 backdrop-blur-sm sm:pt-28"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -8 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            role="dialog"
            aria-label="Command palette"
            className="w-full max-w-xl border border-[#222222] bg-[#111111] shadow-2xl"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-[#222222] bg-[#0a0a0a] px-4 py-2.5 font-mono text-[10px] tracking-[0.18em] text-[#888888]">
              <div className="flex items-center gap-2">
                <Terminal className="h-3.5 w-3.5 text-[#D71921]" />
                <span>ARJID_// COMMAND TERMINAL</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  playModalClose();
                  onClose();
                }}
                aria-label="Close command palette"
                className="text-[#888888] transition-colors hover:text-[#F5F5F5]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Search Input */}
            <div className="flex items-center gap-3 border-b border-[#222222] px-4 py-3.5">
              <Search className="h-4 w-4 shrink-0 text-[#D71921]" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, or action..."
                className="w-full bg-transparent font-mono text-xs text-[#F5F5F5] placeholder-[#555555] outline-none sm:text-sm"
              />
              <span className="hidden border border-[#222222] bg-[#0a0a0a] px-2 py-0.5 font-mono text-[10px] text-[#888888] sm:inline">
                ESC
              </span>
            </div>

            {/* Command List */}
            <div className="max-h-80 overflow-y-auto divide-y divide-[#222222]/60">
              {filtered.length === 0 ? (
                <div className="px-4 py-8 text-center font-mono text-xs text-[#888888]">
                  NO MATCHING COMMANDS
                </div>
              ) : (
                filtered.map((cmd, idx) => {
                  const Icon = cmd.icon;
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={cmd.id}
                      type="button"
                      onMouseEnter={() => {
                        setSelectedIdx(idx);
                        playTick();
                      }}
                      onClick={() => execute(cmd)}
                      className={`flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors ${
                        active ? 'bg-[#1a1a1a]' : 'bg-transparent hover:bg-[#161616]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon
                          className={`h-3.5 w-3.5 shrink-0 ${
                            active ? 'text-[#D71921]' : 'text-[#888888]'
                          }`}
                        />
                        <span className="truncate font-sans text-sm text-[#F5F5F5]">
                          {cmd.label}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] tracking-[0.16em] text-[#888888]">
                        {cmd.hint}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="flex items-center justify-between border-t border-[#222222] bg-[#0a0a0a] px-4 py-2 font-mono text-[10px] tracking-[0.14em] text-[#555555]">
              <span>↑↓ NAVIGATE · ↵ EXECUTE</span>
              <span>CTRL + K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
