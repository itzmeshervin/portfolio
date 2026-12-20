import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Loader2, Send } from 'lucide-react';
import { PROFILE } from '@/data/profile';
import { Container, Reveal, SectionHeading } from './ui';

const field =
  'w-full rounded-xl border border-line/10 bg-bg/60 px-4 py-3 text-[15px] text-fg placeholder:text-subtle/60 outline-none transition focus:border-brand/60 focus:ring-4 focus:ring-brand/10 disabled:opacity-60';

const Contact: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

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

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch { /* clipboard unavailable */ }
  };

  return (
    <section id="contact" className="py-24 md:py-32">
      <Container>
        <SectionHeading
          eyebrow="Contact"
          title={<>Let's make something <span className="font-serif italic font-normal text-gradient">secure.</span></>}
          description="Open to cybersecurity roles, VAPT engagements, SIEM consulting and research collaborations. I usually reply within 24 hours."
        />

        <div className="grid gap-4 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal className="flex flex-col gap-4">
            <div className="rounded-3xl border border-line/10 bg-surface/60 p-7">
              <p className="text-sm text-subtle">Email me directly</p>
              <a href={`mailto:${PROFILE.email}`} className="mt-1.5 block break-all text-lg font-semibold tracking-tight hover:text-brand sm:text-xl">
                {PROFILE.email}
              </a>
              <button
                onClick={copyEmail}
                className="mt-5 inline-flex items-center gap-2 rounded-lg border border-line/10 px-3 py-2 text-sm text-subtle transition-colors hover:bg-line/[0.06] hover:text-fg"
              >
                {copied ? <Check size={15} className="text-brand" /> : <Copy size={15} />}
                {copied ? 'Copied!' : 'Copy address'}
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { href: PROFILE.socials.linkedin, label: 'LinkedIn' },
                { href: PROFILE.socials.github, label: 'GitHub' },
              ].map(s => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-3xl border border-line/10 bg-surface/60 p-6 font-semibold transition-colors hover:border-line/20"
                >
                  {s.label}
                  <ArrowUpRight size={18} className="text-subtle transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand" />
                </a>
              ))}
            </div>

            <div className="flex items-center gap-3 rounded-3xl border border-brand/20 bg-brand/[0.06] p-6">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand opacity-60" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand" />
              </span>
              <p className="text-sm text-subtle">
                <span className="font-semibold text-fg">Available</span> · Based in {PROFILE.location}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <form onSubmit={onSubmit} className="rounded-3xl border border-line/10 bg-surface/60 p-6 sm:p-8">
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Name</span>
                  <input name="name" type="text" required disabled={submitting} value={form.name} onChange={onChange} placeholder="Your name" autoComplete="name" className={field} />
                </label>
                <label className="block">
                  <span className="mb-2 block text-sm font-medium">Email</span>
                  <input name="email" type="email" required disabled={submitting} value={form.email} onChange={onChange} placeholder="you@company.com" autoComplete="email" className={field} />
                </label>
              </div>
              <label className="mt-4 block">
                <span className="mb-2 block text-sm font-medium">Subject</span>
                <input name="subject" type="text" required disabled={submitting} value={form.subject} onChange={onChange} placeholder="What's this about?" className={field} />
              </label>
              <label className="mt-4 block">
                <span className="mb-2 block text-sm font-medium">Message</span>
                <textarea name="message" required disabled={submitting} rows={6} value={form.message} onChange={onChange} placeholder="Tell me about your project or role…" className={`${field} resize-y`} />
              </label>

              <div aria-live="polite">
                {status === 'success' && (
                  <p className="mt-4 rounded-xl border border-brand/30 bg-brand/10 px-4 py-3 text-sm text-fg">
                    Thanks! Your message was sent — I'll get back to you soon.
                  </p>
                )}
                {status === 'error' && (
                  <p className="mt-4 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-fg">
                    Something went wrong. Please email me directly at {PROFILE.email}.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3.5 text-sm font-semibold text-brand-fg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
              >
                {submitting ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <><Send size={16} /> Send message</>}
              </button>
            </form>
          </Reveal>
        </div>
      </Container>
    </section>
  );
};

export default Contact;
