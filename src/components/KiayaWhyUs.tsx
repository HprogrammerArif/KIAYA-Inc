import { ScrollReveal } from '@/components/ScrollReveal';

const differentiators = [
  {
    icon: (
      <svg
        className="size-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.955 11.955 0 003 12c0 6.628 5.373 12 12 12s12-5.372 12-12c0-2.302-.65-4.452-1.775-6.278a11.96 11.96 0 01-2.597 5.064 11.96 11.96 0 01-5.628 3.57V4.964z"
        />
      </svg>
    ),
    title: 'Licensed & Regulated',
    description:
      'Fully licensed under Japanese transport authority regulations. Every vehicle passes mandatory safety inspections and every driver holds a valid professional license.',
  },
  {
    icon: (
      <svg
        className="size-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802"
        />
      </svg>
    ),
    title: '7 Languages Supported',
    description:
      'Our service is available in English, Japanese, French, Chinese, Korean, Thai, and Vietnamese — ensuring every international traveler feels at home.',
  },
  {
    icon: (
      <svg
        className="size-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M8.25 18.75a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h6m-9 0H3.375a1.125 1.125 0 01-1.125-1.125V14.25m17.25 4.5a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m3 0h1.125c.621 0 1.129-.504 1.09-1.124a17.902 17.902 0 00-3.213-9.193 2.056 2.056 0 00-1.58-.86H14.25M16.5 18.75h-2.25m0-11.177v-.958c0-.568-.422-1.048-.987-1.106a48.554 48.554 0 00-10.026 0 1.106 1.106 0 00-.987 1.106v7.635m12-6.677v6.677m0 4.5v-4.5m0 0h-12"
        />
      </svg>
    ),
    title: 'Modern Premium Fleet',
    description:
      'A diverse fleet of 5, 7, 8, and 10-seater vehicles — each maintained to premium standards, climate-controlled, and equipped for comfortable long-distance journeys.',
  },
  {
    icon: (
      <svg
        className="size-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6 12L3.269 3.126A59.768 59.768 0 0121.485 12 59.77 59.77 0 013.27 20.876L5.999 12zm0 0h7.5"
        />
      </svg>
    ),
    title: 'Airport Arrival Experts',
    description:
      'We specialize in New Chitose Airport pickups with real-time flight tracking, complimentary waiting time for delays, and named meet-and-greet service.',
  },
  {
    icon: (
      <svg
        className="size-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
        />
      </svg>
    ),
    title: 'Transparent Pricing',
    description:
      'Prices are agreed in advance with no hidden charges. Once you confirm a booking, the price is locked in — regardless of traffic, weather, or waiting time.',
  },
  {
    icon: (
      <svg
        className="size-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.5"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>
    ),
    title: '24/7 Support & Dispatch',
    description:
      'Around-the-clock customer support means you are never stranded. Whether an early-morning flight or a late-night arrival — our team is always reachable.',
  },
];

/**
 * Why KIAYA Inc. section — 6 corporate differentiator cards in a 3-column grid.
 * @returns React.ReactNode representing the why us section.
 */
export const KiayaWhyUs = () => (
  <section
    id="why"
    className="relative py-24 sm:py-32"
    style={{ background: 'var(--color-surface)' }}
  >
    {/* Subtle background texture */}
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 opacity-40"
      style={{
        backgroundImage: `
          radial-gradient(circle at 20% 50%, rgba(245,183,50,0.04) 0%, transparent 50%),
          radial-gradient(circle at 80% 20%, rgba(100,80,200,0.04) 0%, transparent 50%)
        `,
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
              Why KIAYA Inc.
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
            The Group Behind
            <br />
            <em className="not-italic" style={{ color: 'var(--color-gold)' }}>
              Every Trusted Journey
            </em>
          </h2>
          <p
            className="mx-auto max-w-2xl text-base leading-relaxed"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Six reasons why travelers and partners across Hokkaido choose KIAYA Inc. brands — and
            why we have maintained our reputation for over six years.
          </p>
        </div>
      </ScrollReveal>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {differentiators.map((item, i) => (
          <ScrollReveal
            key={item.title}
            animation="up"
            delay={([0, 100, 200, 300, 400, 500] as const)[i]}
          >
            <article className="glass-card group h-full rounded-2xl p-7 transition-all duration-400 hover:-translate-y-1 hover:border-[#F5B732]/20 hover:shadow-xl hover:shadow-black/30">
              <div
                className="mb-4 flex size-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110"
                style={{
                  background: 'rgba(245,183,50,0.1)',
                  color: 'var(--color-gold)',
                }}
              >
                {item.icon}
              </div>
              <h3
                className="mb-3 text-lg font-medium text-white"
                style={{
                  fontFamily: 'var(--font-display)',
                  letterSpacing: '0.02em',
                  fontSize: '1.2rem',
                }}
              >
                {item.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--color-text-muted)' }}>
                {item.description}
              </p>
            </article>
          </ScrollReveal>
        ))}
      </div>
    </div>
  </section>
);
