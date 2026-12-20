import React, { useCallback, useEffect, useRef, useState } from 'react';
import { PROFILE } from '@/data/profile';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&@<>/\\';

// Scrambles text into random glyphs and resolves it left to right
const useScramble = (text: string) => {
  const [out, setOut] = useState(text);
  const timer = useRef<number>();

  const run = useCallback(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    window.clearInterval(timer.current);
    timer.current = window.setInterval(() => {
      frame++;
      const solved = Math.floor(frame / 2);
      setOut(text.split('').map((ch, i) =>
        i < solved || ch === ' ' ? ch : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
      ).join(''));
      if (solved >= text.length) window.clearInterval(timer.current);
    }, 40);
  }, [text]);

  useEffect(() => {
    run();
    return () => window.clearInterval(timer.current);
  }, [run]);

  return [out, run] as const;
};

const Photo: React.FC<{ className: string; alt?: string }> = ({ className, alt = '' }) => (
  <picture>
    <source srcSet={PROFILE.photo.replace(/\.jpg$/, '.webp')} type="image/webp" />
    <img src={PROFILE.photo} alt={alt} className={`absolute inset-0 h-full w-full object-cover object-[50%_20%] ${className}`} draggable={false} />
  </picture>
);

const HackerPhoto: React.FC = () => {
  // Hover reveals the real photo on desktop; tap toggles it on touch screens
  const [revealed, setRevealed] = useState(false);
  const [label, scramble] = useScramble(PROFILE.name.toUpperCase().replace(' ', '_'));

  return (
    <figure
      className={`hacker-photo group relative overflow-hidden rounded-[1.75rem] border border-line/10 bg-black ${revealed ? 'is-revealed' : ''}`}
      onMouseEnter={scramble}
      onClick={() => { setRevealed(r => !r); scramble(); }}
    >
      <div className="relative aspect-[4/5]">
        <Photo className="hp-base" alt={`Portrait of ${PROFILE.name}`} />
        <div aria-hidden className="hp-tint absolute inset-0" />
        <Photo className="hp-glitch hp-glitch-a" />
        <Photo className="hp-glitch hp-glitch-b" />
        <div aria-hidden className="hp-scanlines absolute inset-0" />
        <div aria-hidden className="hp-beam absolute inset-x-0 top-0 h-1/4" />
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,rgba(0,0,0,0.65))]" />

        {/* HUD */}
        <div aria-hidden className="pointer-events-none absolute inset-0 font-mono text-[10px] uppercase tracking-[0.18em] text-[#d9f99d] sm:text-[11px]">
          {['left-4 top-4 border-l-2 border-t-2', 'right-4 top-4 border-r-2 border-t-2', 'bottom-4 left-4 border-b-2 border-l-2', 'bottom-4 right-4 border-b-2 border-r-2'].map(c => (
            <span key={c} className={`absolute h-6 w-6 border-[#bef264] ${c}`} />
          ))}
          <div className="absolute left-7 right-7 top-7 flex items-center justify-between">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" style={{ animation: 'blink 1.2s step-end infinite' }} />
              Live
            </span>
            <span className="text-white/60">ID // 0x5J</span>
          </div>
          <div className="absolute bottom-7 left-7 right-7">
            <p className="text-sm font-medium tracking-[0.12em] text-white sm:text-base">{label}</p>
            <div className="mt-1 flex items-center justify-between text-white/60">
              <span>Access: <span className="text-[#bef264]">granted</span></span>
              <span className="hidden md:inline">Hover to decrypt</span>
              <span className="md:hidden">Tap to decrypt</span>
            </div>
          </div>
        </div>
      </div>
    </figure>
  );
};

export default HackerPhoto;
