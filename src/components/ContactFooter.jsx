import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE } from '../data/content';
import MagneticButton from './MagneticButton';

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback for restricted clipboard contexts
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const socialLinks = [
    { label: 'GITHUB', href: PROFILE.socials.github, handle: '@arjid200' },
    { label: 'INSTAGRAM', href: PROFILE.socials.instagram, handle: '@arjid__' },
    { label: 'LINKEDIN', href: PROFILE.socials.linkedin, handle: 'in/arjid200' },
  ];

  return (
    <footer id="signal" className="relative bg-[#0a0a0a] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="border-b border-[#222222] pb-12"
        >
          <span className="font-mono text-xs tracking-[0.2em] text-[#D71921]">
            04 // SIGNAL
          </span>

          <div className="mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
                Let&apos;s build something
                <span className="text-[#D71921]"> sharp.</span>
              </h2>
              <p className="mt-4 max-w-lg font-sans text-base text-[#888888]">
                Open to software builds, hackathon collaborations, and freelance post-production / DaVinci Resolve projects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={handleCopyEmail}
                className="gap-2.5 border border-[#D71921] bg-[#D71921] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] hover:bg-transparent"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <span>{copied ? 'EMAIL COPIED' : 'COPY EMAIL'}</span>
              </MagneticButton>

              <MagneticButton
                as="a"
                href={`mailto:${PROFILE.email}`}
                className="gap-2.5 border border-[#222222] bg-[#111111] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] hover:border-[#F5F5F5]"
              >
                <Mail className="h-4 w-4" />
                <span>TRANSMIT</span>
              </MagneticButton>
            </div>
          </div>
        </motion.div>

        {/* Social Matrix */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {socialLinks.map((social, idx) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="group relative flex items-center justify-between border border-[#222222] bg-[#111111] p-5 transition-colors hover:border-[#D71921]"
            >
              <div>
                <span className="block font-mono text-[10px] tracking-[0.2em] text-[#888888]">
                  {social.label}
                </span>
                <span className="relative mt-1 inline-block font-display text-lg font-medium text-[#F5F5F5]">
                  {social.handle}
                  <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#D71921] transition-all duration-300 group-hover:w-full" />
                </span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-[#888888] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D71921]" />
            </motion.a>
          ))}
        </div>

        {/* Brutalist Bottom Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#222222] pt-6 font-mono text-xs text-[#888888] sm:flex-row sm:items-center">
          <span>
            {PROFILE.wordmark} — {PROFILE.name.toUpperCase()} ({new Date().getFullYear()})
          </span>
          <span className="text-[#555555]">
            NOTHING OS INSPIRED // MONOCHROME TELEMETRY
          </span>
        </div>
      </div>

      {/* Toast Confirmation */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-6 right-6 z-50 flex items-center gap-3 border border-[#D71921] bg-[#111111] px-4 py-3 font-mono text-xs tracking-[0.14em] text-[#F5F5F5] shadow-2xl"
          >
            <span className="h-2 w-2 rounded-full bg-[#D71921]" />
            <span>COPIED TO CLIPBOARD // {PROFILE.email}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
