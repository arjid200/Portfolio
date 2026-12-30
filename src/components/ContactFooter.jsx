import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { PROFILE } from '../data/content';
import MagneticButton from './MagneticButton';
import RollText from './RollText';
import { HairlineRule, MaskedHeading } from './RevealText';
import { playCardHover, playClick, playInputFocus, playSuccess, playTabSwitch, playTick, playTransmit } from '../utils/sfx';

const INQUIRY_TYPES = ['WEB BUILD', 'VIDEO EDIT', 'COLLAB'];
const COOLDOWN_KEY = 'arjid_signal_cooldown_until';
const COOLDOWN_SECONDS = 60;

export default function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [honey, setHoney] = useState('');
  const [cooldownSeconds, setCooldownSeconds] = useState(() => {
    try {
      const until = Number(localStorage.getItem(COOLDOWN_KEY) || 0);
      const diff = Math.ceil((until - Date.now()) / 1000);
      return diff > 0 ? diff : 0;
    } catch {
      return 0;
    }
  });
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    topic: 'WEB BUILD',
    message: '',
  });
  const [submitStatus, setSubmitStatus] = useState('idle'); // idle | sending | sent | fallback

  useEffect(() => {
    if (cooldownSeconds <= 0) return undefined;
    const timer = setInterval(() => {
      setCooldownSeconds((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldownSeconds]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      playSuccess();
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      const input = document.createElement('input');
      input.value = PROFILE.email;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      playSuccess();
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    if (honey.trim() !== '') {
      // Bot filled the honeypot field; silently ignore
      setSubmitStatus('sent');
      return;
    }
    if (cooldownSeconds > 0) return;
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }

    setSubmitStatus('sending');
    playTransmit();

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formState.name,
          email: formState.email,
          _subject: `[ARJID_//] ${formState.topic} Inquiry from ${formState.name}`,
          _honey: '',
          topic: formState.topic,
          message: formState.message,
        }),
      });

      if (!res.ok) throw new Error('Form endpoint unavailable');

      try {
        localStorage.setItem(COOLDOWN_KEY, String(Date.now() + COOLDOWN_SECONDS * 1000));
      } catch {
        // Ignore storage errors in private browsing
      }
      setCooldownSeconds(COOLDOWN_SECONDS);
      playSuccess();
      setSubmitStatus('sent');
      setFormState({ name: '', email: '', topic: 'WEB BUILD', message: '' });
      setTimeout(() => setSubmitStatus('idle'), 4500);
    } catch {
      // Graceful fallback to user's mail client if offline or blocked
      const subject = encodeURIComponent(
        `[${formState.topic}] Portfolio Inquiry from ${formState.name}`
      );
      const body = encodeURIComponent(
        `Name: ${formState.name}\nEmail: ${formState.email}\nTopic: ${formState.topic}\n\n${formState.message}`
      );
      window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
      setSubmitStatus('fallback');
      setTimeout(() => setSubmitStatus('idle'), 3500);
    }
  };

  const socialLinks = [
    { label: 'GITHUB', href: PROFILE.socials.github, handle: '@arjid200' },
    { label: 'YOUTUBE', href: PROFILE.socials.youtube, handle: '@Arjid_' },
    { label: 'LINKEDIN', href: PROFILE.socials.linkedin, handle: 'in/arjidbiju' },
    { label: 'INSTAGRAM', href: PROFILE.socials.instagram, handle: '@arjid__' },
  ];

  return (
    <footer id="signal" className="scroll-mt-16 relative bg-[#0a0a0a] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="pb-10">
          <span className="font-mono text-xs tracking-[0.2em] text-[#D71921]">
            04 // SIGNAL
          </span>

          <div className="mt-4 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <MaskedHeading className="font-display text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-6xl">
                Let&apos;s build something
                <span className="text-[#D71921]"> sharp.</span>
              </MaskedHeading>
              <p className="mt-4 max-w-lg font-sans text-base text-[#888888]">
                Open to software builds, hackathon collaborations, and freelance post-production / DaVinci Resolve projects.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <MagneticButton
                onClick={handleCopyEmail}
                muteDefaultClick
                className="group gap-2.5 border border-[#D71921] bg-[#D71921] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] hover:bg-transparent"
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                <RollText accentColor="text-[#F5F5F5]">
                  {copied ? 'EMAIL COPIED' : 'COPY EMAIL'}
                </RollText>
              </MagneticButton>

              <MagneticButton
                as="a"
                href={`mailto:${PROFILE.email}`}
                data-cursor="MAIL ↗"
                className="group gap-2.5 border border-[#222222] bg-[#111111] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] hover:border-[#F5F5F5]"
              >
                <Mail className="h-4 w-4" />
                <RollText accentColor="text-[#F5F5F5]">{PROFILE.email}</RollText>
              </MagneticButton>
            </div>
          </div>
        </div>
        <HairlineRule />

        {/* Direct Transmission Contact Form + Telemetry Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12"
        >
          <div className="border border-[#222222] bg-[#111111] p-6 sm:p-8 lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#222222] pb-4 font-mono text-xs tracking-[0.18em]">
              <span className="text-[#D71921]">DIRECT CHANNEL</span>
              <span className="text-[#888888]">IST (UTC+5:30)</span>
            </div>
            <h3 className="mt-5 font-display text-2xl font-bold text-[#F5F5F5]">
              Send a transmission
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-[#888888]">
              Whether it&apos;s a full-stack React build, an Android Capacitor prototype, or a video edit &amp; color grade in DaVinci Resolve — drop a brief below.
            </p>
            <div className="mt-6 space-y-2 border-t border-[#222222] pt-5 font-mono text-xs text-[#888888]">
              <div className="flex justify-between">
                <span>DIRECT MAIL</span>
                <span className="text-[#F5F5F5]">{PROFILE.email}</span>
              </div>
              <div className="flex justify-between">
                <span>BASE</span>
                <span className="text-[#F5F5F5]">KOCHI, KERALA</span>
              </div>
              <div className="flex justify-between">
                <span>RESPONSE</span>
                <span className="text-[#D71921]">&lt; 24 HOURS</span>
              </div>
            </div>
          </div>

          <form
            onSubmit={handleFormSubmit}
            className="border border-[#222222] bg-[#111111] p-6 sm:p-8 lg:col-span-7"
          >
            {/* Honeypot field for bot protection */}
            <input
              type="text"
              name="_honey"
              value={honey}
              onChange={(e) => setHoney(e.target.value)}
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="hidden"
            />
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-[#222222] pb-4">
              <span className="font-mono text-xs tracking-[0.18em] text-[#F5F5F5]">
                TRANSMISSION // FORM
              </span>
              <div className="flex flex-wrap gap-2">
                {INQUIRY_TYPES.map((type) => {
                  const active = formState.topic === type;
                  return (
                    <button
                      key={type}
                      type="button"
                      onMouseEnter={playTick}
                      onClick={() => {
                        playTabSwitch();
                        setFormState((prev) => ({ ...prev, topic: type }));
                      }}
                      className={`relative border px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] transition-colors ${
                        active
                          ? 'border-[#D71921] text-[#F5F5F5]'
                          : 'border-[#222222] bg-[#0a0a0a] text-[#888888] hover:border-[#F5F5F5] hover:text-[#F5F5F5]'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="topic-active-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 bg-[#D71921]"
                        />
                      )}
                      <span className="relative z-10">{type}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#888888]"
                >
                  NAME
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={formState.name}
                  onFocus={playInputFocus}
                  onChange={(e) => setFormState((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full border border-[#222222] bg-[#0a0a0a] px-3.5 py-2.5 font-sans text-sm text-[#F5F5F5] placeholder-[#555555] outline-none transition-colors focus:border-[#D71921]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#888888]"
                >
                  EMAIL
                </label>
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={formState.email}
                  onFocus={playInputFocus}
                  onChange={(e) => setFormState((prev) => ({ ...prev, email: e.target.value }))}
                  placeholder="you@domain.com"
                  className="w-full border border-[#222222] bg-[#0a0a0a] px-3.5 py-2.5 font-sans text-sm text-[#F5F5F5] placeholder-[#555555] outline-none transition-colors focus:border-[#D71921]"
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="contact-message"
                className="mb-1.5 block font-mono text-[10px] uppercase tracking-[0.18em] text-[#888888]"
              >
                MESSAGE
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formState.message}
                onFocus={playInputFocus}
                onChange={(e) => setFormState((prev) => ({ ...prev, message: e.target.value }))}
                placeholder="Project scope, timeline, or collaboration details..."
                className="w-full resize-none border border-[#222222] bg-[#0a0a0a] px-3.5 py-2.5 font-sans text-sm text-[#F5F5F5] placeholder-[#555555] outline-none transition-colors focus:border-[#D71921]"
              />
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <div className="font-mono text-xs">
                {submitStatus === 'sent' && (
                  <span className="text-[#F5F5F5]">
                    <span className="text-[#D71921]">●</span> SIGNAL TRANSMITTED SUCCESSFULLY
                  </span>
                )}
                {submitStatus === 'fallback' && (
                  <span className="text-[#888888]">
                    OPENING MAIL CLIENT FOR {PROFILE.email}...
                  </span>
                )}
              </div>

              <motion.button
                type="submit"
                whileTap={{ scale: 0.97 }}
                disabled={submitStatus === 'sending' || cooldownSeconds > 0}
                className="group inline-flex items-center gap-2 border border-[#D71921] bg-[#D71921] px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#F5F5F5] transition-colors hover:bg-transparent disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                <span>
                  {submitStatus === 'sending'
                    ? 'TRANSMITTING...'
                    : cooldownSeconds > 0
                      ? `COOLDOWN (${cooldownSeconds}S)`
                      : 'SEND SIGNAL'}
                </span>
              </motion.button>
            </div>
          </form>
        </motion.div>

        {/* Social Matrix */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {socialLinks.map((social, idx) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.06 }}
              onMouseEnter={playCardHover}
              onClick={playClick}
              data-cursor="OPEN ↗"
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
            © {new Date().getFullYear()} Arjid_ // Arjid Biju. All rights reserved.
          </span>
          <span className="text-[#555555]">
            KOCHI, INDIA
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
