import { ScrollReveal } from '@/components/ScrollReveal';

const destinations = [
  { name: 'Sapporo', type: 'City' },
  { name: 'New Chitose Airport', type: 'Airport' },
  { name: 'Niseko', type: 'Resort' },
  { name: 'Furano', type: 'Scenic' },
  { name: 'Otaru', type: 'City' },
  { name: 'Rusutsu', type: 'Resort' },
  { name: 'Kiroro', type: 'Resort' },
  { name: 'Lake Toya', type: 'Scenic' },
  { name: 'Noboribetsu', type: 'Scenic' },
  { name: 'Hakodate', type: 'City' },
  { name: 'Asahikawa', type: 'City' },
  { name: 'Biei', type: 'Scenic' },
];

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  City: { bg: 'rgba(100,120,200,0.12)', text: '#8B9FE8', border: 'rgba(100,120,200,0.25)' },
  Airport: { bg: 'rgba(245,183,50,0.12)', text: '#F5B732', border: 'rgba(245,183,50,0.30)' },
  Resort: { bg: 'rgba(80,180,140,0.12)', text: '#50C8A0', border: 'rgba(80,180,140,0.25)' },
  Scenic: { bg: 'rgba(180,100,200,0.12)', text: '#C87ED0', border: 'rgba(180,100,200,0.25)' },
};

/**
 * Service coverage section — Hokkaido destination pills with type-coded colors.
 * @returns React.ReactNode representing the service areas section.
 */
export const KiayaServiceAreas = () => {
  const defaultColors = typeColors.City ?? { bg: '', text: '', border: '' };

  return (
    <section className="py-24 sm:py-32" style={{ background: 'var(--color-bg)' }}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal animation="up">
          <div className="mb-16 text-center">
            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="gold-line" />
              <span
                className="text-xs font-semibold tracking-[0.3em] uppercase"
                style={{ color: 'var(--color-gold)' }}
              >
                Coverage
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
              Covering All of{' '}
              <em className="not-italic" style={{ color: 'var(--color-gold)' }}>
                Hokkaido
              </em>
            </h2>
            <p
              className="mx-auto max-w-xl text-base leading-relaxed"
              style={{ color: 'var(--color-text-muted)' }}
            >
              From the snow-dusted ski resorts of Niseko to the lavender fields of Furano — KIAYA
              Inc. brands serve every major destination in Hokkaido.
            </p>
          </div>
        </ScrollReveal>

        {/* Destination pills */}
        <ScrollReveal animation="up" delay={150}>
          <div className="flex flex-wrap justify-center gap-3">
            {destinations.map((dest) => {
              const colors = typeColors[dest.type] ?? defaultColors;
              return (
                <div
                  key={dest.name}
                  className="group flex items-center gap-2 rounded-full px-4 py-2.5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                  style={{
                    background: colors.bg,
                    border: `1px solid ${colors.border}`,
                  }}
                >
                  <span className="h-1.5 w-1.5 rounded-full" style={{ background: colors.text }} />
                  <span className="text-sm font-medium text-white">{dest.name}</span>
                  <span
                    className="text-[10px] font-semibold tracking-widest uppercase opacity-70"
                    style={{ color: colors.text }}
                  >
                    {dest.type}
                  </span>
                </div>
              );
            })}
          </div>
        </ScrollReveal>

        {/* Legend */}
        <ScrollReveal animation="up" delay={300}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-6">
            {Object.entries(typeColors).map(([type, colors]) => (
              <div key={type} className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: colors.text }} />
                <span className="text-xs text-white/40">{type}</span>
              </div>
            ))}
          </div>
        </ScrollReveal>

        {/* Area note */}
        <ScrollReveal animation="up" delay={400}>
          <div className="mt-10 text-center">
            <p className="text-xs" style={{ color: 'var(--color-text-faint)' }}>
              Custom routes available throughout Hokkaido. Contact us for locations not listed
              above.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
