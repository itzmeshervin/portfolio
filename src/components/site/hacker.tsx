import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

const GLYPHS = 'ABCDEF0123456789#$%&*<>/\\{}[]';
const HEX = '0123456789ABCDEF';
const rand = (set: string) => set[Math.floor(Math.random() * set.length)];
const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// Scrambles text into random glyphs, then resolves it left to right
export const useScramble = (text: string, speed = 35) => {
  const [out, setOut] = useState(text);
  const timer = useRef<number>();

  const run = useCallback(() => {
    if (reducedMotion()) return;
    let frame = 0;
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      frame++;
      const solved = Math.floor(frame / 2);
      setOut(text.split('').map((ch, i) => (i < solved || ch === ' ' ? ch : rand(GLYPHS))).join(''));
      if (solved >= text.length) window.clearInterval(timer.current);
    }, speed);
  }, [text, speed]);

  useEffect(() => () => window.clearInterval(timer.current), []);
  return [out, run] as const;
};

// Text that decrypts the first time it scrolls into view, and again on hover
export const Scramble: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const [out, run] = useScramble(text);

  useEffect(() => { if (inView) run(); }, [inView, run]);

  return (
    <span ref={ref} className={className} onMouseEnter={run} aria-label={text}>
      <span aria-hidden>{out}</span>
    </span>
  );
};

// Types a line out character by character
export const TypeLine: React.FC<{ text: string; delay?: number; onDone?: () => void }> = ({ text, delay = 0, onDone }) => {
  const [n, setN] = useState(() => (reducedMotion() ? text.length : 0));

  useEffect(() => {
    if (n >= text.length) { onDone?.(); return; }
    const t = setTimeout(() => setN(c => c + 1), n === 0 ? delay : 70);
    return () => clearTimeout(t);
  }, [n, text, delay, onDone]);

  return <>{text.slice(0, n)}</>;
};

export const Cursor: React.FC<{ className?: string }> = ({ className = '' }) => (
  <span aria-hidden className={`inline-block h-[1.05em] w-[0.55em] translate-y-[0.18em] bg-brand ${className}`} style={{ animation: 'blink 1s step-end infinite' }} />
);

// Full-bleed field of hex characters; faint everywhere, bright under the cursor (see .glyph-field)
export const GlyphField: React.FC = () => {
  const ref = useRef<HTMLPreElement>(null);
  const [rows, setRows] = useState<string[]>([]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const build = () => {
      const cols = Math.ceil(el.clientWidth / 14) + 1;
      const count = Math.ceil(el.clientHeight / 22) + 1;
      setRows(Array.from({ length: count }, () => Array.from({ length: cols }, () => rand(HEX)).join(' ')));
    };
    build();
    const ro = new ResizeObserver(build);
    ro.observe(el);

    if (reducedMotion()) return () => ro.disconnect();
    // Slowly mutate a few characters so the field feels live
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setRows(prev => prev.map(row => {
        if (Math.random() > 0.25) return row;
        const chars = row.split('');
        const i = Math.floor(Math.random() * chars.length);
        if (chars[i] !== ' ') chars[i] = rand(HEX);
        return chars.join('');
      }));
    }, 140);
    return () => { ro.disconnect(); window.clearInterval(id); };
  }, []);

  return (
    <pre ref={ref} aria-hidden className="glyph-field absolute inset-0 overflow-hidden font-mono text-[11px] leading-[22px] text-brand">
      {rows.join('\n')}
    </pre>
  );
};
