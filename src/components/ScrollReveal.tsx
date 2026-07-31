'use client';

import { useEffect, useRef } from 'react';

type ScrollRevealProps = {
  children: React.ReactNode;
  animation?: 'up' | 'left' | 'right' | 'fade';
  delay?: 0 | 100 | 150 | 200 | 300 | 400 | 500 | 600 | 700 | 800;
  className?: string;
};

const animationClass: Record<NonNullable<ScrollRevealProps['animation']>, string> = {
  up: 'reveal',
  left: 'reveal-left',
  right: 'reveal-right',
  fade: 'reveal-fade',
};

const delayClass: Record<NonNullable<ScrollRevealProps['delay']>, string> = {
  0: '',
  100: 'delay-100',
  150: 'delay-150',
  200: 'delay-200',
  300: 'delay-300',
  400: 'delay-400',
  500: 'delay-500',
  600: 'delay-600',
  700: 'delay-700',
  800: 'delay-800',
};

/**
 * Wraps children with an IntersectionObserver-driven scroll-reveal animation.
 * Uses CSS classes from global.css (.reveal, .reveal-left, etc.)
 *
 * @param props The props for the component.
 * @returns The React element.
 */
export const ScrollReveal = (props: ScrollRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);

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
          el.classList.add('visible');
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div
      ref={ref}
      className={[
        animationClass[props.animation ?? 'up'],
        props.delay ? delayClass[props.delay] : '',
        props.className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {props.children}
    </div>
  );
};
