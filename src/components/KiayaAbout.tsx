import { ScrollReveal } from '@/components/ScrollReveal';

/**
 * About / mission section for KIAYA Inc.
 * Left: editorial pull-quote text with 2018 typographic treatment.
 * Right: three brand pillars.
 * @returns React.ReactNode representing the about section.
 */
export const KiayaAbout = () => (
  <section id="about" className="py-24 sm:py-32" style={{ background: 'var(--color-bg)' }}>
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Section label */}
      <ScrollReveal animation="up">
        <div className="mb-16 flex items-center gap-4">
          <div className="gold-line" />
          <span
            className="text-xs font-semibold tracking-[0.3em] uppercase"
            style={{ color: 'var(--color-gold)' }}
          >
            Our Story
          </span>
        </div>
      </ScrollReveal>

      {/* Main grid */}
      <div className="grid items-start gap-16 lg:grid-cols-2 lg:gap-24">
        {/* Left — editorial text */}
        <ScrollReveal animation="left">
          <div>
            {/* Year treatment */}
            <div className="mb-8 flex items-baseline gap-4">
              <span
                className="text-gold-gradient text-[120px] leading-none font-light tracking-tighter opacity-80 sm:text-[160px]"
                style={{ fontFamily: 'var(--font-display)' }}
                aria-hidden="true"
              >
                2018
              </span>
            </div>

            <h2
              className="mb-6 text-3xl leading-snug font-light text-white sm:text-4xl lg:text-5xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              A licensed, professional
              <br />
              <em className="not-italic" style={{ color: 'var(--color-gold)' }}>
                transportation group
              </em>
              <br />
              delivering safe and reliable
              <br />
              service across Japan.
            </h2>

            <p
              className="mb-6 text-base leading-relaxed"
              style={{ color: 'var(--color-text-muted)' }}
            >
              KIAYA Inc. was founded on a single conviction: that every traveler in Japan deserves a
              safe, reliable, and genuinely professional transportation experience. From our base in
              Chitose, Hokkaido, we built a company — and then a group.
            </p>
            <p className="text-base leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
              What began as a single licensed taxi operation has grown into a multi-brand
              transportation group, serving tourists, business travelers, and local residents across
              all of Hokkaido — in seven languages, 24 hours a day.
            </p>
          </div>
        </ScrollReveal>

        {/* Right — pillars */}
        <ScrollReveal animation="right" delay={200}>
          <div className="space-y-6">
            {[
              {
                icon: '⟡',
                title: 'Safety',
                description:
                  'Every vehicle and driver in our network is fully licensed, regularly inspected, and held to the highest professional standards set by Japanese transport authority.',
              },
              {
                icon: '⟡',
                title: 'Reliability',
                description:
                  'We monitor flights in real time, track road conditions, and maintain 24/7 dispatch so your journey runs on schedule — every time.',
              },
              {
                icon: '⟡',
                title: 'Excellence',
                description:
                  'Premium vehicles, professional drivers, multilingual service, and transparent pricing. Excellence is not a feature — it is our baseline.',
              },
            ].map((pillar, i) => (
              <ScrollReveal
                key={pillar.title}
                animation="right"
                delay={([200, 300, 400] as const)[i]}
              >
                <article className="glass-card-gold rounded-2xl p-7 transition-all duration-300 hover:-translate-y-0.5">
                  <div className="mb-3 flex items-center gap-3">
                    <span style={{ color: 'var(--color-gold)', fontSize: '20px' }}>
                      {pillar.icon}
                    </span>
                    <h3
                      className="text-xl font-medium text-white"
                      style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.02em' }}
                    >
                      {pillar.title}
                    </h3>
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--color-text-muted)' }}
                  >
                    {pillar.description}
                  </p>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </div>
  </section>
);
