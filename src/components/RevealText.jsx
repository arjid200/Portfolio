import { motion } from 'framer-motion';

const EASE_OUT = [0.23, 1, 0.32, 1];

export function MaskedHeading({ children, className = '', as = 'h2' }) {
  const Tag = motion[as] || motion.h2;

  return (
    <div className="overflow-hidden">
      <Tag
        initial={{ y: '105%', opacity: 0.2 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: EASE_OUT }}
        className={className}
      >
        {children}
      </Tag>
    </div>
  );
}

export function HairlineRule({ className = '' }) {
  return (
    <motion.div
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: EASE_OUT }}
      className={`h-[1px] w-full origin-left bg-[#222222] ${className}`}
    />
  );
}
