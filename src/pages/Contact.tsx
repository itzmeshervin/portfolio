import React, { useState } from 'react';
import Nav from '../components/Nav';
import { Mail, MapPin, Github, Linkedin, Send, ChevronRight, Shield } from 'lucide-react';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setStatus('idle');
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: '188f628c-d47b-4e67-bc11-b8c4d47b81cf',
          ...form,
          from_name: 'Portfolio Contact',
        }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    } finally {
      setSubmitting(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    width: '100%', background: 'rgba(6,9,18,0.9)',
    border: '1px solid rgba(139,92,246,0.18)', borderRadius: 10,
    padding: '11px 14px',
    fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#E8EAF0',
    outline: 'none', transition: 'border-color 0.2s',
  };

  const focusHandler = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = 'rgba(139,92,246,0.5)';
    e.target.style.boxShadow = '0 0 0 3px rgba(139,92,246,0.08)';
  };
  const blurHandler = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.target.style.borderColor = 'rgba(139,92,246,0.18)';
    e.target.style.boxShadow = 'none';
  };

  return (
    <div style={{ minHeight: '100vh', background: '#060912', fontFamily: "'Inter', sans-serif", color: '#E8EAF0' }}>
      {/* Aurora */}
      <div style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', width: 700, height: 700, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.1) 0%, transparent 65%)', bottom: -200, left: -100, animation: 'aurora 14s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle, rgba(34,211,238,0.07) 0%, transparent 65%)', top: 0, right: '10%', animation: 'aurora2 18s ease-in-out infinite' }} />
      </div>

      <Nav />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '2rem 1.5rem', paddingTop: '7rem', position: 'relative', zIndex: 1 }}>

        {/* Header */}
        <div style={{ marginBottom: '3rem' }}>
          <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: 'rgba(139,92,246,0.6)', letterSpacing: '0.2em', marginBottom: 10 }}>
            // establish_connection.sh — encrypted channel
          </p>
          <h1 style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 800, fontSize: 'clamp(2rem, 5vw, 3.5rem)', lineHeight: 1.1, letterSpacing: '-0.02em', color: '#F8FAFC', margin: 0 }}>
            SECURE
            <span style={{ background: 'linear-gradient(135deg, #8B5CF6, #22D3EE)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}> COMMS</span>
          </h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: '2rem', alignItems: 'start' }} className="block lg:grid">

          {/* LEFT: Info */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ background: 'rgba(10,12,26,0.9)', border: '1px solid rgba(139,92,246,0.12)', borderRadius: 16, padding: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#8B5CF6', boxShadow: '0 0 8px #8B5CF6', flexShrink: 0 }} />
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 11, color: 'rgba(248,250,252,0.45)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                  Signal Intelligence
                </span>
              </div>

              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: 'rgba(248,250,252,0.45)', lineHeight: 1.7, marginBottom: 24 }}>
                Available for VAPT engagements, SIEM consulting, cloud security audits,
                or security research collaborations. Open to full-time opportunities in cybersecurity.
              </p>

              {[
                { icon: <Mail size={15} />, label: 'Email', value: 'itzmeshervin@gmail.com', href: 'mailto:itzmeshervin@gmail.com' },
                { icon: <MapPin size={15} />, label: 'Location', value: 'Kerala, India', href: undefined },
              ].map((item, i) => (
                <div key={i} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 14px',
                  borderRadius: 10, border: '1px solid rgba(139,92,246,0.1)',
                  background: 'rgba(139,92,246,0.04)', marginBottom: 10,
                }}>
                  <div style={{ color: '#8B5CF6', flexShrink: 0 }}>{item.icon}</div>
                  <div>
                    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 9, color: 'rgba(248,250,252,0.3)', letterSpacing: '0.1em', marginBottom: 2 }}>{item.label}</div>
                    {item.href ? (
                      <a href={item.href} style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#E8EAF0', textDecoration: 'none' }}>{item.value}</a>
                    ) : (
                      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#E8EAF0' }}>{item.value}</span>
                    )}
                  </div>
                </div>
              ))}

              <div style={{ display: 'flex', gap: 10, marginTop: 20 }}>
                {[
                  { icon: <Github size={15} />, label: 'GitHub',   href: 'https://github.com/itzmeshervin',  accent: '#8B5CF6' },
                  { icon: <Linkedin size={15} />, label: 'LinkedIn', href: 'https://linkedin.com/in/itzmeshervin', accent: '#22D3EE' },
                ].map(s => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" style={{
                    flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7,
                    padding: '10px 0', borderRadius: 10,
                    fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 600,
                    color: s.accent, border: `1px solid ${s.accent}25`, background: `${s.accent}08`,
                    textDecoration: 'none', transition: 'all 0.2s',
                  }}>
                    {s.icon}{s.label}
                  </a>
                ))}
              </div>
            </div>

            {/* Status panel */}
            <div style={{ background: 'rgba(10,12,26,0.9)', border: '1px solid rgba(16,185,129,0.2)', borderRadius: 16, padding: '1rem 1.25rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10B981', boxShadow: '0 0 8px #10B981', animation: 'blink 2s ease-in-out infinite' }} />
                <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 11, color: '#10B981', letterSpacing: '0.1em' }}>
                  AVAILABLE FOR OPPORTUNITIES
                </span>
              </div>
              <p style={{ margin: 0, fontFamily: "'Inter', sans-serif", fontSize: 12, color: 'rgba(248,250,252,0.38)', lineHeight: 1.6 }}>
                Currently open to cybersecurity roles, freelance VAPT projects, and research collaborations. Response time: within 24 hours.
              </p>
            </div>
          </div>

          {/* RIGHT: Form */}
          <div style={{ background: 'rgba(10,12,26,0.9)', border: '1px solid rgba(139,92,246,0.12)', borderRadius: 16, padding: '1.75rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
              <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22D3EE', boxShadow: '0 0 8px #22D3EE', flexShrink: 0 }} />
              <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontWeight: 700, fontSize: 11, color: 'rgba(248,250,252,0.45)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>
                Transmit Message
              </span>
            </div>

            <form onSubmit={onSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                {[
                  { name: 'name',  placeholder: 'Your name',  type: 'text' },
                  { name: 'email', placeholder: 'Email address', type: 'email' },
                ].map(f => (
                  <input key={f.name} {...f} name={f.name}
                    value={(form as any)[f.name]}
                    onChange={onChange} required disabled={submitting}
                    placeholder={f.placeholder}
                    style={inputStyle}
                    onFocus={focusHandler} onBlur={blurHandler}
                  />
                ))}
              </div>

              <input
                type="text" name="subject" placeholder="Subject" required disabled={submitting}
                value={form.subject} onChange={onChange}
                style={inputStyle} onFocus={focusHandler} onBlur={blurHandler}
              />

              <textarea
                name="message" placeholder="Your message..." required disabled={submitting}
                rows={6} value={form.message} onChange={onChange}
                style={{ ...inputStyle, resize: 'vertical', lineHeight: 1.6 }}
                onFocus={focusHandler} onBlur={blurHandler}
              />

              {/* Status messages */}
              {status === 'success' && (
                <div style={{ padding: '12px 16px', borderRadius: 10, border: '1px solid rgba(16,185,129,0.3)', background: 'rgba(16,185,129,0.08)', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10B981', flexShrink: 0 }} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#10B981' }}>
                    [ACK] Message transmitted successfully. Standing by for response.
                  </span>
                </div>
              )}
              {status === 'error' && (
                <div style={{ padding: '12px 16px', borderRadius: 10, border: '1px solid rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.08)', display: 'flex', alignItems: 'center', gap: 10 }}>
                  <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#EF4444', flexShrink: 0 }} />
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#EF4444' }}>
                    [ERR] Transmission failed. Use email directly: itzmeshervin@gmail.com
                  </span>
                </div>
              )}

              <button type="submit" disabled={submitting} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
                padding: '12px 24px', borderRadius: 10, cursor: submitting ? 'not-allowed' : 'pointer',
                fontFamily: "'Space Grotesk', sans-serif", fontWeight: 600, fontSize: 14,
                background: submitting ? 'rgba(139,92,246,0.4)' : 'linear-gradient(135deg, #7C3AED, #4F46E5)',
                border: 'none', color: '#fff',
                boxShadow: submitting ? 'none' : '0 4px 20px rgba(124,58,237,0.35)',
                transition: 'all 0.2s', opacity: submitting ? 0.7 : 1,
              }}>
                {submitting ? (
                  <>
                    <span style={{ width: 14, height: 14, borderRadius: '50%', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: '#fff', animation: 'spin-slow 0.7s linear infinite', display: 'inline-block' }} />
                    Transmitting...
                  </>
                ) : (
                  <>
                    <Send size={15} /> Transmit Message
                  </>
                )}
              </button>
            </form>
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

export default Contact;
