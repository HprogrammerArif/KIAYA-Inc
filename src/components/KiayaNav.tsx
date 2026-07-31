'use client';

import { useEffect, useState } from 'react';
import { Link } from '@/libs/I18nNavigation';

const navLinks = [
  { label: 'About', href: '/#about' },
  { label: 'Our Brands', href: '/#brands' },
  { label: 'Why KIAYA', href: '/#why' },
  { label: 'Leadership', href: '/#leadership' },
  { label: 'Contact', href: '/#contact' },
];

/**
 * Sticky dark navigation bar for KIAYA Inc.
 * Becomes opaque with blur on scroll. Includes language switcher (EN/JA).
 * @returns React.ReactNode representing the navigation bar.
 */
export const KiayaNav = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <header
      className={[
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        scrolled
          ? 'bg-[#08080E]/95 backdrop-blur-xl border-b border-white/[0.06] shadow-2xl shadow-black/40'
          : 'bg-transparent',
      ].join(' ')}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo wordmark */}
        <Link href="/" className="group flex items-center gap-3">
          <span
            className="font-display text-xl font-light tracking-[0.25em] text-white transition-opacity group-hover:opacity-80"
            style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.22em' }}
          >
            KIAYA
          </span>
          <span className="h-5 w-px bg-white/20" aria-hidden="true" />
          <span className="text-[10px] font-semibold tracking-[0.35em] text-[#F5B732] uppercase opacity-90">
            Inc.
          </span>
        </Link>

        {/* Center nav — desktop */}
        <nav aria-label="Main navigation" className="hidden lg:flex">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-sm font-medium tracking-wide text-white/70 transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-[#F5B732] after:transition-transform after:duration-300 hover:text-white hover:after:scale-x-100"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right — locale + CTA */}
        <div className="flex items-center gap-4">
          {/* Language switcher */}
          <div className="hidden items-center gap-1 sm:flex">
            <Link
              href="/"
              locale="en"
              className="px-2 py-1 text-xs font-semibold tracking-widest text-white/60 uppercase transition-colors hover:text-[#F5B732]"
            >
              EN
            </Link>
            <span className="text-white/20">|</span>
            <Link
              href="/"
              locale="ja"
              className="px-2 py-1 text-xs font-semibold tracking-widest text-white/60 uppercase transition-colors hover:text-[#F5B732]"
            >
              JA
            </Link>
          </div>

          {/* CTA */}
          <Link
            href="/#brands"
            className="hidden rounded-full border border-[#F5B732]/60 px-5 py-2 text-xs font-semibold tracking-widest text-[#F5B732] uppercase transition-all duration-300 hover:bg-[#F5B732] hover:text-black sm:block"
          >
            Our Brands
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            aria-label="Toggle menu"
            className="flex flex-col gap-1.5 p-2 lg:hidden"
            onClick={() => {
              setMobileOpen((v) => !v);
            }}
          >
            <span
              className={`block h-0.5 w-6 bg-white transition-all ${mobileOpen ? 'translate-y-2 rotate-45' : ''}`}
            />
            <span
              className={`block h-0.5 w-6 bg-white transition-all ${mobileOpen ? 'opacity-0' : ''}`}
            />
            <span
              className={`block h-0.5 w-6 bg-white transition-all ${mobileOpen ? '-translate-y-2 -rotate-45' : ''}`}
            />
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="border-t border-white/[0.06] bg-[#08080E]/98 backdrop-blur-xl lg:hidden">
          <nav className="mx-auto max-w-7xl px-4 py-6">
            <ul className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => {
                      setMobileOpen(false);
                    }}
                    className="block text-base font-medium text-white/70 transition-colors hover:text-[#F5B732]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="mt-4 flex items-center gap-3 border-t border-white/[0.06] pt-4">
                <Link
                  href="/"
                  locale="en"
                  className="text-sm font-semibold text-white/60 hover:text-[#F5B732]"
                >
                  EN
                </Link>
                <span className="text-white/20">|</span>
                <Link
                  href="/"
                  locale="ja"
                  className="text-sm font-semibold text-white/60 hover:text-[#F5B732]"
                >
                  JA
                </Link>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
};
