import React from 'react';
import { Award, GraduationCap, MapPin } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION, PROFILE, STATS } from '@/data/profile';
import { Card, Container, Reveal, SectionHeading } from './ui';

const About: React.FC = () => (
  <section id="about" className="py-24 md:py-32">
    <Container>
      <SectionHeading
        index="01"
        eyebrow="About"
        title={<>Defending systems by understanding <span className="font-serif italic font-normal text-gradient">how they break.</span></>}
      />

      <div className="grid gap-4 md:grid-cols-6">
        <Reveal className="md:col-span-4">
          <Card className="h-full p-7 sm:p-9">
            <div className="space-y-5 text-base leading-relaxed text-subtle sm:text-lg">
              {PROFILE.about.map(p => <p key={p}>{p}</p>)}
            </div>
            <div className="mt-8 flex flex-wrap gap-2">
              {PROFILE.focus.map(f => (
                <span key={f} className="rounded-full bg-brand/10 px-3.5 py-1.5 text-sm font-medium text-brand">{f}</span>
              ))}
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.08} className="md:col-span-2">
          <Card className="flex h-full flex-col justify-between gap-6 p-7">
            {STATS.map(s => (
              <div key={s.label}>
                <p className="text-5xl font-semibold tracking-tighter">{s.value}</p>
                <p className="mt-1 text-sm text-subtle">{s.label}</p>
              </div>
            ))}
          </Card>
        </Reveal>

        <Reveal delay={0.04} className="md:col-span-3">
          <Card className="h-full p-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand/10 text-brand"><Award size={19} /></span>
              <h3 className="text-lg font-semibold">Certifications</h3>
            </div>
            <ul className="divide-y divide-line/[0.07]">
              {CERTIFICATIONS.map(c => (
                <li key={c.name} className="flex items-start justify-between gap-4 py-3.5 first:pt-0 last:pb-0">
                  <div>
                    <p className="font-semibold">{c.name}</p>
                    <p className="mt-0.5 text-sm text-subtle">{c.full}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-subtle">{c.year}</span>
                </li>
              ))}
            </ul>
          </Card>
        </Reveal>

        <Reveal delay={0.12} className="md:col-span-3">
          <Card className="flex h-full flex-col p-7">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl bg-brand-2/10 text-brand-2"><GraduationCap size={19} /></span>
              <h3 className="text-lg font-semibold">Education</h3>
            </div>
            <p className="text-xl font-semibold tracking-tight">{EDUCATION.degree}</p>
            <p className="mt-1.5 text-subtle">{EDUCATION.school}</p>
            <p className="mt-auto flex items-center gap-1.5 pt-6 text-sm text-subtle">
              <MapPin size={14} /> {EDUCATION.location}
            </p>
          </Card>
        </Reveal>
      </div>
    </Container>
  </section>
);

export default About;
