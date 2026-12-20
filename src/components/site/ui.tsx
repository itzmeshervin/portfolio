import React from 'react';
import { motion } from 'framer-motion';
import { Scramble } from './hacker';

export const Reveal: React.FC<{ children: React.ReactNode; delay?: number; className?: string }> = ({
  children, delay = 0, className,
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-60px' }}
    transition={{ duration: 0.6, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
  >
    {children}
  </motion.div>
);

export const SectionHeading: React.FC<{ index: string; eyebrow: string; title: React.ReactNode; description?: string }> = ({
  index, eyebrow, title, description,
}) => (
  <Reveal className="mb-10 md:mb-14 max-w-2xl">
    <p className="mb-5 flex items-center gap-3 font-mono text-sm">
      <span className="text-brand">{index}</span>
      <span className="h-px w-8 bg-line/20" />
      <Scramble text={`~/${eyebrow.toLowerCase()}`} className="text-subtle" />
    </p>
    <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight leading-[1.1]">{title}</h2>
    {description && <p className="mt-4 text-subtle text-base md:text-lg leading-relaxed">{description}</p>}
  </Reveal>
);

export const Container: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>
);

// Moves the .spotlight glow to follow the cursor
export const spotlight = (e: React.MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
};

export const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <div
    onMouseMove={spotlight}
    className={`spotlight rounded-3xl border border-line/10 bg-surface/60 backdrop-blur-sm transition-colors duration-300 hover:border-line/20 ${className}`}
  >
    {children}
  </div>
);

export const Tag: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-line/10 bg-line/[0.03] px-3 py-1 text-xs text-subtle">
    {children}
  </span>
);
