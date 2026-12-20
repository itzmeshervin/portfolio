import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { Container } from './ui';

const Footer: React.FC = () => (
  <footer className="border-t border-line/[0.08] py-10">
    <Container className="flex flex-col items-center justify-between gap-6 sm:flex-row">
      <div className="text-center sm:text-left">
        <p className="font-semibold">{PROFILE.name}</p>
        <p className="mt-1 text-sm text-subtle">© {new Date().getFullYear()} · {PROFILE.role}</p>
        <p className="mt-3 font-mono text-xs text-subtle">
          <span className="text-brand">❯</span> exit 0 <span className="text-subtle/60">— session closed. thanks for stopping by.</span>
        </p>
      </div>
      <div className="flex items-center gap-2 text-sm">
        <a href={PROFILE.socials.github} target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-2 text-subtle transition-colors hover:text-fg">GitHub</a>
        <a href={PROFILE.socials.linkedin} target="_blank" rel="noopener noreferrer" className="rounded-lg px-3 py-2 text-subtle transition-colors hover:text-fg">LinkedIn</a>
        <a href="#top" aria-label="Back to top" className="ml-2 grid h-10 w-10 place-items-center rounded-xl border border-line/10 transition-colors hover:bg-line/[0.06]">
          <ArrowUp size={17} />
        </a>
      </div>
    </Container>
  </footer>
);

export default Footer;
