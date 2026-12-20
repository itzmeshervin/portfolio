import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';
import { CERTIFICATIONS, PROFILE } from '@/data/profile';

// Each step types a command, then prints its output
const STEPS = [
  { cmd: 'whoami', out: [`${PROFILE.name} — ${PROFILE.role}`] },
  { cmd: 'cat focus.txt', out: PROFILE.focus.map(f => `› ${f}`) },
  { cmd: 'ls certifications/', out: [CERTIFICATIONS.map(c => c.name).join('   ')] },
  { cmd: 'echo $LOCATION', out: [PROFILE.location] },
];

const TYPE_MS = 55;
const PAUSE_MS = 450;

const ProfileTerminal: React.FC = () => {
  const reduced = useReducedMotion();
  // step = command being typed; typed = characters shown of it
  const [step, setStep] = useState(reduced ? STEPS.length : 0);
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (step >= STEPS.length) return;
    const cmd = STEPS[step].cmd;
    const t = typed < cmd.length
      ? setTimeout(() => setTyped(n => n + 1), TYPE_MS)
      : setTimeout(() => { setStep(s => s + 1); setTyped(0); }, PAUSE_MS);
    return () => clearTimeout(t);
  }, [step, typed]);

  const done = step >= STEPS.length;
  const prompt = <span className="text-brand">❯</span>;
  const cursor = <span className="ml-0.5 inline-block h-[1.1em] w-[0.55em] translate-y-[0.2em] bg-brand" style={{ animation: 'blink 1s step-end infinite' }} />;

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-line/10 bg-surface/80 shadow-2xl shadow-black/20 backdrop-blur-xl">
      <div className="flex items-center gap-2 border-b border-line/[0.08] px-5 py-3.5">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="ml-3 font-mono text-xs text-subtle">shervin@sherver: ~</span>
      </div>

      {/* All lines are always rendered (hidden until reached) so the card never changes height */}
      <div className="space-y-4 p-5 font-mono text-[13px] leading-relaxed sm:p-7 sm:text-sm" aria-label="Profile summary">
        {STEPS.map((s, i) => {
          const active = i === step;
          const shown = i < step;
          return (
            <div key={s.cmd} className={shown || active ? '' : 'invisible'} aria-hidden={!shown && !done}>
              <p className="text-fg">
                {prompt} {active ? s.cmd.slice(0, typed) : s.cmd}
                {active && cursor}
              </p>
              <div className={shown ? '' : 'invisible'}>
                {s.out.map(line => <p key={line} className="whitespace-pre-wrap pl-4 text-subtle">{line}</p>)}
              </div>
            </div>
          );
        })}
        <p className="text-fg">{prompt} {done && cursor}</p>
      </div>
    </div>
  );
};

export default ProfileTerminal;
