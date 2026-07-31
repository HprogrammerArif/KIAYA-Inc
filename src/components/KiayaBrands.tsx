import { ScrollReveal } from '@/components/ScrollReveal';

const brands = [
  {
    id: 'kaiya',
    name: 'Kaiya Taxi',
    tagline: 'Premium Private Taxi & Airport Transfer',
    description:
      "Kaiya Taxi is KIAYA Inc.'s flagship brand — a fully licensed private transfer service operating from Chitose, Hokkaido. Specializing in airport arrivals, hotel transfers, and custom routes across all of Hokkaido with professional drivers and a modern fleet.",
    url: 'https://kaiya.taxi',
    urlLabel: 'kaiya.taxi',
    highlights: [
      'New Chitose Airport specialist',
      'Real-time flight monitoring',
      'Fleet of 5, 7, 8 & 10-seaters',
      '7 languages supported',
    ],
    region: 'All Hokkaido',
    since: '2018',
    gradient: 'linear-gradient(135deg, #1A1020 0%, #0D0A18 100%)',
    accentColor: '#F5B732',
    badge: 'Flagship Brand',
  },
  {
    id: 'hokkaido',
    name: 'Hokkaido Taxi',
    tagline: 'Sightseeing, Charter & Local Expertise',
    description:
      "Hokkaido Taxi is the group's destination-specialist brand, built for travelers who want to explore Hokkaido's landscapes on their own terms. From Niseko ski resorts to Furano flower fields and Lake Toya — guided by drivers who know every road.",
    url: 'https://hokkaido.taxi',
    urlLabel: 'hokkaido.taxi',
    highlights: [
      'Sightseeing & day tours',
      'Ski resort transfers (Niseko, Rusutsu, Kiroro)',
      'Hourly charter services',
      'Local Hokkaido expertise',
    ],
    region: 'Hokkaido Specialist',
    since: '2020',
    gradient: 'linear-gradient(135deg, #0A1520 0%, #080E18 100%)',
    accentColor: '#7EB8E0',
    badge: 'Local Expert',
  },
] as const;

/**
 * Our Brands section — two full premium brand cards with highlights, links, and CTA.
 * Designed for future expansion to 3+ brands.
 * @returns React.ReactNode representing the brands section.
 */
export const KiayaBrands = () => (
  <section id="brands" className="py-24 sm:py-32" style={{ background: 'var(--color-bg)' }}>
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
              Our Portfolio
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
            Two Brands.{' '}
            <em className="not-italic" style={{ color: 'var(--color-gold)' }}>
              One Standard.
            </em>
          </h2>
          <p
            className="mx-auto max-w-xl text-base leading-relaxed"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Each brand under KIAYA Inc. is purpose-built to serve specific traveler needs — all
            unified by our commitment to safety, professionalism, and excellence.
          </p>
        </div>
      </ScrollReveal>

      {/* Brand cards grid */}
      <div className="grid gap-8 lg:grid-cols-2">
        {brands.map((brand, i) => (
          <ScrollReveal
            key={brand.id}
            animation={i === 0 ? 'left' : 'right'}
            delay={i === 0 ? 0 : 150}
          >
            <article
              className="group relative flex h-full flex-col overflow-hidden rounded-3xl border transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl"
              style={{
                background: brand.gradient,
                borderColor: `${brand.accentColor}22`,
              }}
            >
              {/* Top section */}
              <div className="flex-1 p-8 lg:p-10">
                {/* Badge + since */}
                <div className="mb-6 flex items-center justify-between">
                  <span
                    className="rounded-full px-3 py-1 text-[10px] font-bold tracking-[0.2em] uppercase"
                    style={{
                      background: `${brand.accentColor}18`,
                      color: brand.accentColor,
                      border: `1px solid ${brand.accentColor}30`,
                    }}
                  >
                    {brand.badge}
                  </span>
                  <span className="text-xs text-white/30">Est. {brand.since}</span>
                </div>

                {/* Brand name */}
                <h3
                  className="mb-2 text-3xl font-light text-white lg:text-4xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {brand.name}
                </h3>
                <p className="mb-1 text-sm font-medium" style={{ color: brand.accentColor }}>
                  {brand.tagline}
                </p>
                <p className="mb-2 text-xs tracking-widest text-white/30 uppercase">
                  {brand.region}
                </p>

                {/* Divider */}
                <div
                  className="my-6 h-px w-full"
                  style={{
                    background: `linear-gradient(90deg, ${brand.accentColor}40, transparent)`,
                  }}
                />

                {/* Description */}
                <p
                  className="mb-8 text-sm leading-relaxed"
                  style={{ color: 'var(--color-text-muted)' }}
                >
                  {brand.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2.5">
                  {brand.highlights.map((h) => (
                    <li key={h} className="flex items-center gap-3 text-sm text-white/70">
                      <span
                        className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px]"
                        style={{ background: `${brand.accentColor}18`, color: brand.accentColor }}
                      >
                        ✓
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA footer */}
              <div
                className="flex items-center justify-between border-t px-8 py-5"
                style={{ borderColor: `${brand.accentColor}18` }}
              >
                <span className="text-xs text-white/30">{brand.urlLabel}</span>
                <a
                  href={brand.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brand-cta inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold tracking-wide text-black transition-all duration-300 hover:shadow-lg active:scale-[0.97]"
                  style={{
                    background: brand.accentColor,
                  }}
                >
                  Visit Website
                  <svg
                    className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      {/* Future expansion hint */}
      <ScrollReveal animation="up" delay={300}>
        <div className="mt-12 flex flex-col items-center gap-3 text-center">
          <div className="glass-card flex items-center gap-3 rounded-full px-6 py-3">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F5B732]/60" />
            <span className="text-xs text-white/40">
              Expanding to new cities across Japan — more brands coming soon
            </span>
          </div>
        </div>
      </ScrollReveal>
    </div>
  </section>
);
