'use client';

import { useEffect, useRef } from 'react';

/**
 * Full-viewport cinematic hero section for KIAYA Inc.
 * Features animated gradient mesh background, editorial headline, and dual CTAs.
 * @returns React.ReactNode representing the hero section.
 */
export const KiayaHero = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) {
      return () => {
        void 0;
      };
    }
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      return () => {
        void 0;
      };
    }

    let animFrame: number;
    let t = 0;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = () => {
      t += 0.004;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Blob 1 — deep gold
      const g1 = ctx.createRadialGradient(
        canvas.width * (0.3 + 0.08 * Math.sin(t)),
        canvas.height * (0.4 + 0.06 * Math.cos(t * 0.7)),
        0,
        canvas.width * (0.3 + 0.08 * Math.sin(t)),
        canvas.height * (0.4 + 0.06 * Math.cos(t * 0.7)),
        canvas.width * 0.38,
      );
      g1.addColorStop(0, 'rgba(180,120,10,0.18)');
      g1.addColorStop(1, 'rgba(180,120,10,0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Blob 2 — indigo/navy
      const g2 = ctx.createRadialGradient(
        canvas.width * (0.75 + 0.06 * Math.cos(t * 1.2)),
        canvas.height * (0.35 + 0.08 * Math.sin(t * 0.9)),
        0,
        canvas.width * (0.75 + 0.06 * Math.cos(t * 1.2)),
        canvas.height * (0.35 + 0.08 * Math.sin(t * 0.9)),
        canvas.width * 0.32,
      );
      g2.addColorStop(0, 'rgba(60,40,120,0.16)');
      g2.addColorStop(1, 'rgba(60,40,120,0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Blob 3 — subtle gold bottom
      const g3 = ctx.createRadialGradient(
        canvas.width * (0.5 + 0.05 * Math.sin(t * 0.6)),
        canvas.height * (0.85 + 0.03 * Math.cos(t)),
        0,
        canvas.width * (0.5 + 0.05 * Math.sin(t * 0.6)),
        canvas.height * (0.85 + 0.03 * Math.cos(t)),
        canvas.width * 0.25,
      );
      g3.addColorStop(0, 'rgba(245,183,50,0.09)');
      g3.addColorStop(1, 'rgba(245,183,50,0)');
      ctx.fillStyle = g3;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      animFrame = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animFrame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
      style={{ background: 'var(--color-bg)' }}
    >
      {/* Animated mesh canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Fine grid texture overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 40%, transparent 30%, rgba(8,8,14,0.7) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
        {/* Eyebrow tag */}
        <div className="bg-[#F5B732]/08 mb-8 inline-flex items-center gap-3 rounded-full border border-[#F5B732]/25 px-5 py-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#F5B732]" />
          <span className="text-xs font-semibold tracking-[0.25em] text-[#F5B732] uppercase">
            Licensed &amp; Operating Since 2018
          </span>
        </div>

        {/* Main headline */}
        <h1
          className="mx-auto mb-6 max-w-4xl text-5xl leading-[1.1] font-light tracking-tight text-white sm:text-6xl lg:text-7xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Japan&apos;s Most{' '}
          <em
            className="text-gold-gradient not-italic"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Trusted
          </em>
          <br />
          Private Transportation
          <br />
          Group
        </h1>

        {/* Sub-copy */}
        <p className="mx-auto mb-12 max-w-2xl text-base leading-relaxed text-white/55 sm:text-lg">
          A licensed, professional transportation group delivering safe, reliable, and premium
          private travel across Japan. Two brands. One standard of excellence.
        </p>

        {/* CTAs */}
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="https://kaiya.taxi"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 rounded-full bg-[#F5B732] px-8 py-3.5 text-sm font-bold tracking-wide text-black transition-all duration-300 hover:bg-[#FECF6A] hover:shadow-lg hover:shadow-[#F5B732]/25 active:scale-[0.97]"
          >
            Kaiya Taxi
            <svg
              className="size-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
          <a
            href="https://hokkaido.taxi"
            target="_blank"
            rel="noopener noreferrer"
            className="group hover:bg-white/08 inline-flex items-center gap-2.5 rounded-full border border-white/20 px-8 py-3.5 text-sm font-bold tracking-wide text-white transition-all duration-300 hover:border-white/40 active:scale-[0.97]"
          >
            Hokkaido Taxi
            <svg
              className="size-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2.5"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="mt-20 flex flex-col items-center gap-2 opacity-40">
          <span className="text-[10px] font-semibold tracking-[0.3em] text-white uppercase">
            Scroll
          </span>
          <div className="h-10 w-px bg-gradient-to-b from-white to-transparent" />
        </div>
      </div>
    </section>
  );
};
