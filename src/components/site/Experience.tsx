import React from 'react';
import { EXPERIENCE } from '@/data/profile';
import { Container, Reveal, SectionHeading } from './ui';

const Experience: React.FC = () => (
  <section id="experience" className="py-24 md:py-32">
    <Container>
      <SectionHeading
        index="02"
        eyebrow="Experience"
        title={<>Where I've been <span className="font-serif italic font-normal text-gradient">putting in the work.</span></>}
      />

      <ol className="border-b border-line/[0.08]">
        {EXPERIENCE.map((job, i) => (
          <li key={`${job.company}-${job.period}`}>
            <Reveal delay={i * 0.05} className="grid gap-4 border-t border-line/[0.08] py-9 md:grid-cols-[14rem_1fr] md:gap-12 md:py-12">
              <div className="flex items-center gap-3 md:flex-col md:items-start">
                <p className="font-mono text-sm text-subtle">{job.period}</p>
                {job.current && (
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-brand/10 px-2.5 py-1 text-xs font-medium text-brand">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" /> Current
                  </span>
                )}
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight sm:text-3xl">{job.role}</h3>
                <p className="mt-1.5 text-subtle">
                  <span className="font-medium text-fg">{job.company}</span> · {job.location}
                </p>
                <ul className="mt-6 grid gap-3 sm:grid-cols-2 sm:gap-x-8">
                  {job.points.map(p => (
                    <li key={p} className="flex gap-3 text-[15px] leading-relaxed text-subtle">
                      <span className="mt-[0.6rem] h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </Container>
  </section>
);

export default Experience;
