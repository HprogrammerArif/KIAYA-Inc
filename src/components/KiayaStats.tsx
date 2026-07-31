'use client';

import { useEffect, useRef, useState } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';

type Stat = {
  value: number;
  suffix: string;
  prefix?: string;
  label: string;
  sublabel?: string;
};

const stats: Stat[] = [
  { value: 8, suffix: '+', label: 'Years of Operation', sublabel: 'Since 2018' },
  { value: 2, suffix: '', label: 'Operating Brands', sublabel: 'And growing' },
  { value: 7, suffix: '', label: 'Languages Served', sublabel: 'EN · JA · ZH · KO · TH · VI · FR' },
  { value: 24, suffix: '/7', label: 'Service Availability', sublabel: 'Always reachable' },
  { value: 10, suffix: '+', label: 'Destinations Covered', sublabel: 'All of Hokkaido' },
  { value: 100, suffix: '%', label: 'Licensed & Regulated', sublabel: 'Under Japanese law' },
];

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) {
      return;
    }
    const startTime = performance.now();

    const step = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - (1 - progress) ** 3;
      const current = Math.round(eased * target);
      setCount(current);
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  }, [active, target, duration]);

  return count;
}

const StatCard = (props: { stat: Stat; active: boolean; index: number }) => {
  const count = useCountUp(props.stat.value, props.active, 1200 + props.index * 100);

  return (
    <div className="flex flex-col items-center text-center">
      <div
        className="text-gold-gradient mb-2 text-5xl font-light tracking-tight sm:text-6xl"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        {props.stat.prefix ?? ''}
        {count}
        {props.stat.suffix}
      </div>
      <div className="mb-1 text-sm font-semibold tracking-wide text-white">{props.stat.label}</div>
      {props.stat.sublabel && (
        <div className="text-xs tracking-wide" style={{ color: 'var(--color-text-faint)' }}>
          {props.stat.sublabel}
        </div>
      )}
    </div>
  );
};

/**
 * Full-bleed dark statistics section with animated count-up on scroll entry.
 *
 * @returns The React element.
 */
export const KiayaStats = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return () => {
        void 0;
      };
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32"
      style={{ background: 'var(--color-surface)' }}
    >
      {/* Background accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(245,183,50,0.05) 0%, transparent 70%)',
        }}
      />

      {/* Top border gold line */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-1/2 h-px w-48 -translate-x-1/2"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--color-gold), transparent)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal animation="up">
          <div className="mb-16 text-center">
            <div className="mb-4 flex items-center justify-center gap-4">
              <div className="gold-line" />
              <span
                className="text-xs font-semibold tracking-[0.3em] uppercase"
                style={{ color: 'var(--color-gold)' }}
              >
                By the Numbers
              </span>
              <div
                className="gold-line"
                style={{ background: 'linear-gradient(270deg, var(--color-gold), transparent)' }}
              />
            </div>
            <h2
              className="text-3xl font-light text-white sm:text-4xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Built for scale.{' '}
              <em className="not-italic" style={{ color: 'var(--color-gold)' }}>
                Grounded in trust.
              </em>
            </h2>
          </div>
        </ScrollReveal>

        <div ref={ref} className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-6">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} active={active} index={i} />
          ))}
        </div>
      </div>

      {/* Bottom border gold line */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 h-px w-48 -translate-x-1/2"
        style={{
          background: 'linear-gradient(90deg, transparent, var(--color-gold), transparent)',
        }}
      />
    </section>
  );
};
