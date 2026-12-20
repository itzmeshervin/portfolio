import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Linkedin } from 'lucide-react';
import { PROFILE, TOOLS } from '@/data/profile';
import { Container } from './ui';
import HackerPhoto from './HackerPhoto';

const ease = [0.21, 0.47, 0.32, 0.98] as const;
const rise = (delay: number) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease },
});

const Hero: React.FC = () => (
  <section id="top" className="relative overflow-hidden pt-28 sm:pt-36 lg:pt-40">
    {/* Background */}
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
      <div className="bg-grid absolute inset-0" />
      <div className="absolute left-1/2 top-[-12rem] h-[32rem] w-[48rem] max-w-[140vw] -translate-x-1/2 rounded-full bg-brand/15 blur-[120px]" />
    </div>

    <Container>
      <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10">
        <div>
          <motion.h1 {...rise(0)} className="text-[3.4rem] font-semibold leading-[0.95] tracking-[-0.045em] sm:text-7xl lg:text-[6.5rem]">
            {PROFILE.name}
          </motion.h1>

          <motion.p {...rise(0.16)} className="mt-3 text-[2rem] leading-tight tracking-tight text-fg/90 sm:text-5xl lg:text-[3.4rem]">
            Cybersecurity{' '}
            <span className="font-serif italic text-gradient pr-1">Engineer</span>
          </motion.p>

          <motion.ul {...rise(0.24)} className="mt-6 flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-subtle sm:text-[13px]">
            {PROFILE.focus.map((f, i) => (
              <li key={f} className="flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-brand" />}
                {f}
              </li>
            ))}
          </motion.ul>

          <motion.p {...rise(0.32)} className="mt-6 max-w-xl text-base leading-relaxed text-subtle sm:text-lg">
            {PROFILE.summary}
          </motion.p>

          <motion.div {...rise(0.4)} className="mt-9 flex flex-wrap items-center gap-3">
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
            <div className="ml-1 flex items-center gap-1">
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
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease }}
          className="relative mx-auto w-full max-w-[22rem] sm:max-w-sm lg:max-w-[26rem]"
        >
          <div aria-hidden className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-brand/20 via-transparent to-brand-2/20 blur-3xl" />
          <HackerPhoto />
        </motion.div>
      </div>
    </Container>

    {/* Tool marquee */}
    <div className="mask-fade-x mt-20 overflow-hidden border-y border-line/[0.07] py-5 sm:mt-28">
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

export default Hero;
