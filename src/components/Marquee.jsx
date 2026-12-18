import { MARQUEE_STACK } from '../data/content';

export default function Marquee() {
  const items = [...MARQUEE_STACK, ...MARQUEE_STACK];

  return (
    <section
      aria-label="Technical stack ticker"
      className="relative overflow-hidden border-y border-[#222222] bg-[#111111] py-3.5"
    >
      <div className="animate-marquee flex items-center whitespace-nowrap">
        {items.map((tech, idx) => (
          <div key={`${tech}-${idx}`} className="flex items-center">
            <span className="px-6 font-mono text-xs font-medium tracking-[0.22em] text-[#F5F5F5] sm:text-sm">
              {tech}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#D71921]" aria-hidden="true" />
          </div>
        ))}
      </div>
    </section>
  );
}
