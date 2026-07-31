'use client';

import { useState } from 'react';
import type { ChangeEvent, SyntheticEvent } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';

type FormState = 'idle' | 'sending' | 'success' | 'error';

/**
 * Contact section with company info and inquiry form for KIAYA Inc.
 * @returns React.ReactNode representing the contact section.
 */
export const KiayaContact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: 'general', message: '' });
  const [status, setStatus] = useState<FormState>('idle');

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate async submit (replace with actual API call)
    // eslint-disable-next-line promise/avoid-new
    await new Promise<void>((resolve) => {
      setTimeout(resolve, 1400);
    });
    setStatus('success');
  };

  const inputClass = [
    'w-full rounded-xl px-4 py-3.5 text-sm text-white outline-none transition-all duration-200',
    'placeholder:text-white/25 focus:ring-1',
    'bg-white/[0.04] border border-white/[0.08] focus:border-[#F5B732]/50 focus:ring-[#F5B732]/20',
  ].join(' ');

  return (
    <section
      id="contact"
      className="relative py-24 sm:py-32"
      style={{ background: 'var(--color-surface)' }}
    >
      {/* Top gold accent line */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 h-px w-48 -translate-x-1/2"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--color-gold), transparent)',
        }}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal animation="up">
          <div className="mb-20 text-center">
            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="gold-line" />
              <span
                className="text-xs font-semibold tracking-[0.3em] uppercase"
                style={{ color: 'var(--color-gold)' }}
              >
                Contact
              </span>
              <div
                className="gold-line"
                style={{ background: 'linear-gradient(270deg, var(--color-gold), transparent)' }}
              />
            </div>
            <h2
              className="mb-4 text-4xl font-light text-white sm:text-5xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Get in Touch with
              <br />
              <em className="not-italic" style={{ color: 'var(--color-gold)' }}>
                KIAYA Inc.
              </em>
            </h2>
            <p
              className="mx-auto max-w-xl text-base leading-relaxed"
              style={{ color: 'var(--color-text-muted)' }}
            >
              For corporate inquiries, partnership discussions, or any questions about our group —
              we would love to hear from you.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left — company info */}
          <ScrollReveal animation="left">
            <div>
              <h3
                className="mb-8 text-2xl font-light text-white"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                Corporate Headquarters
              </h3>

              <div className="space-y-6">
                {[
                  {
                    icon: (
                      <svg
                        className="size-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
                        />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                    ),
                    label: 'Address',
                    value: 'Shinano 4-11-4-2F-C\nChitose, Hokkaido 066-0062\nJapan',
                  },
                  {
                    icon: (
                      <svg
                        className="size-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                        />
                      </svg>
                    ),
                    label: 'Phone',
                    value: '+81-80-8293-8862',
                    href: 'tel:+818082938862',
                  },
                  {
                    icon: (
                      <svg
                        className="size-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <rect width="20" height="16" x="2" y="4" rx="2" />
                        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                      </svg>
                    ),
                    label: 'Email',
                    value: 'c.contact@kaiya.taxi',
                    href: 'mailto:c.contact@kaiya.taxi',
                  },
                  {
                    icon: (
                      <svg
                        className="size-5"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <circle cx="12" cy="12" r="10" />
                        <path d="M12 8v4l3 3" />
                      </svg>
                    ),
                    label: 'Hours',
                    value: '24 hours a day, 7 days a week',
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div
                      className="mt-0.5 flex size-10 shrink-0 items-center justify-center rounded-xl"
                      style={{ background: 'rgba(245,183,50,0.1)', color: 'var(--color-gold)' }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p
                        className="mb-0.5 text-xs font-semibold tracking-widest uppercase"
                        style={{ color: 'var(--color-gold)' }}
                      >
                        {item.label}
                      </p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm leading-relaxed text-white/70 transition-colors hover:text-white"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm leading-relaxed whitespace-pre-line text-white/70">
                          {item.value}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Quick brand links */}
              <div className="mt-12">
                <p
                  className="mb-4 text-xs font-semibold tracking-widest uppercase"
                  style={{ color: 'var(--color-text-faint)' }}
                >
                  Our Brands
                </p>
                <div className="flex flex-col gap-3">
                  {[
                    {
                      name: 'Kaiya Taxi',
                      url: 'https://kaiya.taxi',
                      desc: 'Airport transfers & private hire',
                    },
                    {
                      name: 'Hokkaido Taxi',
                      url: 'https://hokkaido.taxi',
                      desc: 'Sightseeing & charter',
                    },
                  ].map((brand) => (
                    <a
                      key={brand.name}
                      href={brand.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border px-4 py-3 transition-all hover:border-[#F5B732]/30"
                      style={{
                        borderColor: 'var(--color-border)',
                        background: 'rgba(255,255,255,0.02)',
                      }}
                    >
                      <div>
                        <p className="text-sm font-medium text-white">{brand.name}</p>
                        <p className="text-xs" style={{ color: 'var(--color-text-faint)' }}>
                          {brand.desc}
                        </p>
                      </div>
                      <svg
                        className="size-4 text-white/30 transition-all group-hover:translate-x-0.5 group-hover:text-[#F5B732]"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Right — contact form */}
          <ScrollReveal animation="right" delay={150}>
            <div className="glass-card rounded-2xl p-8 lg:p-10">
              {status === 'success' ? (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                  <div
                    className="mb-6 flex size-16 items-center justify-center rounded-full"
                    style={{ background: 'rgba(245,183,50,0.1)', color: 'var(--color-gold)' }}
                  >
                    <svg
                      className="size-8"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3
                    className="mb-2 text-2xl font-light text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Message Received
                  </h3>
                  <p className="text-sm" style={{ color: 'var(--color-text-muted)' }}>
                    Thank you for reaching out to KIAYA Inc.
                    <br />
                    Our team will respond within 24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3
                    className="mb-8 text-2xl font-light text-white"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    Send an Enquiry
                  </h3>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="kiaya-contact-name"
                        className="mb-1.5 block text-xs font-semibold tracking-widest uppercase"
                        style={{ color: 'var(--color-text-faint)' }}
                      >
                        Your Name
                      </label>
                      <input
                        id="kiaya-contact-name"
                        name="name"
                        type="text"
                        required
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Hiroshi Tanaka"
                        className={inputClass}
                        suppressHydrationWarning
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="kiaya-contact-email"
                        className="mb-1.5 block text-xs font-semibold tracking-widest uppercase"
                        style={{ color: 'var(--color-text-faint)' }}
                      >
                        Email Address
                      </label>
                      <input
                        id="kiaya-contact-email"
                        name="email"
                        type="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@company.com"
                        className={inputClass}
                        suppressHydrationWarning
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="kiaya-contact-subject"
                      className="mb-1.5 block text-xs font-semibold tracking-widest uppercase"
                      style={{ color: 'var(--color-text-faint)' }}
                    >
                      Subject
                    </label>
                    <select
                      id="kiaya-contact-subject"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      className={inputClass}
                      style={{ colorScheme: 'dark' }}
                    >
                      <option value="general">General Inquiry</option>
                      <option value="partnership">Partnership / B2B</option>
                      <option value="media">Media / Press</option>
                      <option value="investor">Investor Relations</option>
                      <option value="careers">Careers</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="kiaya-contact-message"
                      className="mb-1.5 block text-xs font-semibold tracking-widest uppercase"
                      style={{ color: 'var(--color-text-faint)' }}
                    >
                      Message
                    </label>
                    <textarea
                      id="kiaya-contact-message"
                      name="message"
                      rows={5}
                      required
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help..."
                      className={inputClass}
                      style={{ resize: 'none' }}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full rounded-xl py-4 text-sm font-bold tracking-wide transition-all duration-300 hover:shadow-lg hover:shadow-[#F5B732]/20 active:scale-[0.99] disabled:opacity-60"
                    style={{
                      background: 'var(--color-gold)',
                      color: '#000',
                    }}
                  >
                    {status === 'sending' ? 'Sending…' : 'Send Message →'}
                  </button>

                  <p className="text-center text-xs" style={{ color: 'var(--color-text-faint)' }}>
                    We typically respond within 24 hours during business days.
                  </p>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};
