'use client';

import { useState } from 'react';
import { ScrollReveal } from '@/components/ScrollReveal';

const testimonials = [
  {
    text: 'Exceptional service from start to finish. The driver was waiting at arrivals with a sign, helped with all our luggage, and got us to Niseko in comfort. Will always book KIAYA brands for Hokkaido.',
    author: 'James & Emma T.',
    origin: 'United Kingdom',
    rating: 5,
    brand: 'Kaiya Taxi',
  },
  {
    text: 'Watashi-tachi no ryokō-chū, puraibeeto tansō de annai shite moraimashita. Kanpeki na sābisu deshita. Mata riyō shimasu.',
    textEn:
      "We were guided through our entire trip with private transport. Flawless service. We'll use it again.",
    author: 'Suzuki Keiko',
    origin: 'Osaka, Japan',
    rating: 5,
    brand: 'Hokkaido Taxi',
  },
  {
    text: "Notre chauffeur parlait français et connaissait parfaitement tous les points d'intérêt de Hokkaido. Une expérience inoubliable.",
    textEn:
      'Our driver spoke French and knew every point of interest in Hokkaido perfectly. An unforgettable experience.',
    author: 'Antoine Moreau',
    origin: 'Paris, France',
    rating: 5,
    brand: 'Kaiya Taxi',
  },
  {
    text: "Flight was delayed 2 hours and they tracked it automatically. Driver was still there, perfectly on time, not a word of complaint. That's real professionalism.",
    author: 'Michael Park',
    origin: 'Seoul, South Korea',
    rating: 5,
    brand: 'Kaiya Taxi',
  },
  {
    text: 'Booked a full-day sightseeing charter around Furano and Biei. Our driver knew every photo spot, suggested hidden trails, and made the day truly special. Highly recommend.',
    author: 'Liu Wei',
    origin: 'Shanghai, China',
    rating: 5,
    brand: 'Hokkaido Taxi',
  },
  {
    text: 'The child seat was ready, the vehicle was spotless, and the driver was incredibly patient with our family of five. Everything was exactly as promised.',
    author: 'Nathalie Dubois',
    origin: 'Geneva, Switzerland',
    rating: 5,
    brand: 'Kaiya Taxi',
  },
];

const StarIcon = () => (
  <svg
    className="size-4"
    viewBox="0 0 20 20"
    fill="currentColor"
    style={{ color: 'var(--color-gold)' }}
  >
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

/**
 * Testimonial carousel with auto-rotation and manual navigation.
 * @returns React.ReactNode representing the testimonials section.
 */
export const KiayaTestimonials = () => {
  const [current, setCurrent] = useState(0);

  const prev = () => {
    setCurrent((c) => (c - 1 + testimonials.length) % testimonials.length);
  };
  const next = () => {
    setCurrent((c) => (c + 1) % testimonials.length);
  };

  const t1 = testimonials[current];
  const t2 = testimonials[(current + 1) % testimonials.length];
  const t3 = testimonials[(current + 2) % testimonials.length];

  if (!t1 || !t2 || !t3) {
    return null;
  }

  const visible = [t1, t2, t3];

  return (
    <section
      className="relative overflow-hidden py-24 sm:py-32"
      style={{ background: 'var(--color-bg)' }}
    >
      {/* Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 50%, rgba(245,183,50,0.04) 0%, transparent 65%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal animation="up">
          <div className="mb-16 text-center">
            <div className="mb-6 flex items-center justify-center gap-4">
              <div className="gold-line" />
              <span
                className="text-xs font-semibold tracking-[0.3em] uppercase"
                style={{ color: 'var(--color-gold)' }}
              >
                Testimonials
              </span>
              <div
                className="gold-line"
                style={{ background: 'linear-gradient(270deg, var(--color-gold), transparent)' }}
              />
            </div>
            <h2
              className="text-4xl font-light text-white sm:text-5xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              Trusted by Travelers
              <br />
              <em className="not-italic" style={{ color: 'var(--color-gold)' }}>
                Around the World
              </em>
            </h2>
          </div>
        </ScrollReveal>

        {/* Cards grid */}
        <div className="grid gap-6 md:grid-cols-3">
          {visible.map((testimonial, i) => (
            <div
              key={`${testimonial.author}-${current}`}
              className="reveal glass-card visible rounded-2xl p-7 transition-all duration-300"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {/* Stars */}
              <div className="mb-4 flex gap-0.5">
                {Array.from({ length: testimonial.rating }).map((_, si) => (
                  <StarIcon key={si} />
                ))}
              </div>

              {/* Brand badge */}
              <span
                className="mb-4 inline-block rounded-full px-3 py-0.5 text-[10px] font-semibold tracking-widest uppercase"
                style={{
                  background: 'rgba(245,183,50,0.1)',
                  color: 'var(--color-gold)',
                  border: '1px solid rgba(245,183,50,0.2)',
                }}
              >
                {testimonial.brand}
              </span>

              {/* Quote */}
              <blockquote className="mb-2 text-sm leading-relaxed text-white/75 italic">
                &ldquo;{testimonial.text}&rdquo;
              </blockquote>
              {testimonial.textEn && (
                <p
                  className="mb-4 text-xs leading-relaxed"
                  style={{ color: 'var(--color-text-faint)' }}
                >
                  {testimonial.textEn}
                </p>
              )}

              {/* Author */}
              <div
                className="mt-5 flex items-center gap-3 border-t pt-5"
                style={{ borderColor: 'var(--color-border)' }}
              >
                <div
                  className="flex size-9 items-center justify-center rounded-full text-xs font-bold"
                  style={{ background: 'rgba(245,183,50,0.12)', color: 'var(--color-gold)' }}
                >
                  {testimonial.author.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{testimonial.author}</p>
                  <p className="text-xs" style={{ color: 'var(--color-text-faint)' }}>
                    {testimonial.origin}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="mt-10 flex items-center justify-center gap-6">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous testimonials"
            className="flex size-10 items-center justify-center rounded-full border text-white/60 transition-all hover:border-[#F5B732]/40 hover:text-[#F5B732]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <svg
              className="size-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  setCurrent(i);
                }}
                aria-label={`Go to testimonial ${i + 1}`}
                className="h-1 rounded-full transition-all duration-300"
                style={{
                  width: i === current ? '24px' : '8px',
                  background: i === current ? 'var(--color-gold)' : 'rgba(255,255,255,0.2)',
                }}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={next}
            aria-label="Next testimonials"
            className="flex size-10 items-center justify-center rounded-full border text-white/60 transition-all hover:border-[#F5B732]/40 hover:text-[#F5B732]"
            style={{ borderColor: 'var(--color-border)' }}
          >
            <svg
              className="size-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};
