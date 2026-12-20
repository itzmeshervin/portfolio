import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Nav from '../components/Nav';
import { ArrowRight, Github, Linkedin } from 'lucide-react';


// ─── Particle canvas background ───────────────────────────────────────────────
const ParticleBg: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let raf: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const N = 55;
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * window.innerWidth,
      y: Math.random() * window.innerHeight,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.2 + 0.4,
    }));

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < N; i++) {
        for (let j = i + 1; j < N; j++) {
          const dx = pts[i].x - pts[j].x;
          const dy = pts[i].y - pts[j].y;
          const d = Math.sqrt(dx * dx + dy * dy);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.strokeStyle = `rgba(139,92,246,${0.18 * (1 - d / 130)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
        const p = pts[i];
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(139,92,246,0.55)';
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1;
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1;
      }

      raf = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <canvas ref={ref} style={{
      position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none',
      opacity: 0.7,
    }} />
  );
};

// ─── Typewriter hook ──────────────────────────────────────────────────────────
const ROLES = [
  'Cybersecurity Trainee',
  'Penetration Tester',
  'SIEM Engineer',
  'Cloud Security Analyst',
];

const useTypewriter = () => {
  const [idx,        setIdx]        = useState(0);
  const [text,       setText]       = useState('');
  const [deleting,   setDeleting]   = useState(false);

  useEffect(() => {
    const role   = ROLES[idx];
    const speed  = deleting ? 38 : 78;

    if (!deleting && text === role) {
      const t = setTimeout(() => setDeleting(true), 2400);
      return () => clearTimeout(t);
    }
    if (deleting && text === '') {
      setDeleting(false);
      setIdx(i => (i + 1) % ROLES.length);
      return;
    }
    const t = setTimeout(() => {
      setText(prev =>
        deleting ? prev.slice(0, -1) : role.slice(0, prev.length + 1)
      );
    }, speed);
    return () => clearTimeout(t);
  }, [text, deleting, idx]);

  return text;
};

// ─── Stat card ────────────────────────────────────────────────────────────────
const Stat: React.FC<{ value: string; label: string; color: string }> = ({ value, label, color }) => (
  <div style={{
    flex: 1, minWidth: 100,
    padding: '1rem 1.25rem',
    borderRadius: 12,
    background: 'rgba(14,17,35,0.8)',
    border: `1px solid ${color}20`,
    textAlign: 'center',
  }}>
    <div style={{
      fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800,
      fontSize: 'clamp(1.4rem, 3vw, 2rem)',
      color, marginBottom: 4,
    }}>{value}</div>
    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: 'rgba(248,250,252,0.4)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</div>
  </div>
);

// ─── Expertise pill ───────────────────────────────────────────────────────────
const Pill: React.FC<{ icon: React.ReactNode; label: string }> = ({ icon, label }) => (
  <div style={{
    display: 'flex', alignItems: 'center', gap: 8,
    padding: '8px 14px', borderRadius: 30,
    background: 'rgba(139,92,246,0.08)',
    border: '1px solid rgba(139,92,246,0.2)',
    fontFamily: "'Inter', sans-serif", fontWeight: 500, fontSize: 12,
    color: 'rgba(248,250,252,0.75)',
    whiteSpace: 'nowrap' as const,
  }}>
    <span style={{ color: '#8B5CF6', display: 'flex' }}>{icon}</span>
    {label}
  </div>
);

// ─── Page ─────────────────────────────────────────────────────────────────────
const Index: React.FC = () => {
  const navigate = useNavigate();
  const role     = useTypewriter();

  return (
    <div style={{ minHeight: '100vh', background: '#060912', position: 'relative', overflow: 'hidden' }}>
      <ParticleBg />

      {/* Aurora orbs */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{
          position: 'absolute', width: 700, height: 700, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(124,58,237,0.14) 0%, transparent 65%)',
          top: -200, left: -150,
          animation: 'aurora 12s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', width: 600, height: 600, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(34,211,238,0.08) 0%, transparent 65%)',
          bottom: -100, right: '5%',
          animation: 'aurora2 15s ease-in-out infinite',
        }} />
        <div style={{
          position: 'absolute', width: 400, height: 400, borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(79,70,229,0.1) 0%, transparent 65%)',
          top: '40%', right: '20%',
          animation: 'aurora3 10s ease-in-out infinite',
        }} />
      </div>

      <Nav />

      {/* Hero */}
      <section style={{
        minHeight: '100vh', display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        padding: '8rem 1.5rem 4rem',
        position: 'relative', zIndex: 1,
        maxWidth: 1100, margin: '0 auto',
      }}>
        <div style={{ width: '100%', display: 'grid', gridTemplateColumns: '1fr auto', gap: '3rem', alignItems: 'center' }}>

          {/* ── LEFT: text ── */}
          <div>
            {/* Badge */}
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '6px 14px', borderRadius: 30, marginBottom: '1.5rem',
              background: 'rgba(139,92,246,0.1)',
              border: '1px solid rgba(139,92,246,0.3)',
              fontFamily: "'JetBrains Mono', monospace", fontSize: 11,
              color: '#A78BFA', letterSpacing: '0.05em',
            }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', animation: 'blink 2s ease-in-out infinite' }} />
              SYSTEM ONLINE // THREAT LEVEL: MINIMAL
            </div>

            {/* Name */}
            <h1 style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 800,
              fontSize: 'clamp(2.8rem, 7vw, 5.5rem)',
              lineHeight: 1.05,
              color: '#F8FAFC',
              letterSpacing: '-0.03em',
              marginBottom: '0.75rem',
            }}>
              SHERVIN
              <span style={{
                background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                {' '}J
              </span>
            </h1>

            {/* Typewriter role */}
            <div style={{
              fontFamily: "'JetBrains Mono', monospace", fontSize: 'clamp(0.9rem, 2vw, 1.15rem)',
              color: 'rgba(248,250,252,0.55)', marginBottom: '1.5rem',
              display: 'flex', alignItems: 'center', gap: 2,
            }}>
              <span style={{ color: '#8B5CF6' }}>$&nbsp;</span>
              <span>{role}</span>
              <span style={{ width: 2, height: '1.1em', background: '#8B5CF6', display: 'inline-block', marginLeft: 2, animation: 'blink 1s step-end infinite' }} />
            </div>

            {/* Description */}
            <p style={{
              fontFamily: "'Inter', sans-serif", fontSize: 'clamp(0.85rem, 1.5vw, 1rem)',
              color: 'rgba(248,250,252,0.45)', lineHeight: 1.75,
              maxWidth: 520, marginBottom: '2rem',
            }}>
              Cybersecurity Trainee at ThinkPalm Technologies. Specialized in Wazuh SIEM engineering,
              cloud security monitoring, CAASM platforms, and web/mobile VAPT. Building robust
              defenses one detection rule at a time.
            </p>

            {/* CTA buttons */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: '2rem' }}>
              <button onClick={() => navigate('/projects')} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '11px 22px', borderRadius: 10, cursor: 'pointer',
                fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 14,
                background: 'linear-gradient(135deg, #7C3AED, #4F46E5)',
                border: 'none', color: '#fff',
                boxShadow: '0 4px 20px rgba(124,58,237,0.35)',
                transition: 'all 0.2s',
              }}>
                View Projects <ArrowRight size={15} />
              </button>
              <button onClick={() => navigate('/contact')} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '11px 22px', borderRadius: 10, cursor: 'pointer',
                fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 14,
                background: 'transparent',
                border: '1px solid rgba(139,92,246,0.35)',
                color: 'rgba(248,250,252,0.8)',
                transition: 'all 0.2s',
              }}>
                Contact Me
              </button>
            </div>

            {/* Social links */}
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { href: 'https://github.com/itzmeshervin', icon: <Github size={16} />, label: 'GitHub' },
                { href: 'https://linkedin.com/in/itzmeshervin', icon: <Linkedin size={16} />, label: 'LinkedIn' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" style={{
                  display: 'flex', alignItems: 'center', gap: 7,
                  padding: '7px 14px', borderRadius: 8,
                  fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500,
                  color: 'rgba(248,250,252,0.5)',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  textDecoration: 'none', transition: 'all 0.2s',
                }}>
                  {s.icon}{s.label}
                </a>
              ))}
            </div>
          </div>

          {/* ── RIGHT: system panel ── */}
          <div style={{ flexShrink: 0 }} className="hidden lg:block">
            <div style={{
              width: 280,
              background: 'rgba(10,12,24,0.9)',
              border: '1px solid rgba(139,92,246,0.2)',
              borderRadius: 16,
              overflow: 'hidden',
              boxShadow: '0 8px 32px rgba(0,0,0,0.4), 0 0 0 1px rgba(139,92,246,0.1)',
              animation: 'float 6s ease-in-out infinite',
            }}>
              {/* Panel header */}
              <div style={{
                padding: '12px 16px', borderBottom: '1px solid rgba(139,92,246,0.1)',
                background: 'rgba(139,92,246,0.06)',
                display: 'flex', alignItems: 'center', gap: 8,
              }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#EF4444' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#F59E0B' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981' }} />
                <span style={{ marginLeft: 6, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(248,250,252,0.3)' }}>
                  operator.profile
                </span>
              </div>

              <div style={{ padding: '1rem' }}>
                {[
                  { label: 'STATUS',   value: 'ACTIVE — ThinkPalm', color: '#10B981' },
                  { label: 'ROLE',     value: 'Cybersecurity Trainee', color: '#A78BFA' },
                  { label: 'LOCATION',  value: 'Kochi, Kerala IN', color: '#22D3EE' },
                  { label: 'CLEARANCE', value: 'CERTIFIED // eJPT + CNSP', color: '#F59E0B' },
                  { label: 'TOOLS',    value: 'Wazuh · Burp · Kali', color: '#A78BFA' },
                ].map((row, i) => (
                  <div key={i} style={{
                    display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
                    padding: '8px 0',
                    borderBottom: i < 4 ? '1px solid rgba(255,255,255,0.04)' : 'none',
                  }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(248,250,252,0.3)', letterSpacing: '0.1em' }}>
                      {row.label}
                    </span>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: row.color, textAlign: 'right', maxWidth: 160 }}>
                      {row.value}
                    </span>
                  </div>
                ))}

                {/* Skill meters */}
                <div style={{ marginTop: 12 }}>
                  <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(248,250,252,0.3)', letterSpacing: '0.1em', marginBottom: 8 }}>
                    CAPABILITY MATRIX
                  </div>
                  {[
                    { name: 'SIEM / EDR',  pct: 92, color: '#8B5CF6' },
                    { name: 'VAPT',        pct: 90, color: '#22D3EE' },
                    { name: 'Cloud Sec',   pct: 88, color: '#10B981' },
                    { name: 'Linux',       pct: 95, color: '#F59E0B' },
                  ].map(s => (
                    <div key={s.name} style={{ marginBottom: 8 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 3 }}>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(248,250,252,0.45)' }}>{s.name}</span>
                        <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: s.color }}>{s.pct}%</span>
                      </div>
                      <div style={{ height: 2, background: 'rgba(255,255,255,0.06)', borderRadius: 1 }}>
                        <div style={{ width: `${s.pct}%`, height: '100%', background: s.color, borderRadius: 1, boxShadow: `0 0 6px ${s.color}` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

      </section>
    </div>
  );
};

export default Index;
