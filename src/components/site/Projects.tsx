import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { PROFILE, PROJECTS } from '@/data/profile';
import { Card, Container, Reveal, SectionHeading, Tag } from './ui';

const Projects: React.FC = () => (
  <section id="projects" className="py-24 md:py-32">
    <Container>
      <SectionHeading
        index="04"
        eyebrow="Projects"
        title={<>Things I've <span className="font-serif italic font-normal text-gradient">built.</span></>}
        description="Open-source security tooling, from vulnerability scanning to real-time monitoring."
      />

      <div className="grid gap-4 lg:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08}>
            <a href={p.github} target="_blank" rel="noopener noreferrer" className="group block h-full">
              <Card className="flex h-full flex-col p-7 sm:p-9">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-mono text-sm text-subtle">{String(i + 1).padStart(2, '0')}</span>
                  <span className="grid h-11 w-11 place-items-center rounded-full border border-line/10 transition-all duration-300 group-hover:rotate-45 group-hover:border-brand group-hover:bg-brand group-hover:text-brand-fg">
                    <ArrowUpRight size={19} />
                  </span>
                </div>
                <h3 className="mt-10 text-3xl font-semibold tracking-tight sm:text-4xl">{p.title}</h3>
                <p className="mt-1.5 font-serif text-xl italic text-brand">{p.tagline}</p>
                <p className="mt-5 flex-1 leading-relaxed text-subtle">{p.description}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {p.tags.map(t => <Tag key={t}>{t}</Tag>)}
                </div>
              </Card>
            </a>
          </Reveal>
        ))}
      </div>

      <Reveal className="mt-10 flex justify-center">
        <a
          href={PROFILE.socials.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-line/15 px-5 py-3 text-sm font-semibold transition-colors hover:bg-line/[0.06]"
        >
          <Github size={17} /> More on GitHub
        </a>
      </Reveal>
    </Container>
  </section>
);

export default Projects;
