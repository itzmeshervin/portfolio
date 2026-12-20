import React from 'react';
import { Bug, Cloud, Cpu, Radar } from 'lucide-react';
import { SKILL_GROUPS } from '@/data/profile';
import { Card, Container, Reveal, SectionHeading, Tag } from './ui';

const ICONS = [Radar, Bug, Cloud, Cpu];

const Skills: React.FC = () => (
  <section id="skills" className="py-24 md:py-32">
    <Container>
      <SectionHeading
        index="03"
        eyebrow="Skills"
        title={<>A toolkit for <span className="font-serif italic font-normal text-gradient">both sides</span> of security.</>}
        description="From building detections that catch attackers to thinking like one during an engagement."
      />

      <div className="grid gap-4 sm:grid-cols-2">
        {SKILL_GROUPS.map((g, i) => {
          const Icon = ICONS[i % ICONS.length];
          return (
            <Reveal key={g.title} delay={(i % 2) * 0.08}>
              <Card className="h-full p-7">
                <div className="mb-6 flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{g.title}</h3>
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-line/[0.05] text-brand"><Icon size={19} /></span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {g.items.map(s => <Tag key={s}>{s}</Tag>)}
                </div>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </Container>
  </section>
);

export default Skills;
