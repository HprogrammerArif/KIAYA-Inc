import type { Metadata, Viewport } from 'next';
import { hasLocale, NextIntlClientProvider } from 'next-intl';
import { setRequestLocale } from 'next-intl/server';
import { Cormorant_Garamond, Inter } from 'next/font/google';
import { notFound } from 'next/navigation';
import { routing } from '@/libs/I18nRouting';
import { getBaseUrl } from '@/utils/Helpers';
import '@/styles/global.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant',
});

const baseUrl = getBaseUrl();

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  applicationName: 'KIAYA Inc.',
  authors: [{ name: 'KIAYA Inc.' }],
  keywords: [
    'KIAYA Inc.',
    'Kaiya Group',
    'Japan transportation company',
    'Hokkaido transportation group',
    'private transfer Japan',
    'Kaiya Taxi',
    'Hokkaido Taxi',
    'Japan chauffeur company',
    'licensed taxi company Japan',
    'premium transportation Hokkaido',
    'airport transfer Japan',
    'corporate transportation Japan',
    'kaiya.co.jp',
  ],
  description:
    "KIAYA Inc. is Japan's trusted licensed transportation group — parent company of Kaiya Taxi and Hokkaido Taxi. Delivering safe, reliable, and premium private travel across Hokkaido since 2018.",
  icons: [
    {
      rel: 'apple-touch-icon',
      url: '/520-520.png',
    },
    {
      rel: 'icon',
      type: 'image/png',
      url: '/520-520.png',
    },
  ],
  openGraph: {
    type: 'website',
    siteName: 'KIAYA Inc.',
    locale: 'en',
    description:
      "KIAYA Inc. is Japan's trusted licensed transportation group — parent company of Kaiya Taxi and Hokkaido Taxi.",
    images: [
      {
        url: '/assets/images/og-image.png',
        width: 1200,
        height: 630,
        alt: "KIAYA Inc. — Japan's Premier Private Transportation Group",
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/assets/images/og-image.png'],
  },
  alternates: {
    canonical: baseUrl,
    languages: Object.fromEntries(
      routing.locales.map((locale) => [
        locale,
        locale === routing.defaultLocale ? baseUrl : `${baseUrl}/${locale}`,
      ]),
    ),
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout(props: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await props.params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale}>
      <body
        className={`${inter.variable} ${cormorant.variable} ${inter.className}`}
        suppressHydrationWarning
      >
        <NextIntlClientProvider>{props.children}</NextIntlClientProvider>
      </body>
    </html>
  );
}
