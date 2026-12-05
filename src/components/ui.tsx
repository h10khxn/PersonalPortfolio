import type { ReactNode } from 'react';
import { motion } from 'framer-motion';

/** Shared building blocks so every section looks and moves the same way. */

/** Page-width container used by every section. */
export function Container({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`max-w-6xl mx-auto px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Standard vertical rhythm for a section. */
export function SectionBody({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`py-20 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </div>
  );
}

/** Small teal label, plain white title and optional muted intro, left-aligned. */
export function SectionHeader({ eyebrow, title, description }: {
  eyebrow: string;
  title: string;
  description?: ReactNode;
}) {
  return (
    <Reveal className="mb-10 sm:mb-12 max-w-2xl">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-teal-400 mb-3">{eyebrow}</p>
      <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">{title}</h2>
      {description && <p className="mt-4 text-base text-zinc-400 leading-relaxed">{description}</p>}
    </Reveal>
  );
}

/** One subtle fade-up when the element scrolls into view. */
export function Reveal({ children, className = '', delay = 0 }: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, ease: 'easeOut', delay }}
    >
      {children}
    </motion.div>
  );
}

/** Neutral tag for technologies and skills. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 text-xs text-zinc-300">
      {children}
    </span>
  );
}

/** Standard card surface. */
export const cardClass = 'rounded-xl border border-white/10 bg-white/[0.02]';
