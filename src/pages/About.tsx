import React, { useState, useEffect } from 'react';
import Nav from '../components/Nav';
import { GraduationCap, MapPin, Calendar, ExternalLink } from 'lucide-react';

const EXP = [
  {
    role: 'Cybersecurity Trainee',
    co: 'ThinkPalm Technologies', loc: 'Kochi, India',
    period: 'Oct 2026 – Present', status: 'ACTIVE', accent: '#8B5CF6',
    tasks: [
      'Managing enterprise security ops using Wazuh SIEM with custom detection rules and alert workflows',
      'Monitoring Cloud Security posture via AWS CloudTrail logs for real-time threat detection',
      'Utilizing CAASM platforms for asset inventory and vulnerability posture tracking',
      'Conducting VAPT on Web and Mobile applications with detailed remediation reporting',
    ],
  },
  {
    role: 'Cybersecurity Intern',
    co: 'ThinkPalm Technologies', loc: 'Kochi, India',
    period: 'Jul 2026 – Sep 2026', status: 'COMPLETED', accent: '#22D3EE',
    tasks: [
      'Deployed enterprise monitoring using Wazuh, Elasticsearch, and the Elastic Stack',
      'Implemented EDR capabilities, log collection pipelines, and centralized security monitoring',
      'Monitored cloud and on-premise infrastructure for security events and misconfigurations',
      'Developed detection rules, dashboards, and alerting workflows for threat visibility',
    ],
  },
  {
    role: 'Cybersecurity Intern',
    co: 'ICFOSS', loc: 'Thiruvananthapuram, India',
    period: 'Dec 2025 – Jun 2026', status: 'COMPLETED', accent: '#F59E0B',
    tasks: [
      'Security assessments on UAVs, web/mobile apps, firmware, IoT devices, and wireless environments',
      'Analyzed MAVLink telemetry, RF channels, drone comms, and Wi-Fi network security',
      'Performed web, mobile, wireless, and infrastructure security testing on Linux/embedded systems',
      'Prepared technical reports with risk analysis, PoCs, and remediation recommendations',
    ],
  },
  {
    role: 'Cybersecurity Intern',
    co: 'ICFOSS', loc: 'Thiruvananthapuram, India',
    period: 'Jun 2025 – Jul 2025', status: 'COMPLETED', accent: '#F59E0B',
    tasks: [
      'Web application penetration testing and vulnerability assessments on real-world environments',
      'Worked with LoRaWAN networks, IoT systems, and protocols for security analysis',
      'Android application security testing: authentication, API, and storage assessments',
      'Assessed InfluxDB deployments and Linux-hosted services for configuration issues',
    ],
  },
];

const CERTS = [
  { name: 'eJPT',        full: 'eLearnSecurity Junior Penetration Tester',              year: '2026', accent: '#8B5CF6' },
  { name: 'CNSP',        full: 'Certified Network Security Practitioner – SecOps Group', year: '2024', accent: '#22D3EE' },
  { name: 'IEEE Xtreme', full: 'IEEE Xtreme 17.0 & 18.0 Competitor',                   year: '2023–24', accent: '#F59E0B' },
];

const SKILLS = [
  { name: 'Wazuh SIEM & EDR',       pct: 92, color: '#8B5CF6' },
  { name: 'Web & Mobile VAPT',       pct: 92, color: '#22D3EE' },
  { name: 'Cloud Security (AWS)',    pct: 88, color: '#10B981' },
  { name: 'Penetration Testing',     pct: 90, color: '#8B5CF6' },
  { name: 'CAASM Platforms',         pct: 86, color: '#22D3EE' },
  { name: 'Linux Administration',    pct: 95, color: '#10B981' },
  { name: 'Python / Bash Scripting', pct: 88, color: '#F59E0B' },
  { name: 'IoT & Firmware Security', pct: 82, color: '#F59E0B' },
];

const RESEARCH = [
  'UAV / Drone Security', 'IoT & Embedded Systems', 'Web Application Security',
  'Wireless & RF Analysis', 'Cloud Threat Detection', 'Mobile App Security',
  'SIEM Engineering', 'Attack Surface Management',
];

const BIO = [
  { cmd: true,  text: 'whoami' },
  { cmd: false, text: 'Shervin J — Cybersecurity Trainee @ ThinkPalm' },
  { cmd: true,  text: 'cat profile.txt' },
  { cmd: false, text: 'Role   : Cybersecurity Trainee & Pen Tester' },
  { cmd: false, text: 'Focus  : SIEM · Cloud · CAASM · VAPT' },
  { cmd: false, text: 'Base   : Kerala, India' },
  { cmd: false, text: 'Degree : B.Tech CSE — Providence College of Engg.' },
  { cmd: true,  text: 'ls certifications/' },
  { cmd: false, text: 'eJPT_2026  CNSP_2024  IEEE_Xtreme' },
];

const Section: React.FC<{ dot: string; title: string }> = ({ dot, title }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
    <span style={{ width: 8, height: 8, borderRadius: '50%', background: dot, boxShadow: `0 0 8px ${dot}`, flexShrink: 0 }} />
    <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 11, color: 'rgba(248,250,252,0.45)', letterSpacing: '0.18em', textTransform: 'uppercase' as const }}>
      {title}
    </span>
    <div style={{ flex: 1, height: 1, background: `${dot}25` }} />
  </div>
);

const card: React.CSSProperties = {
  background: 'rgba(10,12,26,0.9)',
  border: '1px solid rgba(139,92,246,0.12)',
  borderRadius: 14,
  padding: '1.25rem',
};

const About: React.FC = () => {
  const [shown, setShown] = useState(0);

  useEffect(() => {
    if (shown >= BIO.length) return;
    const t = setTimeout(() => setShown(n => n + 1), 130);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <div style={{ minHeight: '100vh', background: '#060912', fontFamily: "'Inter', sans-serif", color: '#E8EAF0' }}>
      {/* Aurora */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 65%)', top: -150, left: -100, animation: 'aurora 14s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 65%)', bottom: -80, right: '5%', animation: 'aurora2 18s ease-in-out infinite' }} />
      </div>

      <Nav />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem', paddingTop: '7rem', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ marginBottom: '2.5rem' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'rgba(139,92,246,0.6)', letterSpacing: '0.2em', marginBottom: 10 }}>
            // about.exe — system profile loaded
          </p>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#F8FAFC', margin: 0 }}>
            SYSTEM
            <span style={{ background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}> INFO</span>
          </h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '1.5rem', alignItems: 'start' }} className="block lg:grid">

          {/* LEFT */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

            {/* Terminal bio */}
            <div style={{ background: '#08090F', border: '1px solid rgba(139,92,246,0.2)', borderRadius: 14, overflow: 'hidden' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '10px 16px', borderBottom: '1px solid rgba(139,92,246,0.1)', background: 'rgba(139,92,246,0.04)' }}>
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(239,68,68,0.8)' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(245,158,11,0.8)' }} />
                <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(16,185,129,0.8)' }} />
                <span style={{ marginLeft: 8, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(248,250,252,0.3)' }}>
                  shervin@operator — bash
                </span>
              </div>
              <div style={{ padding: '1rem 1.25rem', minHeight: 200, fontSize: 11, lineHeight: 1.8 }}>
                {BIO.slice(0, shown).map((line, i) => (
                  <div key={i} style={{ marginBottom: 1 }}>
                    {line.cmd ? (
                      <p style={{ margin: 0 }}>
                        <span style={{ color: '#8B5CF6' }}>❯ </span>
                        <span style={{ color: 'rgba(248,250,252,0.75)' }}>{line.text}</span>
                      </p>
                    ) : (
                      <p style={{ margin: 0, paddingLeft: 14, color: 'rgba(248,250,252,0.45)' }}>{line.text}</p>
                    )}
                  </div>
                ))}
                {shown >= BIO.length && (
                  <p style={{ margin: '4px 0 0' }}>
                    <span style={{ color: '#8B5CF6' }}>❯ </span>
                    <span style={{ display: 'inline-block', width: 7, height: '1em', background: '#8B5CF6', verticalAlign: 'text-bottom', animation: 'cursor-blink 1s step-end infinite' }} />
                  </p>
                )}
              </div>
            </div>

            {/* Certifications */}
            <div style={card}>
              <Section dot="#F59E0B" title="Certifications" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {CERTS.map(c => (
                  <div key={c.name} style={{ padding: '0.75rem', borderRadius: 10, border: `1px solid ${c.accent}20`, background: `${c.accent}06` }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 }}>
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 700, color: c.accent }}>{c.name}</span>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(248,250,252,0.25)' }}>{c.year}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: 11, color: 'rgba(248,250,252,0.38)', lineHeight: 1.5 }}>{c.full}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Research areas */}
            <div style={card}>
              <Section dot="#22D3EE" title="Research Areas" />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
                {RESEARCH.map(a => (
                  <span key={a} style={{
                    padding: '4px 10px', fontSize: 11, fontFamily: "'JetBrains Mono', monospace",
                    border: '1px solid rgba(139,92,246,0.18)', borderRadius: 6,
                    background: 'rgba(139,92,246,0.06)', color: 'rgba(248,250,252,0.5)',
                  }}>
                    {a}
                  </span>
                ))}
              </div>
            </div>

            {/* Education */}
            <div style={card}>
              <Section dot="#F59E0B" title="Education" />
              <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <div style={{ padding: 10, borderRadius: 10, border: '1px solid rgba(245,158,11,0.2)', background: 'rgba(245,158,11,0.08)', color: '#F59E0B', flexShrink: 0 }}>
                  <GraduationCap size={18} />
                </div>
                <div>
                  <h3 style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 700, color: '#F8FAFC' }}>B.Tech — Computer Science & Engineering</h3>
                  <p style={{ margin: '4px 0 0', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#F59E0B' }}>Providence College of Engineering</p>
                  <p style={{ margin: '4px 0 0', display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: 'rgba(248,250,252,0.3)' }}>
                    <MapPin size={10} /> Kerala, India
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

            {/* Experience */}
            <div style={card}>
              <Section dot="#8B5CF6" title="Experience Log" />
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute', left: 5, top: 8, bottom: 8, width: 1, background: 'linear-gradient(to bottom, rgba(139,92,246,0.5), rgba(34,211,238,0.2), rgba(245,158,11,0.1))' }} />
                <div style={{ paddingLeft: 28, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                  {EXP.map((e, i) => (
                    <div key={i} style={{ position: 'relative' }}>
                      <div style={{
                        position: 'absolute', left: -24, top: 7, width: 12, height: 12, borderRadius: '50%',
                        border: `2px solid ${i === 0 ? e.accent : 'rgba(255,255,255,0.1)'}`,
                        background: i === 0 ? e.accent : 'rgba(255,255,255,0.04)',
                        boxShadow: i === 0 ? `0 0 10px ${e.accent}` : 'none',
                      }} />
                      <div style={{ padding: '1rem', borderRadius: 10, border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}>
                        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
                          <div>
                            <h3 style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 700, color: '#F8FAFC' }}>{e.role}</h3>
                            <p style={{ margin: '3px 0 0', fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: e.accent }}>{e.co} · {e.loc}</p>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <span style={{ padding: '2px 8px', fontFamily: "'JetBrains Mono', monospace", fontSize: 9, borderRadius: 4, border: `1px solid ${e.accent}35`, background: `${e.accent}12`, color: e.accent }}>
                              {e.status}
                            </span>
                            <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(248,250,252,0.28)' }}>
                              <Calendar size={9} /> {e.period}
                            </span>
                          </div>
                        </div>
                        <ul style={{ margin: 0, padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 6 }}>
                          {e.tasks.map((t, j) => (
                            <li key={j} style={{ display: 'flex', gap: 8, fontSize: 12, color: 'rgba(248,250,252,0.42)', lineHeight: 1.55 }}>
                              <span style={{ flexShrink: 0, width: 4, height: 4, borderRadius: '50%', background: `${e.accent}60`, marginTop: 7 }} />
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Skills */}
            <div style={card}>
              <Section dot="#22D3EE" title="Technical Profile" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {SKILLS.map(s => (
                  <div key={s.name}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: 'rgba(248,250,252,0.5)' }}>{s.name}</span>
                      <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 700, color: s.color }}>{s.pct}%</span>
                    </div>
                    <div style={{ height: 3, background: 'rgba(255,255,255,0.05)', borderRadius: 2, overflow: 'hidden' }}>
                      <div style={{ width: `${s.pct}%`, height: '100%', background: `linear-gradient(90deg, ${s.color}, ${s.color}aa)`, borderRadius: 2, boxShadow: `0 0 8px ${s.color}80` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <footer style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(139,92,246,0.1)', textAlign: 'center' }}>
          <p style={{ margin: 0, fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'rgba(248,250,252,0.2)' }}>
            © 2026 Shervin J — All Rights Reserved
          </p>
        </footer>
      </div>
    </div>
  );
};

export default About;
