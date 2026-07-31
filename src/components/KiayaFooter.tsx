import { Link } from '@/libs/I18nNavigation';

/**
 * Dark premium footer for KIAYA Inc.
 * Includes group logo, brand links, legal links, social, and copyright.
 * @returns React.ReactNode representing the footer.
 */
export const KiayaFooter = () => (
  <footer style={{ background: '#050508', borderTop: '1px solid rgba(245,183,50,0.12)' }}>
    <div className="mx-auto max-w-7xl px-4 pt-16 pb-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Column 1 — Brand */}
        <div className="lg:col-span-2">
          {/* Logo wordmark */}
          <div className="mb-4 flex items-center gap-3">
            <span
              className="text-2xl font-light tracking-[0.22em] text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              KIAYA
            </span>
            <span className="h-5 w-px bg-white/20" aria-hidden="true" />
            <span
              className="text-xs font-bold tracking-[0.35em] uppercase"
              style={{ color: 'var(--color-gold)' }}
            >
              Inc.
            </span>
          </div>

          <p
            className="mb-6 max-w-sm text-sm leading-relaxed"
            style={{ color: 'var(--color-text-muted)' }}
          >
            Japan&apos;s trusted licensed transportation group. Parent company of Kaiya Taxi and
            Hokkaido Taxi — delivering safe, reliable, and premium private travel across Hokkaido
            since 2018.
          </p>

          {/* Social */}
          <div className="flex items-center gap-3">
            {[
              {
                label: 'Instagram',
                href: 'https://www.instagram.com/kaiyataxi/',
                path: 'M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z',
              },
              {
                label: 'Facebook',
                href: 'https://www.facebook.com/BookKaiyaTaxi',
                path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex size-9 items-center justify-center rounded-full transition-all hover:scale-105"
                style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.5)' }}
              >
                <svg className="size-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d={s.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        {/* Column 2 — Our Brands */}
        <div>
          <h3 className="mb-5 text-xs font-bold tracking-[0.25em] text-white uppercase">
            Our Brands
          </h3>
          <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            <li>
              <a
                href="https://kaiya.taxi"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F5B732]"
              >
                Kaiya Taxi →
              </a>
            </li>
            <li>
              <a
                href="https://hokkaido.taxi"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-[#F5B732]"
              >
                Hokkaido Taxi →
              </a>
            </li>
            <li>
              <a
                href="https://book.kaiya.taxi"
                target="_blank"
                rel="noopener noreferrer"
                className="transition-colors hover:text-white"
              >
                Book a Ride
              </a>
            </li>
          </ul>
        </div>

        {/* Column 3 — Company */}
        <div>
          <h3 className="mb-5 text-xs font-bold tracking-[0.25em] text-white uppercase">Company</h3>
          <ul className="space-y-3 text-sm" style={{ color: 'var(--color-text-muted)' }}>
            <li>
              <Link href="/#about" className="transition-colors hover:text-white">
                About KIAYA Inc.
              </Link>
            </li>
            <li>
              <Link href="/#leadership" className="transition-colors hover:text-white">
                Leadership
              </Link>
            </li>
            <li>
              <Link href="/#contact" className="transition-colors hover:text-white">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="transition-colors hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="transition-colors hover:text-white">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright bar */}
      <div
        className="mt-14 flex flex-col items-center justify-between gap-4 border-t pt-8 text-xs sm:flex-row"
        style={{ borderColor: 'rgba(255,255,255,0.06)', color: 'var(--color-text-faint)' }}
      >
        <span>
          © {new Date().getFullYear()}{' '}
          <span style={{ color: 'var(--color-text-muted)' }}>KIAYA Inc.</span> All rights reserved.
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: 'var(--color-gold)' }} />
          Chitose, Hokkaido, Japan
        </span>
      </div>
    </div>
  </footer>
);
