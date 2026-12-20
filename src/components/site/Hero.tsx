import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import { PROFILE, TOOLS } from '@/data/profile';
import { Container } from './ui';
import { Cursor, GlyphField, TypeLine, useScramble } from './hacker';

const ease = [0.21, 0.47, 0.32, 0.98] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

// Moves the grid glow to follow the cursor
const trackGlow = (e: React.MouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--gx', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--gy', `${e.clientY - r.top}px`);
};

const Hero: React.FC = () => {
  const [name, decrypt] = useScramble(PROFILE.name, 45);
  useEffect(() => { decrypt(); }, [decrypt]);

  return (
    <section id="top" onMouseMove={trackGlow} className="relative overflow-hidden pt-36 sm:pt-44 lg:pt-52">
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="bg-grid absolute inset-0" />
        <GlyphField />
        <div className="absolute left-1/2 top-[-14rem] h-[34rem] w-[56rem] max-w-[160vw] -translate-x-1/2 rounded-full bg-brand/15 blur-[120px]" />
      </div>

      <Container className="flex flex-col items-center text-center">
        <motion.p {...rise(0)} className="mb-6 font-mono text-sm text-subtle sm:text-base">
          <span className="text-brand">root@sherver</span>:<span className="text-brand-2">~</span>$ <TypeLine text="whoami" delay={400} />
          <Cursor className="ml-1" />
        </motion.p>

        <motion.h1 {...rise(0.05)} aria-label={PROFILE.name} onMouseEnter={decrypt} className="text-[3.6rem] font-semibold leading-[0.92] tracking-[-0.05em] sm:text-8xl lg:text-[9rem]">
          <span aria-hidden>{name}</span>
        </motion.h1>

        <motion.p {...rise(0.12)} className="mt-4 text-[2.1rem] leading-tight tracking-tight text-fg/90 sm:text-5xl lg:text-6xl">
          Cybersecurity{' '}
          <span className="font-serif italic text-gradient pr-1">Engineer</span>
        </motion.p>

        <motion.ul {...rise(0.22)} className="mt-7 flex flex-wrap justify-center gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-subtle sm:text-[13px]">
          {PROFILE.focus.map((f, i) => (
            <li key={f} className="flex items-center gap-3">
              {i > 0 && <span className="h-1 w-1 rounded-full bg-brand" />}
              {f}
            </li>
          ))}
        </motion.ul>

        <motion.p {...rise(0.32)} className="mt-7 max-w-2xl text-base leading-relaxed text-subtle sm:text-lg">
          {PROFILE.summary}
        </motion.p>

        <motion.div {...rise(0.42)} className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-3 text-sm font-semibold text-brand-fg shadow-lg shadow-brand/25 transition-transform hover:-translate-y-0.5"
          >
            View my work
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-xl border border-line/15 px-5 py-3 text-sm font-semibold transition-colors hover:bg-line/[0.06]"
          >
            Get in touch
          </a>
          <div className="flex items-center gap-1">
            {[
              { href: PROFILE.socials.github, label: 'GitHub', Icon: Github },
              { href: PROFILE.socials.linkedin, label: 'LinkedIn', Icon: Linkedin },
            ].map(({ href, label, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="grid h-11 w-11 place-items-center rounded-xl text-subtle transition-colors hover:bg-line/[0.06] hover:text-fg"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </motion.div>
      </Container>

      {/* Tool marquee */}
      <div className="mask-fade-x mt-24 overflow-hidden border-y border-line/[0.07] py-5 sm:mt-32">
        <div className="flex w-max animate-marquee gap-12 pr-12 hover:[animation-play-state:paused]">
          {[...TOOLS, ...TOOLS].map((t, i) => (
            <span key={i} aria-hidden={i >= TOOLS.length} className="flex items-center gap-12 whitespace-nowrap font-mono text-sm text-subtle">
              {t}
              <span className="text-brand">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
