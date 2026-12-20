import React, { useState, useEffect } from 'react';
import CyberNav from '../components/CyberNav';
import { Lock, Radio, Shield } from 'lucide-react';

interface BootLine {
  text: string;
  type: 'cmd' | 'out' | 'sys';
}

const BOOT_LINES: BootLine[] = [
  { text: 'ssh shervin@hackfolio.intel -p 443',              type: 'cmd' },
  { text: 'Connecting to shervin@hackfolio.intel...',         type: 'out' },
  { text: 'Host key verified. Encrypted tunnel established.', type: 'sys' },
  { text: 'cat intel_feed/status.json',                       type: 'cmd' },
  { text: '{',                                                type: 'out' },
  { text: '  "feed_status": "SECURE — Active Surveillance Mode",', type: 'out' },
  { text: '  "topic": "Cybersecurity · Cloud · Penetration Testing",', type: 'out' },
  { text: '  "build_progress": "25%",',                      type: 'out' },
  { text: '  "eta": "Coming Soon",',                         type: 'out' },
  { text: '  "encryption": "AES-256-GCM"',                   type: 'out' },
  { text: '}',                                               type: 'out' },
  { text: 'show_upcoming_topics --verbose',                   type: 'cmd' },
  { text: '[INTEL] Wazuh SIEM deployment & custom detection rule engineering', type: 'sys' },
  { text: '[INTEL] AWS CloudTrail threat hunting & cloud security posture management', type: 'sys' },
  { text: '[INTEL] Web Application VAPT — OWASP Top 10 deep dive', type: 'sys' },
  { text: '[INTEL] Mobile VAPT — Android/iOS static & dynamic analysis', type: 'sys' },
  { text: '[INTEL] UAV telemetry interception — MAVLink vulnerability research', type: 'sys' },
  { text: '[INTEL] LoRaWAN & IoT protocol-level security analysis', type: 'sys' },
  { text: '[INTEL] Linux hardening, rsyslog, and SIEM log forwarding', type: 'sys' },
  { text: 'tail -f /var/log/shervin/research.log',           type: 'cmd' },
  { text: 'Monitoring... (stay tuned for writeups)',          type: 'out' },
];

const Blog: React.FC = () => {
  const [shown, setShown] = useState(0);
  const [done, setDone]   = useState(false);

  // Reveal lines one by one using setTimeout chain — avoids stale closure issues
  useEffect(() => {
    if (shown >= BOOT_LINES.length) {
      setDone(true);
      return;
    }
    const t = setTimeout(() => setShown(n => n + 1), 150);
    return () => clearTimeout(t);
  }, [shown]);

  return (
    <div style={{ minHeight: '100vh', background: '#05050c', fontFamily: "'JetBrains Mono', monospace", color: '#c8ffd4' }}>
      {/* Scanline */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9998,
          background: 'repeating-linear-gradient(to bottom,transparent,transparent 2px,rgba(0,0,0,0.04) 2px,rgba(0,0,0,0.04) 4px)',
        }}
      />
      {/* Vignette */}
      <div
        aria-hidden="true"
        style={{
          position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 9997,
          background: 'radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,0.6) 100%)',
        }}
      />

      <CyberNav />

      <div style={{ maxWidth: 860, margin: '0 auto', padding: '2rem 1rem', paddingTop: '7rem', position: 'relative', zIndex: 10 }}>

        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <p style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 11, color: 'rgba(0,255,65,0.4)', letterSpacing: '0.2em', marginBottom: 8 }}>
            // /intel_feed/secure_channel
          </p>
          <h1 style={{ fontFamily: 'Orbitron, sans-serif', fontWeight: 900, fontSize: 'clamp(1.8rem, 5vw, 3rem)', color: '#ffffff', margin: '0 0 8px', letterSpacing: '-0.02em' }}>
            INTEL <span style={{ color: '#00ff41' }}>FEED</span>
          </h1>
          <p style={{ margin: 0, fontFamily: "'Share Tech Mono', monospace", fontSize: 11, color: 'rgba(255,255,255,0.3)' }}>
            Security writeups & research notes — compilation in progress
          </p>
        </div>

        {/* Terminal window */}
        <div style={{
          background: '#020204',
          border: '1px solid rgba(0,255,65,0.18)',
          borderRadius: 10,
          overflow: 'hidden',
          boxShadow: '0 0 30px rgba(0,255,65,0.05), 0 20px 60px rgba(0,0,0,0.6)',
        }}>
          {/* Title bar */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0.6rem 1rem',
            borderBottom: '1px solid rgba(0,255,65,0.12)',
            background: 'rgba(0,255,65,0.03)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,90,90,0.8)' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(255,180,0,0.8)' }} />
              <span style={{ width: 10, height: 10, borderRadius: '50%', background: 'rgba(0,200,80,0.8)' }} />
              <span style={{ marginLeft: 10, fontFamily: "'Share Tech Mono', monospace", fontSize: 10, color: 'rgba(0,255,65,0.35)', letterSpacing: '0.1em' }}>
                shervin@hackfolio — secure-intel-feed — 120×40
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'Share Tech Mono', monospace", fontSize: 10, color: 'rgba(0,255,65,0.4)' }}>
                <Lock size={9} /> SECURED
              </span>
              <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 10, color: 'rgba(255,255,255,0.18)' }}>
                AES-256-GCM
              </span>
            </div>
          </div>

          {/* Body */}
          <div style={{ padding: '1rem', minHeight: 400, fontSize: 11, lineHeight: 1.7, overflowY: 'auto' }}>
            {BOOT_LINES.slice(0, shown).map((line, idx) => {
              if (line.type === 'cmd') {
                return (
                  <div key={idx} style={{ marginBottom: 2, display: 'flex', alignItems: 'flex-start', flexWrap: 'wrap' }}>
                    <span style={{ color: '#00e5ff', fontWeight: 700, flexShrink: 0 }}>shervin@hackfolio</span>
                    <span style={{ color: 'rgba(255,255,255,0.3)', flexShrink: 0 }}>:</span>
                    <span style={{ color: '#00ff41', flexShrink: 0 }}>~</span>
                    <span style={{ color: 'rgba(255,255,255,0.45)', flexShrink: 0 }}>&nbsp;$&nbsp;</span>
                    <span style={{ color: 'rgba(255,255,255,0.75)' }}>{line.text}</span>
                  </div>
                );
              }
              if (line.type === 'sys') {
                return (
                  <div key={idx} style={{ marginBottom: 2, paddingLeft: 16 }}>
                    <span style={{ color: 'rgba(0,229,255,0.8)' }}>{line.text}</span>
                  </div>
                );
              }
              return (
                <div key={idx} style={{ marginBottom: 2, paddingLeft: 16 }}>
                  <span style={{ color: 'rgba(0,255,65,0.6)' }}>{line.text}</span>
                </div>
              );
            })}

            {done && (
              <div style={{ marginTop: 6, display: 'flex', alignItems: 'flex-start' }}>
                <span style={{ color: '#00e5ff', fontWeight: 700 }}>shervin@hackfolio</span>
                <span style={{ color: 'rgba(255,255,255,0.3)' }}>:</span>
                <span style={{ color: '#00ff41' }}>~</span>
                <span style={{ color: 'rgba(255,255,255,0.45)' }}>&nbsp;$&nbsp;</span>
                <span style={{
                  display: 'inline-block', width: 8, height: '1em', background: '#00ff41',
                  verticalAlign: 'text-bottom', marginLeft: 1,
                  animation: 'cursor-blink 1.1s step-end infinite',
                }} />
              </div>
            )}
          </div>

          {/* Footer bar */}
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '0.5rem 1rem',
            borderTop: '1px solid rgba(0,255,65,0.08)',
            background: 'rgba(0,255,65,0.015)',
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Share Tech Mono', monospace", fontSize: 10, color: 'rgba(0,255,65,0.45)' }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#00ff41', animation: 'cursor-blink 2s ease-in-out infinite' }} />
                Connection: SECURED
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: 4, fontFamily: "'Share Tech Mono', monospace", fontSize: 10, color: 'rgba(255,255,255,0.2)' }}>
                <Radio size={9} /> Channel: ENCRYPTED
              </span>
            </div>
            <span style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: 10, color: 'rgba(255,255,255,0.18)' }}>
              Intel Feed v1.0.0
            </span>
          </div>
        </div>

        {/* Coming soon card */}
        <div style={{
          marginTop: '1.5rem',
          padding: '1.25rem',
          borderRadius: 10,
          border: '1px solid rgba(255,179,0,0.18)',
          background: 'rgba(255,179,0,0.03)',
        }}>
          <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
            <div style={{ padding: '0.5rem', borderRadius: 6, border: '1px solid rgba(255,179,0,0.25)', background: 'rgba(255,179,0,0.08)', color: '#ffb300', flexShrink: 0 }}>
              <Shield size={16} />
            </div>
            <div>
              <h3 style={{ margin: '0 0 6px', fontFamily: 'Orbitron, sans-serif', fontSize: 11, fontWeight: 700, color: '#ffb300', letterSpacing: '0.12em' }}>
                BLOG POSTS — INCOMING TRANSMISSION
              </h3>
              <p style={{ margin: 0, fontSize: 11, color: 'rgba(255,255,255,0.38)', lineHeight: 1.6 }}>
                Security writeups, CVE analyses, penetration testing notes, and cloud security deep dives are being compiled.
                Topics: Wazuh SIEM engineering, AWS CloudTrail threat hunting, OWASP Web VAPT, Android security testing, and UAV security research.
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer style={{ marginTop: '2.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(0,255,65,0.08)', textAlign: 'center' }}>
          <p style={{ margin: 0, fontFamily: "'Share Tech Mono', monospace", fontSize: 11, color: 'rgba(255,255,255,0.18)' }}>
            © 2026 Shervin J — All Rights Reserved
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Blog;
