import React from 'react';
import Nav from '../components/Nav';
import { Github, Shield, Monitor } from 'lucide-react';

interface Project {
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  accent: string;
  icon: React.ReactNode;
  severity: string;
  sevColor: string;
  github: string;
}

const PROJECTS: Project[] = [
  {
    title: 'SIEM for Educational Institutions',
    subtitle: 'Streamlit · Python · Real-time Monitoring',
    description: 'A lightweight, real-time Security Information and Event Management (SIEM) dashboard built using Streamlit. It collects system logs, detects USB and intrusion activities, and visualizes them for efficient monitoring. Designed as a personal cybersecurity project for college.',
    tags: ['SIEM', 'Streamlit', 'Python', 'Log Analysis', 'USB Detection', 'Intrusion Detection'],
    accent: '#8B5CF6', icon: <Monitor size={18} />, severity: 'HIGH', sevColor: '#F59E0B',
    github: 'https://github.com/itzmeshervin/SIEM-Dashboard',
  },
  {
    title: 'Argus — Web Vulnerability Scanner',
    subtitle: 'Python · Tkinter · CVSS v3.1 · Burp Suite-inspired',
    description: 'A professional-grade web vulnerability scanner built in Python. Combines an intelligent web crawler, a rich library of vulnerability detection plugins, and a beautiful Tkinter GUI inspired by Burp Suite. Automatically crawls your target, discovers the full attack surface, runs layered security checks, calculates industry-standard CVSS v3.1 scores, and produces polished reports in HTML, PDF, JSON, and CSV formats.',
    tags: ['Python', 'Web Scanner', 'CVSS v3.1', 'Tkinter', 'Crawler', 'HTML/PDF Reports'],
    accent: '#22D3EE', icon: <Shield size={18} />, severity: 'CRITICAL', sevColor: '#EF4444',
    github: 'https://github.com/itzmeshervin/Argus',
  },
];

const SEV_ORDER = ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'];

const Projects: React.FC = () => {
  return (
    <div style={{ minHeight: '100vh', background: '#060912', fontFamily: "'Inter', sans-serif", color: '#E8EAF0' }}>
      {/* Aurora */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 65%)', top: -100, right: '10%', animation: 'aurora 16s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,211,238,0.06) 0%, transparent 65%)', bottom: -100, left: '5%', animation: 'aurora2 20s ease-in-out infinite' }} />
      </div>

      <Nav />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '2rem 1.5rem', paddingTop: '7rem', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'rgba(139,92,246,0.6)', letterSpacing: '0.2em', marginBottom: 10 }}>
            // mission_files — classified engagements
          </p>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#F8FAFC', margin: '0 0 1rem' }}>
            MISSION
            <span style={{ background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}> FILES</span>
          </h1>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: 'rgba(248,250,252,0.4)', maxWidth: 560, lineHeight: 1.7 }}>
            A classified archive of security engagements, research projects, and technical implementations. Sorted by severity.
          </p>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '1.25rem' }}>
          {PROJECTS.map((p, i) => (
            <div key={i} style={{
              background: 'rgba(10,12,26,0.9)',
              border: '1px solid rgba(139,92,246,0.1)',
              borderRadius: 16,
              overflow: 'hidden',
              display: 'flex', flexDirection: 'column',
              transition: 'border-color 0.25s, transform 0.25s, box-shadow 0.25s',
            }}
              onMouseEnter={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = `${p.accent}40`;
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-4px)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = `0 12px 40px rgba(0,0,0,0.3), 0 0 0 1px ${p.accent}20`;
              }}
              onMouseLeave={e => {
                (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(139,92,246,0.1)';
                (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
                (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
              }}
            >
              {/* Accent strip */}
              <div style={{ height: 3, background: `linear-gradient(90deg, ${p.accent}, ${p.accent}40)` }} />

              <div style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                {/* Header row */}
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12, marginBottom: 12 }}>
                  <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                    <div style={{ padding: 10, borderRadius: 10, background: `${p.accent}12`, border: `1px solid ${p.accent}25`, color: p.accent, flexShrink: 0 }}>
                      {p.icon}
                    </div>
                    <div>
                      <h3 style={{ margin: 0, fontFamily: "'Space Grotesk', sans-serif", fontSize: 14, fontWeight: 700, color: '#F8FAFC', lineHeight: 1.2 }}>{p.title}</h3>
                      <p style={{ margin: '3px 0 0', fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: 'rgba(248,250,252,0.35)' }}>{p.subtitle}</p>
                    </div>
                  </div>
                  <span style={{
                    flexShrink: 0, padding: '3px 8px', borderRadius: 5,
                    fontFamily: "'JetBrains Mono', monospace", fontSize: 9, fontWeight: 600,
                    color: p.sevColor, background: `${p.sevColor}15`, border: `1px solid ${p.sevColor}30`,
                    letterSpacing: '0.08em',
                  }}>
                    {p.severity}
                  </span>
                </div>

                {/* Description */}
                <p style={{ margin: '0 0 1rem', fontSize: 12.5, color: 'rgba(248,250,252,0.42)', lineHeight: 1.65, flex: 1 }}>
                  {p.description}
                </p>

                {/* Tags */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 14 }}>
                  {p.tags.map(tag => (
                    <span key={tag} style={{
                      padding: '3px 9px', borderRadius: 5,
                      fontFamily: "'JetBrains Mono', monospace", fontSize: 10,
                      color: `${p.accent}cc`, background: `${p.accent}0d`,
                      border: `1px solid ${p.accent}20`,
                    }}>
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Footer */}
                <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.04)' }}>
                  <a href={p.github} target="_blank" rel="noopener noreferrer" style={{
                    display: 'flex', alignItems: 'center', gap: 6,
                    fontFamily: "'Inter', sans-serif", fontSize: 12, color: 'rgba(248,250,252,0.4)',
                    textDecoration: 'none', transition: 'color 0.2s',
                    padding: '4px 10px', borderRadius: 6,
                    border: '1px solid rgba(255,255,255,0.06)',
                    background: 'rgba(255,255,255,0.02)',
                  }}>
                    <Github size={13} /> View on GitHub
                  </a>
                </div>

              </div>
            </div>
          ))}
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

export default Projects;
