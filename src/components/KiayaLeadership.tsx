import { ScrollReveal } from '@/components/ScrollReveal';

const leaders = [
  {
    name: 'Hiroshi Tanaka',
    role: 'Chief Executive Officer',
    bio: "With over 15 years in Japan's transportation industry, Hiroshi leads the KIAYA Inc. group with a focus on sustainable growth, service excellence, and technology-driven operations across Hokkaido.",
    initials: 'HT',
    accent: '#F5B732',
  },
  {
    name: 'Yuki Matsumoto',
    role: 'Chief Operations Officer',
    bio: "Yuki oversees day-to-day operations across both brands, ensuring every journey meets the group's high standards for safety, punctuality, and passenger experience.",
    initials: 'YM',
    accent: '#7EB8E0',
  },
  {
    name: 'Sarah Chen',
    role: 'Head of International Relations',
    bio: "Fluent in English, Japanese, and Mandarin, Sarah bridges KIAYA Inc.'s multilingual service offering and manages relationships with international travel agencies and corporate clients.",
    initials: 'SC',
    accent: '#C87ED0',
  },
  {
    name: 'Kenji Nakamura',
    role: 'Head of Fleet & Safety',
    bio: 'Kenji manages our vehicle fleet and driver training programs, maintaining rigorous safety standards that exceed Japanese transport authority requirements across all KIAYA brands.',
    initials: 'KN',
    accent: '#50C8A0',
  },
];

/**
 * Leadership team section with dummy professional profiles.
 * @returns React.ReactNode representing the leadership section.
 */
export const KiayaLeadership = () => (
  <section
    id="leadership"
    className="relative py-24 sm:py-32"
    style={{ background: 'var(--color-surface)' }}
  >
    {/* Background gradient */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-30"
      style={{
        background:
          'radial-gradient(ellipse 50% 60% at 50% 100%, rgba(245,183,50,0.08) 0%, transparent 70%)',
      }}
    />

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <ScrollReveal animation="up">
        <div className="mb-20 text-center">
          <div className="mb-6 flex items-center justify-center gap-4">
            <div className="gold-line" />
            <span
              className="text-xs font-semibold tracking-[0.3em] uppercase"
              style={{ color: 'var(--color-gold)' }}
            >
              The Team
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
            People Behind
            <br />
            <em className="not-italic" style={{ color: 'var(--color-gold)' }}>
              Every Journey
            </em>
          </h2>
          <p
            className="mx-auto max-w-xl text-base leading-relaxed"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Our leadership team brings together decades of experience in transportation,
            hospitality, and international business — united by a passion for service excellence.
          </p>
        </div>
      </ScrollReveal>

      {/* Leader cards */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {leaders.map((leader, i) => (
          <ScrollReveal key={leader.name} animation="up" delay={([0, 150, 300, 400] as const)[i]}>
            <article className="glass-card group h-full rounded-2xl p-7 transition-all duration-400 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/30">
              {/* Avatar */}
              <div
                className="mb-5 flex size-16 items-center justify-center rounded-2xl text-xl font-light transition-transform duration-300 group-hover:scale-105"
                style={{
                  background: `${leader.accent}15`,
                  border: `1px solid ${leader.accent}30`,
                  color: leader.accent,
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '0.05em',
                }}
              >
                {leader.initials}
              </div>

              {/* Info */}
              <h3
                className="mb-1 text-lg font-medium text-white"
                style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.02em' }}
              >
                {leader.name}
              </h3>
              <p
                className="mb-4 text-xs font-semibold tracking-wide uppercase"
                style={{ color: leader.accent }}
              >
                {leader.role}
              </p>

              <div
                className="mb-4 h-px w-8"
                style={{ background: `linear-gradient(90deg, ${leader.accent}60, transparent)` }}
              />

              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {leader.bio}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);
